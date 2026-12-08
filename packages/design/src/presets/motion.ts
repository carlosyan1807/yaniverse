/**
 * 出入场动效拼装件（styles/animations.css 原语的 recipe 侧接线）。
 *
 * 机制：原语类（fade-in/zoom-in/…）只写 `--enter-*` / `--exit-*` 变量，由聚合
 * keyframes（animate-in/out）消费——单个原语无聚合器是惰性的，所以每个拼装件
 * 自带聚合器，组合时聚合器重复出现无害（tv 经 tailwind-merge 去重）。
 * 第一级 open/closed 即 `data-state` 的直接映射；fade 是基线、zoom 可选拼装，
 * 各组件的取舍（select 无 zoom、popover 无 zoom-out、tooltip 精调时长）留在消费侧。
 *
 * 不适用：drawer content（zag `data-swipe-direction` 方向驱动）、collapsible 系
 * （走 `--animate-expand-height` token）、toast（独立动效体系）。
 */
export const motion = {
  open: {
    fade: 'data-[state=open]:fade-in data-[state=open]:animate-in',
    zoom: 'data-[state=open]:zoom-in data-[state=open]:animate-in',
  },
  closed: {
    fade: 'data-[state=closed]:fade-out data-[state=closed]:animate-out',
    zoom: 'data-[state=closed]:zoom-out data-[state=closed]:animate-out',
  },
} as const
