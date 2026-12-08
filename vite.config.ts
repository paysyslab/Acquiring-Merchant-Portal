import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

const BASE_PATH = '/Acquiring-Merchant-Portal/'

function fixGitHubPagesRoutes(): Plugin {
  const fixRoutes = (code: string) =>
    code.replace(
      /(["'`])\/pages\//g,
      `$1${BASE_PATH}pages/`
    )

  return {
    name: 'fix-github-pages-routes',
    enforce: 'pre',
    apply: 'build',

    transform(code, id) {
      if (id.includes('node_modules')) {
        return null
      }

      if (!/\.[cm]?[jt]sx?$/.test(id.split('?')[0])) {
        return null
      }

      const updated = fixRoutes(code)

      if (updated === code) {
        return null
      }

      return {
        code: updated,
        map: null,
      }
    },

    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return fixRoutes(html)
      },
    },
  }
}

export default defineConfig({
  base: BASE_PATH,

  plugins: [
    fixGitHubPagesRoutes(),
    react(),
    tailwindcss(),
  ],

  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "dqrc": resolve(root, 'pages/dqrc/index.html'),
        "handler-management": resolve(root, 'pages/handler-management/index.html'),
        "login": resolve(root, 'pages/login/index.html'),
        "merchant-portal": resolve(root, 'pages/merchant-portal/index.html'),
        "p2m-dashboard": resolve(root, 'pages/p2m-dashboard/index.html'),
        "p2m-transactions": resolve(root, 'pages/p2m-transactions/index.html'),
        "rtp-later-bulk-import": resolve(root, 'pages/rtp-later-bulk-import/index.html'),
        "rtp-later-transactions": resolve(root, 'pages/rtp-later-transactions/index.html'),
        "rtp-request": resolve(root, 'pages/rtp-request/index.html'),
        "sqrc": resolve(root, 'pages/sqrc/index.html'),
        "user-profile": resolve(root, 'pages/user-profile/index.html'),
      },
    },
  },
})
