import { fileURLToPath, URL } from 'node:url'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // dev/Storybook 直解析 workspace 源码；vitest 另需下方 ssr.resolve.conditions
    conditions: ['yaniverse'],
    alias: {
      '#': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // vitest 的测试模块由 ssr 环境 resolver 处理——顶层 resolve.conditions 不覆盖该环境，
  // 须在此重新声明；否则 @yaniverse/* 被解析到陈旧 dist（0047）
  ssr: { resolve: { conditions: ['yaniverse'] } },
})
