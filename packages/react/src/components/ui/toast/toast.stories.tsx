import type { ToasterProps } from '#/components/index.ts'
import { Toaster } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AccentExample from './examples/accent.tsx'
import AssemblyExample from './examples/assembly.tsx'
import CustomProgressExample from './examples/custom-progress.tsx'
import HoverPauseExample from './examples/hover-pause.tsx'
import MetaControlExample from './examples/meta-control.tsx'
import PlacementsExample from './examples/placements.tsx'
import ProgressExample from './examples/progress.tsx'
import PromiseFlowExample from './examples/promise-flow.tsx'
import VariantsExample from './examples/variants.tsx'

// 各 story 的 render 均自带 <Toaster>，store 为模块级单例（非 CSF args）。
// Storybook 的 `component` 仅用于文档/类型归属，故把必填 toaster 在类型层放宽为可选
// （单次 cast，无运行时影响）。
type MetaProps = Omit<ToasterProps, 'toaster'> & { toaster?: ToasterProps['toaster'] }

const meta = preview.meta({
  component: Toaster as (props: MetaProps) => React.JSX.Element,
})

export const Variants = meta.story({ render: VariantsExample })
export const Placements = meta.story({ render: PlacementsExample })
export const PromiseFlow = meta.story({ render: PromiseFlowExample })
export const Progress = meta.story({ render: ProgressExample })
export const HoverPause = meta.story({ render: HoverPauseExample })
export const Assembly = meta.story({ render: AssemblyExample })
export const MetaControl = meta.story({ render: MetaControlExample })
export const CustomProgress = meta.story({ render: CustomProgressExample })
export const Accent = meta.story({ render: AccentExample })
