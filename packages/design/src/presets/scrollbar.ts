/**
 * 原生滚动条皮肤（单源）：细、淡、透明轨——token 驱动，与自绘 ScrollArea 同视觉语言。
 *
 * 分工：自绘留给重型滚动区（table 的 pin 阴影/厚度变量/hover 显隐）；
 * 其余滚动区（menu/select/listbox/combobox 的 content…）一律原生滚动 + 此皮肤。
 * Tailwind core scrollbar-* 工具族（scrollbar-width/color 语义；Firefox 全支持、
 * Chromium 131+ 支持）。本文件只收形状语义，颜色跟随各家 intent 时调用方自理
 * （默认中性 ink 系，直接消费即可）。
 */
export const native = [
  'scrollbar-thin',
  'scrollbar-thumb-ink/20 hover:scrollbar-thumb-ink/30',
  'scrollbar-track-transparent',
] as const
