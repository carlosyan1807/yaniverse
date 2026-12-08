/**
 * icons 域入口桶：图标家族公共面——Icon 底座 + 生成组件 + Spinner。
 *
 * Icon 为通用图标底座（可塞任意 children）；icon-set.gen.tsx 为构建期
 * 产物（react 面全名清单 → design 提取 → 本包渲染），经本桶透传。
 */

export { Icon, type IconProps } from './icon.tsx'
export * from './icon-set.gen.tsx'
export { Spinner, type SpinnerProps } from './spinner.tsx'
