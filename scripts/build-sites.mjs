// 依次构建 sites/ 下的每个站点，每个站点产物独立输出到 dist/<site>/
// 用法：node scripts/build-sites.mjs（已挂在 npm run build 之后）
import { execFileSync } from 'node:child_process'
import { readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

// 先清空产物目录，避免已删除站点的旧文件被一起发布
rmSync(resolve(root, 'dist'), { recursive: true, force: true })

// 站点目录即站点 id，新增子站只需建目录，无需改这里
const sites = readdirSync(resolve(root, 'sites'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

for (const site of sites) {
  console.log(`\n▶ build ${site}`)
  execFileSync('npx', ['vite', 'build'], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, SITE: site },
  })
}

console.log('\n▶ prerender')
execFileSync(process.execPath, [resolve(root, 'scripts/prerender.mjs')], {
  cwd: root,
  stdio: 'inherit',
})
