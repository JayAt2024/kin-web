import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 部署模式（CI 注入 VITE_DEPLOY=true）：不启用单文件插件——否则插件会把 base 强制
// 改写为 './'，且每页 HTML 重复内联全部图片；部署走根路径 + 独立资源文件 + manifest；
// 本地默认：单文件产物 + 相对路径，双击 dist/<site>/index.html 即可预览。
const deployMode = process.env.VITE_DEPLOY === 'true'

// 每次构建 / 开发只针对一个站点，目录即站点 id（sites/<site>/），产物输出到 dist/<site>/
const site = process.env.SITE || 'kin'
const siteRoot = fileURLToPath(new URL(`./sites/${site}`, import.meta.url))

// https://vite.dev/config/
export default defineConfig(() => ({
  root: siteRoot,
  plugins: deployMode ? [vue()] : [vue(), viteSingleFile()],
  base: deployMode ? '/' : './',
  resolve: {
    alias: {
      // 共享层：组件、i18n、样式、法务数据都在仓库根目录的 src/
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    host: true,
    open: true,
  },
  build: {
    // 每站独立产物目录，互不覆盖
    outDir: fileURLToPath(new URL(`./dist/${site}`, import.meta.url)),
    emptyOutDir: true,
    // 部署模式：图片走独立文件（不内联进 JS/HTML），并生成 manifest 供预渲染映射产物路径；
    // 本地单文件模式：全部内联
    assetsInlineLimit: deployMode ? 4096 : 100000000,
    ...(deployMode ? { manifest: true } : {}),
  },
}))
