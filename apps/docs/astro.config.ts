import { satteri } from '@astrojs/markdown-satteri'
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

import { createDesignPlugin } from '@yaniverse/design/plugins/vite'

import { partHeadingsHast, partHeadingsMdast } from './src/plugins/part-headings.ts'

// https://astro.build/config
export default defineConfig({
  // 生产域名（Cloudflare Workers 免费二级）；canonical / sitemap / hreflang 都从这里派生。
  // 将来换自定义域只改这一处。
  site: 'https://docs.yaniverse.workers.dev',
  redirects: { '/': '/en/' },
  // 标题锚 id：`Chip.Root` 默认会压成 `chiproot`，这里改成 kebab-case（`chip-root`）。
  // 同一组插件还负责在 part 标题行尾挂元素 badge。
  // Sätteri 是 Astro 7 的默认 markdown 处理器；旧的 `markdown.remarkPlugins` 已废弃。
  markdown: {
    processor: satteri({
      mdastPlugins: [partHeadingsMdast()],
      hastPlugins: [partHeadingsHast()],
    }),
  },
  integrations: [
    starlight({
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
      },
      locales: {
        // 主语言也带前缀：内容树 src/content/docs/zh-cn/ 与 docs/en/ 平级，
        // 而不是「根目录是中文、en/ 是英文」——后者在多语言站点里没有语义。
        en: {
          label: 'English',
          lang: 'en',
        },
        'zh-cn': {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      defaultLocale: 'en',
      // Starlight 覆盖层：文件名=覆盖键，目录语义「服务于覆盖契约的都进 starlight/」
      // LanguageSelect 用官方实现（原生 select + is:inline 跳转脚本），不需要覆盖。
      components: {
        ThemeSelect: './src/components/starlight/theme-select.astro',
        Pagination: './src/components/starlight/pagination.astro',
      },
      // route 数据设置后运行：校验真实 headings 的锚点唯一性（手写标题与 part 标题撞 slug）。
      routeMiddleware: ['./src/middlewares/heading-ids.ts'],
      sidebar: [
        {
          label: '开始',
          translations: { en: 'Get Started' },
          items: [{ autogenerate: { directory: 'getting-started' } }],
        },
        {
          label: '组件',
          // sidebar label 按 locale 翻译（官方 translations 通道）
          translations: { en: 'Components' },
          items: [{ autogenerate: { directory: 'components' } }],
        },
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [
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
