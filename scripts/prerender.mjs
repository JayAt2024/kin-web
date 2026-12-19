// 预渲染脚本：为每个站点生成含完整 HTML 的静态页面（利于 SEO）
// 每个站点在自己独立的 vite root 下渲染，产物写回 dist/<site>/
// 用法：node scripts/prerender.mjs（已挂在 npm run build 之后）
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const sitesDir = resolve(root, 'sites')
const srcDir = resolve(root, 'src')

// 站点 id = sites/ 下的目录名（registry.ts 是文件，不会被当成站点）
const siteIds = readdirSync(sitesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

// 与 vite base 对齐：部署为根路径，本地单文件模式为空前缀
const base = (process.env.VITE_BASE || '').replace(/\/$/, '')

// SSR 输出中的资源 src 是开发期地址（/assets/...），静态托管下不存在。
// 部署模式（有 manifest）：映射为带 base 前缀的真实产物文件；
// 本地单文件模式（无 manifest）：内联为 data URI
function createAssetReplacer(siteRoot, outDir) {
  let manifest = null
  try {
    manifest = JSON.parse(readFileSync(resolve(outDir, '.vite/manifest.json'), 'utf-8'))
  } catch {
    // 单文件模式没有 manifest
  }

  if (manifest) {
    return (url) => {
      const entry = manifest[url]
      return entry ? `src="${base}/${entry.file}"` : `src="${base}/${url}"`
    }
  }

  return (url) => {
    const file = resolve(siteRoot, url)
    const ext = url.slice(url.lastIndexOf('.'))
    const mime = MIME[ext] ?? 'application/octet-stream'
    const data = readFileSync(file).toString('base64')
    return `src="data:${mime};base64,${data}"`
  }
}

function inlineAssets(html, replaceSrc) {
  // dev URL 可能带 base 前缀，统一提取出 /assets/ 之后的相对路径
  return html.replace(/src="([^"]*\/assets\/[^"]+)"/g, (_, url) => {
    const clean = url.slice(url.indexOf('/assets/') + 1)
    return replaceSrc(clean)
  })
}

// 把路由 meta 的 title / description / og:url / canonical 注入静态 HTML（默认中文）
function applyRouteMeta(page, metaText, url) {
  const { title, description } = metaText
  // meta 标签在模板里是多行书写，用 [\s\S]*? 跨行匹配；替换用函数形式避免 $ 转义
  return page
    .replace(/<title>.*<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?content="[^"]*"/, () => `<meta name="description" content="${description}"`)
    .replace(/<meta\s+property="og:title"[\s\S]*?content="[^"]*"/, () => `<meta property="og:title" content="${title}"`)
    .replace(/<meta\s+property="og:description"[\s\S]*?content="[^"]*"/, () => `<meta property="og:description" content="${description}"`)
    .replace(/<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"/, () => `<meta name="twitter:title" content="${title}"`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"/, () => `<meta name="twitter:description" content="${description}"`)
    .replace(/<meta\s+property="og:url"[\s\S]*?content="[^"]*"/, () => `<meta property="og:url" content="${url}"`)
    .replace(/<link\s+rel="canonical"[\s\S]*?href="[^"]*"/, () => `<link rel="canonical" href="${url}"`)
}

async function prerenderSite(site) {
  const siteRoot = resolve(sitesDir, site)
  const entry = resolve(siteRoot, 'prerender.ts')
  if (!existsSync(entry)) return

  const outDir = resolve(root, 'dist', site)
  const templatePath = resolve(outDir, 'index.html')
  if (!existsSync(templatePath)) {
    console.warn(`skip ${site}: dist/${site}/index.html 不存在，请先构建该站点`)
    return
  }

  const server = await createServer({
    // 每个站点以 sites/<site>/ 为根：index.html、public/ 都按站点隔离
    root: siteRoot,
    base: base || '/',
    plugins: [vue()],
    resolve: { alias: { '@': srcDir } },
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const { renderPage, routeMetaText, PRERENDER_ROUTES, SITE_URL } =
      await server.ssrLoadModule('/prerender.ts')
    const template = readFileSync(templatePath, 'utf-8')
    const replaceSrc = createAssetReplacer(siteRoot, outDir)

    for (const route of PRERENDER_ROUTES) {
      const html = await renderPage(route)
      const url = `${SITE_URL}${route === '/' ? '/' : route}`
      const page = applyRouteMeta(
        template.replace('<div id="app"></div>', () =>
          `<div id="app">${inlineAssets(html, replaceSrc)}</div>`,
        ),
        routeMetaText(route, 'zh'),
        url,
      )
      const file =
        route === '/'
          ? resolve(outDir, 'index.html')
          : resolve(outDir, route.replace(/^\//, ''), 'index.html')
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, page)
      console.log(`prerendered ${site}${route === '/' ? '' : route} -> ${file.slice(root.length)}`)
    }
  } finally {
    await server.close()
  }
}

for (const site of siteIds) {
  await prerenderSite(site)
}
