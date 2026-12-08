import type { ClassValue, VariantProps } from 'tailwind-variants/config'
import { createTwMerge } from 'tailwind-variants/config'
import { createCN, createTV } from 'tailwind-variants/lite'

// 合并引擎单一化（tv v4）：`cn` 与 `tv` 共用同一个 `twMerge` 实例，杜绝双表分歧
// （此前 cnfast 与 tv 各持一张表，`text-tiny` 只在 tv 侧登记，走 cn 的类串会被误判同组互斥吞掉）。
//
// v4 入口拆分：`/config` 带表编译器（`createTwMerge` / `twMergeConfig`），`/lite` 只有 recipe 运行时
// （`createTV` / `createCN`）。自定义 classGroup 必须走前者，绑定 cn 必须走后者——故双 import。
// 详见 https://www.tailwind-variants.org/docs/api-reference#createcn
//
// 自定义合并行为：项目字体 token `text-tiny`（globals.css `--text-tiny`）不在 tv 内置
// font-size scale 中——未声明时它落入 `text-*` 的 color 组兜底判定，与 `text-ink-dim`
// 等同组互斥（实测吞掉颜色类），且与 `text-xs` 等不合并（双字号类共存、由 CSS 源序决胜）。
// 此处显式登记为 font-size，使字号/颜色两组互不干扰。
const twMerge = createTwMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['tiny'] }],
    },
  },
})

/** 类名拼接：clsx 语义 + 冲突消解（与 `tv` 同一张定制表） */
const cn = createCN({ twMerge })

/** recipe 工厂：注入定制 merger，与 `cn` 同源 */
const tv = createTV({ twMerge })

// ClassValue re-export：tv slot 函数 className 参数的受理类型（数组/falsy 条件拼装，无 object 形态）；
// packages/react 不直依 tailwind-variants，经此处转手消费（WithClassNames 值类型）。
export { type ClassValue, cn, tv, type VariantProps }
