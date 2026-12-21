import { satteri } from '@astrojs/markdown-satteri'
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import codeblocks from 'starlight-codeblocks'

import { createDesignPlugin } from '@yaniverse/design/plugins/vite'

import { DEFAULT_LOCALE, LOCALES } from './src/lib/locales.ts'
import { apiSectionId } from './src/plugins/api-section-id.ts'
import { exampleLoader } from './src/plugins/example-loader.ts'
import { exampleManifest } from './src/plugins/example-manifest.ts'
import { linkSafety } from './src/plugins/link-safety.ts'

// https://astro.build/config
export default defineConfig({
  experimental: { contentIntellisense: true },
  // 生产域名（Cloudflare Workers 免费二级）；canonical / sitemap / hreflang 都从这里派生。
  // 将来换自定义域只改这一处。
  site: 'https://docs.yaniverse.workers.dev',
  redirects: { '/': '/en/' },
  // Sätteri 是 Astro 7 的默认 markdown 处理器；旧的 `markdown.remarkPlugins` 已废弃。
  markdown: {
    processor: satteri({
      // MDX 也继承这个处理器；示例加载器必须在 mdast 阶段把 `<Example name>`
      // 展开成静态 island（remark 插件在 Sätteri 下不执行）。
      mdastPlugins: [exampleLoader()],
      // API 段的段落标题（`## API 参考`）紧挨在 `<ComponentApi />` 前面，给它打固定的
      // `api-reference` 锚：两种语言共用，ToC 中间件靠它认出「这页有 API 段」。
      // part 标题与表格不走 markdown，由 components/api/component-api.astro 渲染。
      // 链接安全全局生效：MDX 与 content loader 共用站点处理器，危险协议降级为文字。
      hastPlugins: [apiSectionId(), linkSafety()],
    }),
  },
  integrations: [
    starlight({
      plugins: [codeblocks({ inlineHighlighting: { defaultLanguage: 'tsx' }, lineStates: { prefix: false } })],
      title: 'Yaniverse',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/carlosyan1807/yaniverse' }],
      customCss: ['./src/styles/global.css'],
      // EC 主题单源：themes 写在这里（Starlight 的 EC 集成会传给 EC，行内 code 也读同一份）。
      // plugins 与 styleOverrides 只能在 ec.config.mjs 注册，别搬到 starlight 配置（EC 会拒绝）。
      expressiveCode: {
        themes: ['starlight-dark', 'starlight-light'],
        // 显式写 themes 会让 Starlight 的 UI 色开关默认关闭（Night Owl 自带背景/边框色）；
        // 显式打开，保持与不写 themes 时一致的站点 UI 配色。
        useStarlightUiThemeColors: true,
        defaultProps: {
          wrap: true,
          hangingIndent: 2,
        },
      },
      // locale 清单在 src/lib/locales.ts 单源维护：Starlight 配置、i18n 文件与检查脚本共用。
      locales: LOCALES,
      defaultLocale: DEFAULT_LOCALE,
      // Starlight 覆盖层：文件名=覆盖键，目录语义「服务于覆盖契约的都进 starlight/」
      // LanguageSelect 用官方实现（原生 select + is:inline 跳转脚本），不需要覆盖。
      components: {
        ThemeSelect: './src/components/starlight/theme-select.astro',
        Pagination: './src/components/starlight/pagination.astro',
      },
      // route 数据设置后运行：先补 API 段 ToC/headings，再校验锚点唯一性（顺序不能反）。
      routeMiddleware: [
        './src/middlewares/component-api-toc.ts',
        './src/middlewares/heading-ids.ts',
        './src/middlewares/rendered-markdown.ts',
        './src/middlewares/last-updated.ts',
      ],
      sidebar: [
        {
          label: 'Get Started',
          translations: { 'zh-CN': '开始' },
          items: [{ autogenerate: { directory: 'getting-started' } }],
        },
        {
          // sidebar label 按 locale 翻译（官方 translations 通道，key 是 lang 不是 locale key）
          label: 'Components',
          translations: { 'zh-CN': '组件' },
          items: [{ autogenerate: { directory: 'react/components' } }],
        },
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [
      exampleManifest(),
      // design 主题 token 生成：直接消费 Starlight 的 data-theme（light/dark resolved），
      // 不再维护 data-appearance 垫片——首屏 data-theme 由 ThemeProvider 的 inline 脚本设置，
      // color-scheme 与 @custom-variant dark 由插件按同一 selector 生成。
      createDesignPlugin({
        outputPath: 'src/styles/design-theme.gen.css',
        selectors: { light: ':root, [data-theme=light]', dark: '[data-theme=dark]', emitColorScheme: true },
        // dev 下监听设计配置：改 palette 即重生成主题 CSS（不传则完全不 watch）。
        configFile: 'src/design.config.ts',
      }),
      tailwindcss(),
    ],
    resolve: {
      // workspace 包走 yaniverse condition 吃源码，预览与源码实时一致。
      // 注意：Vite 的 resolve.conditions 是「替换」默认值而非追加——
      // 必须显式带上 Vite 默认三件套，否则依赖的 browser / development|production
      // 条件入口会丢失（dev 下会用生产版依赖，client 侧可能选到 node 入口）。
      conditions: ['yaniverse', 'module', 'browser', 'development|production'],
    },
  },
})
