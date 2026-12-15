import { Table } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AppearanceExample from './examples/appearance.tsx'
import ColumnGroupExample from './examples/column-group.tsx'
import DefaultExample from './examples/default.tsx'
import DensityExample from './examples/density.tsx'
import EmptyLoadingExample from './examples/empty-loading.tsx'
import ExpansionExample from './examples/expansion.tsx'
import FillHeightExample from './examples/fill-height.tsx'
import GridLinesStripedExample from './examples/grid-lines-striped.tsx'
import HeaderPartsExample from './examples/header-parts.tsx'
import PinnedExample from './examples/pinned.tsx'
import RowStatesExample from './examples/row-states.tsx'
import SelectedAxesExample from './examples/selected-axes.tsx'
import SelectedSurfaceExample from './examples/selected-surface.tsx'
import SortIndicatorExample from './examples/sort-indicator.tsx'
import ThemedExample from './examples/themed.tsx'

const meta = preview.meta({
  component: Table.Root,
  parameters: { layout: 'padded' },
})

export const Basic = meta.story({ render: DefaultExample })
export const FillHeight = meta.story({ render: FillHeightExample, parameters: { layout: 'fullscreen' } })
export const Density = meta.story({ render: DensityExample })
export const GridLinesStriped = meta.story({ render: GridLinesStripedExample })
export const Pinned = meta.story({ render: PinnedExample })
export const RowStates = meta.story({ render: RowStatesExample })
export const SelectedAxes = meta.story({ render: SelectedAxesExample })
export const SelectedSurface = meta.story({ render: SelectedSurfaceExample })
export const Themed = meta.story({ render: ThemedExample })
export const Appearance = meta.story({ render: AppearanceExample })
export const SortIndicator = meta.story({ render: SortIndicatorExample })
export const HeaderParts = meta.story({ render: HeaderPartsExample })
export const EmptyLoading = meta.story({ render: EmptyLoadingExample })
export const Expansion = meta.story({ render: ExpansionExample })
export const ColumnGroup = meta.story({ render: ColumnGroupExample })
