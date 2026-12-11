/**
 * design 主题配置（dev 下由 createDesignPlugin 监听，变更即重生成 design-theme.gen.css）。
 *
 * 导出名 `sharedColorsConfig` 是插件的 configFile 协议：dev 下插件重新 import 本模块，
 * 取这个导出重新生成主题 CSS。值取 design 包的默认 palette——与 build 时未显式传
 * palette 的默认值同源，所以 dev 与 build 的产物一致。
 *
 * 注意：这里只覆盖「docs 侧配置变化」的热更；改 design 包内 colors 源码仍需重启 dev。
 */
export { DEFAULT_PALETTE_CONFIG as sharedColorsConfig } from '@yaniverse/design/colors'
