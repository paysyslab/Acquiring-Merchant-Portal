import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  base: '/Acquiring-Merchant-Portal/',
  plugins: [react(), tailwindcss()],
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
        "sub-users": resolve(root, 'pages/sub-users/index.html'),
        "user-profile": resolve(root, 'pages/user-profile/index.html'),
      },
    },
  },
})
