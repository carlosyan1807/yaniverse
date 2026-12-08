import { fileURLToPath, URL } from 'node:url'

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config.ts'

const storiesConfigDir = fileURLToPath(new URL('./src/stories/config', import.meta.url))

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      // 本 WSL 环境 48716+ 端口段被 Windows 侧保留（bind 一律 EADDRINUSE），
      // vitest 默认 63315 落在其中；显式改用可用段。
      // v5 起 browser.api 废弃，浏览器模式统一由顶层 api 配置（project 级配置不生效）
      api: { port: 40000 },
      maxWorkers: 4,
      projects: [
        {
          // 单元/契约层：jsdom（注解制）+ node
          extends: true,
          test: {
            name: 'unit',
            // 绝对路径：project 各自 root 下相对解析会错位（storybook project 曾踩）
            setupFiles: [fileURLToPath(new URL('./src/test-setup.ts', import.meta.url))],
          },
        },
        {
          // 渲染/交互层：stories 的 play 断言在真 Chromium 中执行（0047 补全）
          extends: true,
          plugins: [storybookTest({ configDir: storiesConfigDir })],
          // 浏览器无 Node 的 `global`：旧依赖（pretty-format@27 等消费链）引用会抛
          // ReferenceError——映射到 globalThis
          define: { global: 'globalThis' },
          test: {
            name: 'storybook',
            browser: {
              enabled: true,
              headless: true,
              // channel: 'chromium' 显式用完整 Chromium 而非 headless shell（本机装的是完整包）
              provider: playwright({ launchOptions: { channel: 'chromium' } }),
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
    },
  }),
)
