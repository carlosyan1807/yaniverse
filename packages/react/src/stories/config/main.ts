import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineMain } from '@storybook/react-vite/node'

// import tailwindcss from '@tailwindcss/vite'

// —— 依赖预构建（Vite 8 rolldown scan 对 monorepo + workspace 源码覆盖不全，
//    story 懒加载触发「未预构建依赖 → 重新 optimize → reload」）——
// react 业务源码直接 import 的第三方：启动时自动收集，新增组件无需维护
const runtimeSrc = fileURLToPath(new URL('../../../src', import.meta.url))
// design / toolkit 的私有依赖：pnpm 隔离下不在 react 解析链，裸名 resolve 不到，
// 用 resolve.alias 指到包内真实依赖树（colorjs.io 的 ./fn 是 exports 子路径，须指向源文件）
const designDep = (p: string) => fileURLToPath(new URL(`../../../../design/node_modules/${p}`, import.meta.url))
const toolkitDep = (p: string) => fileURLToPath(new URL(`../../../../toolkit/node_modules/${p}`, import.meta.url))

function collectThirdPartyImports(dir: string, acc = new Set<string>()): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) {
      // stories 是 storybook 自身装配入口；__tests__ 只服务 vitest —— 均不进 preview 依赖图
      if (entry.name !== 'stories' && entry.name !== '__tests__') collectThirdPartyImports(p, acc)
      continue
    }
    // 测试与声明文件不参与运行时 import：测试文件会带出 vitest/@testing-library，
    // .d.ts 注释里的 `export * from "..."` 会被下面的 from 正则误采集
    if (!/\.(ts|tsx)$/.test(entry.name)) continue
    if (/(^|\.)(stories|test|spec)[.-]/.test(entry.name) || /\.d\.ts$/.test(entry.name)) continue
    for (const m of readFileSync(p, 'utf8').matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      const spec = m[1] ?? ''
      // 过滤：相对路径 / #/ 别名 / Node 内置 / workspace 内部包 / Storybook 框架 / react 本体
      if (/^(?![.#]|#\/|node:|@yaniverse\/|@storybook\/|storybook\/|react$|react\/)/.test(spec)) {
        acc.add(spec)
      }
    }
  }
  return [...acc].sort()
}

export default defineMain({
  stories: ['../../../src/**/*.mdx', '../../../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  // v11 起 preview 不再读 parameters.options.storySort，排序统一收在 main
  storySorts: [{ method: 'alphabetical', includeNames: true }],
  addons: ['@chromatic-com/storybook', '@storybook/addon-vitest', '@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: { strictMode: true },
  },
  core: {
    disableTelemetry: true,
    builder: '@storybook/builder-vite',
  },
  docs: {
    defaultName: '文档',
    // docsMode: true,
  },
  typescript: {
    check: false,
    // reactDocgen: 'react-docgen-typescript',
    // reactDocgenTypescriptOptions: {
    //   propFilter: (prop) => {
    //     if (!prop.parent) return true // 组件自身声明的 props
    //     const fileName = prop.parent.fileName
    //     // 放行内部包 + ark-ui（组件类型基础）
    //     if (fileName.includes('@yaniverse/') || fileName.includes('@ark-ui/')) return true
    //     // 过滤原生 HTML/React 属性噪音（onClick、aria-*、data-* 那几百个）
    //     if (fileName.includes('node_modules')) return false
    //     return true
    //   },
    // },
    // reactDocgen: false,
    // reactDocgen: 'react-docgen-typescript',
    // skipCompiler: true,
    // reactDocgenTypescriptOptions: {
    //   shouldExtractLiteralValuesFromEnum: true,
    //   shouldRemoveUndefinedFromOptional: true,
    //   savePropValueAsString: true,
    //   propFilter: (prop) => {
    //     if (!prop.parent) return true

    //     const fileName = prop.parent.fileName

    //     // ✅ 放行 monorepo 内部包（根据你的实际包名前缀修改）
    //     if (fileName.includes('@yaniverse/') || fileName.includes('@yaniverse/')) {
    //       return true
    //     }

    //     // ❌ 过滤掉其余 node_modules（第三方库的 HTMLAttributes 等）
    //     if (fileName.includes('node_modules')) {
    //       return false
    //     }

    //     return true
    //   },
    // },
  },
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

    config.optimizeDeps ??= {}
    config.optimizeDeps.include = [
      ...collectThirdPartyImports(runtimeSrc), // @ark-ui/react/* 等
      'bezier-easing',
      'tailwind-variants',
      'colorjs.io/fn',
      'cookie-es',
    ]

    return config
  },
})
