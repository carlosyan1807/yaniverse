import { fileURLToPath, URL } from 'node:url'

import { defineMain } from '@storybook/react-vite/node'

// design / toolkit 的私有依赖：pnpm 隔离下不在 react 解析链，裸名 resolve 不到，
// 用 resolve.alias 指到包内真实依赖树（colorjs.io 的 ./fn 是 exports 子路径，须指向源文件）
const designDep = (p: string) => fileURLToPath(new URL(`../../../../design/node_modules/${p}`, import.meta.url))
const toolkitDep = (p: string) => fileURLToPath(new URL(`../../../../toolkit/node_modules/${p}`, import.meta.url))

export default defineMain({
  stories: ['../../../src/**/*.mdx', '../../../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  storySorts: [{ method: 'alphabetical' }],
  addons: ['@chromatic-com/storybook', '@storybook/addon-vitest', '@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: { strictMode: true } },
  core: {
    disableTelemetry: true,
    // vite.config.ts 只服务 vitest；storybook 的 Vite 配置全部收在下方 viteFinal，
    // 设为 null 关闭 auto-discovery 警告（避免误加载 vitest 专用配置）
    builder: { name: '@storybook/builder-vite', options: { viteConfigPath: null } },
  },
  typescript: { check: false },
  viteFinal: async (config) => {
    const { default: tailwindcss } = await import('@tailwindcss/vite')
    const { default: yaniverseDesign } = await import('@yaniverse/design/plugins/vite')

    config.resolve ??= {}

    config.resolve.conditions ??= []
    if (!config.resolve.conditions.includes('yaniverse')) {
      config.resolve.conditions.push('yaniverse')
    }

    config.resolve.alias = {
      ...config.resolve.alias,
      '#': fileURLToPath(new URL('../../../src', import.meta.url)),
      // design / toolkit 的私有依赖：pnpm 隔离下裸名从 react 根解析不到，alias 指到
      // workspace 包内的真实依赖树，使预构建 key 与运行时请求同名（否则每次 optimize
      // 后裸名条目丢失，首屏 story 加载会再补一轮预构建并 reload）
      // 顺序有意义：'colorjs.io/fn' 必须先于 'colorjs.io'（前缀匹配先命中者胜）
      'colorjs.io/fn': designDep('colorjs.io/src/index-fn.js'),
      'colorjs.io': designDep('colorjs.io'),
      'bezier-easing': designDep('bezier-easing'),
      // tv v4 入口拆分（/config 带表编译器、/lite 只有 runtime），子路径须先于包根匹配
      'tailwind-variants/config': designDep('tailwind-variants/dist/config-entry.js'),
      'tailwind-variants/lite': designDep('tailwind-variants/dist/lite.js'),
      'tailwind-variants': designDep('tailwind-variants'),
      'cookie-es': toolkitDep('cookie-es'),
    }

    config.plugins ??= []
    config.plugins.push(yaniverseDesign({ outputPath: 'styles/design-theme.gen.css' }), tailwindcss())

    return config
  },
})
