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
      locales: {
        // 主语言也带前缀：内容树 src/content/docs/zh-cn/ 与 docs/en/ 平级，
        // 而不是「根目录是中文、en/ 是英文」——后者在多语言站点里没有语义。
        'zh-cn': {
          label: '简体中文',
          lang: 'zh-CN',
        },
        en: {
          label: 'English',
          lang: 'en',
        },
      },
      defaultLocale: 'en',
      // Starlight 覆盖层：文件名=覆盖键，目录语义「服务于覆盖契约的都进 starlight/」
      components: {
        LanguageSelect: './src/components/starlight/language-select.astro',
        ThemeSelect: './src/components/starlight/theme-select.astro',
        Pagination: './src/components/starlight/pagination.astro',
      },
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
      // 全局主题桥（每页 head 注入）：Starlight(data-theme) → yaniverse 设计层。
      // - data-appearance：design-theme.gen.css 的 palette selector 消费（预览岛组件皮肤）；
      // - color-scheme：design colors.gen.css 的 light-dark() token 双态依赖此属性
      //   （Starlight 只切 data-theme，不动 color-scheme，需桥补齐）。
      head: [
        {
          tag: 'script',
          attrs: { type: 'module' },
          content: `(() => {
            const root = document.documentElement
            const media = window.matchMedia('(prefers-color-scheme: dark)')
            const sync = () => {
              const theme = root.dataset.theme
              const dark = theme === 'dark' || (theme !== 'light' && media.matches)
              root.dataset.appearance = dark ? 'dark' : 'light'
              root.style.colorScheme = dark ? 'dark' : 'light'
            }
            new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] })
            media.addEventListener('change', sync)
            sync()
          })()`,
        },
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [
      // design 主题 token 生成（data-appearance 双 selector）
      createDesignPlugin({ outputPath: 'src/styles/design-theme.gen.css' }),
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
