import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'
import { Fragment, useState } from 'react'

import { tableRecipe } from '@yaniverse/design/recipes'

import { IconArrowDown, IconArrowUp, IconChevronDown, IconChevronUp } from '#/components/icons/index.ts'
import type { TableProps } from '#/components/index.ts'
import { ScrollArea, Table } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const densityOptions = getKeys(tableRecipe.variants.density)
const selectedIntentOptions = getKeys(tableRecipe.variants.selectedIntent)
const selectedStyleOptions = getKeys(tableRecipe.variants.selectedStyle)

const meta = {
  component: Table.Root,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table.Root>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 滚动层最小拼装（应用层视角）：ui/table 不再内建滚动容器，
 * 需要滚动条时由消费方把 `ScrollArea` 包在 `Table.Content` 外。
 */
function ScrollAreaDemo({ children }: { children: React.ReactNode }) {
  return (
    <ScrollArea.Root gutter offsetX="xs" className="relative h-full min-h-0 w-full">
      <ScrollArea.Viewport>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal" className="ms-0" />
      <ScrollArea.Scrollbar orientation="vertical" />
    </ScrollArea.Root>
  )
}

type Person = { name: string; age: number; city: string }

const DATA: Person[] = [
  { name: '张三', age: 28, city: '北京' },
  { name: '李四', age: 34, city: '上海' },
  { name: '王五', age: 22, city: '广州' },
  { name: '赵六', age: 41, city: '深圳' },
]

function StaticTable({
  columnHeaderProps = {},
  cellProps = {},
  rootProps = {},
  striped = false,
}: {
  columnHeaderProps?: React.ComponentProps<typeof Table.ColumnHeader>
  cellProps?: React.ComponentProps<typeof Table.Cell>
  rootProps?: React.ComponentProps<typeof Table.Root>
  /** 条纹隔行：与 data-table 口径一致（偶数数据行上条纹，全行刷条纹是错误的演示） */
  striped?: boolean
}) {
  return (
    <Table.Root {...rootProps}>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader {...columnHeaderProps}>姓名</Table.ColumnHeader>
              <Table.ColumnHeader {...columnHeaderProps}>年龄</Table.ColumnHeader>
              <Table.ColumnHeader {...columnHeaderProps}>城市</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {DATA.map((person, index) => (
              <Table.Row key={person.name} data-parity={striped && index % 2 === 1 ? 'even' : undefined}>
                <Table.Cell {...cellProps}>{person.name}</Table.Cell>
                <Table.Cell {...cellProps}>{person.age}</Table.Cell>
                <Table.Cell {...cellProps}>{person.city}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}

/** 基础用法：不依赖 tanstack，纯展示层 */
export const Default = {
  name: '基础用法',
  render: () => <StaticTable />,
} satisfies Story

/** 密度三档：同一 variant 分发到 root / columnHeader / cell 三槽；此处逐槽传是展示子部局部覆盖（只在 Root 传即全表生效） */
/**
 * 撑满高度：`fillHeight` 让壳吃掉**父容器**剩余高度。
 *
 * 组件不知道宿主布局——「可用高度」只能由外部布局给出。这里用原生 HTML
 * 模拟常见应用外壳（header/footer 定高、main 吃剩余、内层 padding），与
 * 真实 Shell 同构；关键链路是纵向可收缩链一路传下来，
 * `min-h-0` 任一环缺失都会让内容撑破容器。
 */
export const FillHeight = {
  name: '撑满高度（fillHeight）',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="flex h-dvh w-full flex-col overflow-hidden border-r border-b border-l border-seam">
      <header className="flex h-12 shrink-0 items-center border-b border-seam px-4 text-sm">
        fillHeight：原生 HTML 外壳（header/footer 定高、main 吃剩余），表格在 main 内撑满并内部滚动
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="w-40 shrink-0 border-r border-seam px-3 py-4 text-sm text-ink-dim">Aside</aside>
        <main className="flex min-h-0 flex-1 flex-col p-4">
          <div className="flex min-h-0 flex-1 flex-col">
            <StaticTable rootProps={{ fillHeight: true }} />
          </div>
        </main>
      </div>
      <footer className="flex h-10 shrink-0 items-center border-t border-seam px-4 text-xs text-ink-dim">Footer</footer>
    </div>
  ),
} satisfies Story

export const Density = {
  name: '密度 sm/md/lg',
  render: () => (
    <StorySection description="密度三档：th 高度 / td 内边距逐实例传入（variants 经 Table.Root 传导，局部 props 可叠加覆盖）">
      {densityOptions.map((density) => (
        <StaticTable key={density} columnHeaderProps={{ density }} cellProps={{ density }} rootProps={{ density }} />
      ))}
    </StorySection>
  ),
} satisfies Story

/** 网格线 + 斑马纹：行态底色在 cell 层（Firefox 注记），纵向分隔由 cell/column 的 border-e 承担（border-separate 模型） */
export const GridLinesStriped = {
  name: '网格线 + 斑马纹',
  render: () => (
    <StorySection description="网格线 + 斑马纹：行态底色在 cell 层，纵分隔由 border-e 承担">
      <StaticTable columnHeaderProps={{ gridLines: true }} cellProps={{ gridLines: true }} />
      <StaticTable columnHeaderProps={{ gridLines: true }} cellProps={{ gridLines: true }} striped />
    </StorySection>
  ),
} satisfies Story

/** 列固定：pinned 变体只给结构（sticky / 不透明实底 / z-1）+ 边缘阴影类；边缘阴影由 `data-pinned-edge` 标记驱动（此处手写，data-table 由 renderer 单源计算），动态偏移是 renderer-owned 内联。贴缘 / 无溢出显隐归 data-table 装配层，本故事只演示结构与边缘视觉 */
export const Pinned = {
  name: '列固定 start/end',
  render: () => (
    <StorySection description="列固定：结构归 recipe；边缘阴影由 data-pinned-edge 驱动（贴缘显隐归 data-table 装配）">
      <div>
        <p className="text-sm text-ink-dim">结构 + 边缘阴影（data-pinned-edge 标记）</p>
        <div className="max-w-xl">
          <Table.Root>
            <ScrollAreaDemo>
              <Table.Content>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                      姓名（固定左）
                    </Table.ColumnHeader>
                    <Table.ColumnHeader>年龄</Table.ColumnHeader>
                    <Table.ColumnHeader>城市</Table.ColumnHeader>
                    <Table.ColumnHeader>备注</Table.ColumnHeader>
                    <Table.ColumnHeader pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                      操作（固定右）
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {DATA.map((person) => (
                    <Table.Row key={person.name}>
                      <Table.Cell pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                        {person.name}
                      </Table.Cell>
                      <Table.Cell>{person.age}</Table.Cell>
                      <Table.Cell>{person.city}</Table.Cell>
                      <Table.Cell>备注信息备注信息备注信息</Table.Cell>
                      <Table.Cell pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                        编辑
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </ScrollAreaDemo>
          </Table.Root>
        </div>
      </div>
      <div>
        <p className="text-sm text-ink-dim">定宽内容逼出横滚：偏移仍是 renderer-owned 内联（贴缘显隐归 data-table）</p>
        <div className="max-w-xl">
          <Table.Root>
            <ScrollAreaDemo>
              <Table.Content style={{ minWidth: 640 }}>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                      姓名（固定左）
                    </Table.ColumnHeader>
                    <Table.ColumnHeader>年龄</Table.ColumnHeader>
                    <Table.ColumnHeader>城市</Table.ColumnHeader>
                    <Table.ColumnHeader>备注</Table.ColumnHeader>
                    <Table.ColumnHeader pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                      操作（固定右）
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {DATA.map((person) => (
                    <Table.Row key={person.name}>
                      <Table.Cell pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                        {person.name}
                      </Table.Cell>
                      <Table.Cell>{person.age}</Table.Cell>
                      <Table.Cell>{person.city}</Table.Cell>
                      <Table.Cell>备注信息备注信息备注信息</Table.Cell>
                      <Table.Cell pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                        编辑
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </ScrollAreaDemo>
          </Table.Root>
        </div>
      </div>
    </StorySection>
  ),
} satisfies Story

/** 行态：选中行 + 详情行（expandable rows 归 tableRecipe 的 detail 变体，不另建 recipe） */
export const RowStates = {
  name: '选中行 + 详情行',
  render: () => (
    <Table.Root>
      <ScrollAreaDemo>
        <Table.Content defaultExpandedValue={['李四']}>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>姓名</Table.ColumnHeader>
              <Table.ColumnHeader>年龄</Table.ColumnHeader>
              <Table.ColumnHeader>城市</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row data-selected>
              <Table.Cell>张三（选中）</Table.Cell>
              <Table.Cell>28</Table.Cell>
              <Table.Cell>北京</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <span className="flex items-center gap-1">
                  <Table.ExpandTrigger rowId="李四" />
                  李四
                </span>
              </Table.Cell>
              <Table.Cell>34</Table.Cell>
              <Table.Cell>上海</Table.Cell>
            </Table.Row>
            <Table.ExpandableContent rowId="李四" colSpan={3}>
              <div className="flex w-full items-center bg-success-ui p-4">李四的详情面板（detail 变体行）</div>
            </Table.ExpandableContent>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  ),
} satisfies Story

/**
 * 选中边框：逐表可选（默认关）。环的上下界都不是新增线——下界与左右在既有槽位换色，
 * 上界由外阴影覆盖上一行的分隔线（首行退化为行内顶线）；故选中/取消零布局位移
 * （旧实现用行上边框：每选中行 +1px 且并出 2px 双线）。末组为全选高度对照。
 */
type SelectedDemoProps = TableProps & { label: string }

/** 选中态演示表：variants 与 classNames 都经 `Table.Root`（StyleContext 传导给所有子部） */
function SelectedDemo({ label, ...rootProps }: SelectedDemoProps) {
  return (
    <Table.Root {...rootProps}>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>{label}</Table.ColumnHeader>
              <Table.ColumnHeader>城市</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row data-selected>
              <Table.Cell>张三（选中）</Table.Cell>
              <Table.Cell>北京</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>李四</Table.Cell>
              <Table.Cell>上海</Table.Cell>
            </Table.Row>
            <Table.Row data-selected>
              <Table.Cell>王五（选中）</Table.Cell>
              <Table.Cell>广州</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}

/**
 * 选中态两轴：`selectedStyle` 四档（底色 / 极淡底+环 / 底色+环 / 无）、
 * `selectedIntent` 六色系（与 badge/callout 同一枚举）；
 * 末项演示「accent 竖条」用 `selectedStyle="none"` + 应用层类实现（不进配方轴）。
 */
export const SelectedAxes = {
  name: '选中态两轴（形态 × 色系 + 自定义 accent）',
  render: () => (
    <StorySection description="形态四档（intent=info）→ 色系六档（style=surface）→ accent 条（none + 应用层类）">
      <div className="grid grid-cols-2 gap-6">
        {selectedStyleOptions.map((style) => (
          <SelectedDemo key={style} label={`selectedStyle="${style}"`} selectedStyle={style} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6">
        {selectedIntentOptions.map((intent) => (
          <SelectedDemo
            key={intent}
            label={`selectedIntent="${intent}"`}
            selectedStyle="surface"
            selectedIntent={intent}
          />
        ))}
      </div>
      <SelectedDemo
        label="自定义 accent 条"
        selectedStyle="none"
        classNames={{
          body: '[&>tr[data-selected]>td:first-child]:shadow-[inset_3px_0_0_0_var(--color-primary)] [&>tr[data-selected]>td]:bg-[color-mix(in_srgb,var(--color-primary-ui)_45%,transparent)]',
        }}
      />
    </StorySection>
  ),
} satisfies Story

export const SelectedSurface = {
  name: '选中态：环开关对照（surface）',
  render: () => (
    <StorySection description="选中环开关对照 + 全选高度对照（零布局位移，旧 border-t 方案退役）">
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row data-selected>
                <Table.Cell>张三（选中，无边框）</Table.Cell>
                <Table.Cell>北京</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>李四</Table.Cell>
                <Table.Cell>上海</Table.Cell>
              </Table.Row>
              <Table.Row data-selected>
                <Table.Cell>王五（选中，无边框）</Table.Cell>
                <Table.Cell>哈尔滨</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body selectedStyle="surface">
              <Table.Row data-selected>
                <Table.Cell>张三（选中，有边框）</Table.Cell>
                <Table.Cell>北京</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>李四</Table.Cell>
                <Table.Cell>上海</Table.Cell>
              </Table.Row>
              <Table.Row data-selected>
                <Table.Cell>王五（选中，有边框）</Table.Cell>
                <Table.Cell>哈尔滨</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      {/* 全选高度对照：同一数据、同全选中，左无环右有环——两表总高与各行高应逐像素一致 */}
      <div className="grid grid-cols-2 gap-6">
        <Table.Root>
          <ScrollAreaDemo>
            <Table.Content>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>姓名</Table.ColumnHeader>
                  <Table.ColumnHeader>城市</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {DATA.map((person) => (
                  <Table.Row key={person.name} data-selected>
                    <Table.Cell>{person.name}（全选，无环）</Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </ScrollAreaDemo>
        </Table.Root>
        <Table.Root>
          <ScrollAreaDemo>
            <Table.Content>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>姓名</Table.ColumnHeader>
                  <Table.ColumnHeader>城市</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body selectedStyle="surface">
                {DATA.map((person) => (
                  <Table.Row key={person.name} data-selected>
                    <Table.Cell>{person.name}（全选，有环）</Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </ScrollAreaDemo>
        </Table.Root>
      </div>
    </StorySection>
  ),
} satisfies Story

/**
 * 主题变量：行态色与环色均为**最终色**变量——应用层传什么显示什么（本例行态改用
 * 红色系、选中底色加深到 12%、环色跟随覆盖后的 primary）；tbody 另设底色即出嵌入
 * 效果（thead 透明取 root 色）。零覆盖 = 出厂配方。
 */
export const Themed = {
  name: '主题变量（应用层覆盖行态色/环色 + 嵌入 tbody）',
  render: () => (
    <Table.Root
      style={
        {
          '--color-primary': 'oklch(62% 0.22 25)',
          '--table-row-selected-bg': 'color-mix(in srgb, var(--color-primary) 12%, transparent)',
          '--table-body-bg': 'var(--color-surface)',
        } as CSSProperties
      }>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>姓名</Table.ColumnHeader>
              <Table.ColumnHeader>年龄</Table.ColumnHeader>
              <Table.ColumnHeader>城市</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body selectedStyle="surface">
            <Table.Row data-selected>
              <Table.Cell>张三（红选中 + 边框）</Table.Cell>
              <Table.Cell>28</Table.Cell>
              <Table.Cell>北京</Table.Cell>
            </Table.Row>
            <Table.Row data-parity="even">
              <Table.Cell>李四</Table.Cell>
              <Table.Cell>34</Table.Cell>
              <Table.Cell>上海</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  ),
} satisfies Story

/** 外观预设：card 默认嵌入壳；plain 去壳底（圆角正交保留），专给 Card/dialog 里用（本例不刷条纹，纯看壳对比） */
export const Appearance = {
  name: '外观预设 card/plain',
  render: () => (
    <StorySection description="card 默认嵌入壳 / plain 去壳底（圆角正交保留，纯看壳对比）">
      <StaticTable rootProps={{ appearance: 'card' }} />
      <div className="rounded-lg bg-info-ui p-4">
        <StaticTable rootProps={{ appearance: 'plain' }} />
      </div>
    </StorySection>
  ),
} satisfies Story

/**
 * 排序指示器：交互三态 + 形态变体。
 *
 * - 左侧单列可点击：未排序 → 升序 → 降序循环（只变指示器与 `aria-sort`，行不排序）；
 * - 右侧静态展示 icons / 函数 children / 子件拼装；子件不内置图标，需显式传 children；
 * - 末两列演示 `aria-sort` 规则：可排未排 → `none`，不可排 → 不输出。
 */
export const SortIndicatorStory = {
  name: '排序指示器',
  render: () => {
    const [sorted, setSorted] = useState<false | 'asc' | 'desc'>(false)
    const cycle = () => setSorted((current) => (current === false ? 'asc' : current === 'asc' ? 'desc' : false))
    const label = sorted === false ? '未排序' : sorted === 'asc' ? '升序' : '降序'

    return (
      <StorySection description="点击「姓名」表头循环 未排序→升序→降序（仅指示器/aria-sort 变化，行不排序）；右侧为 icons / 函数 children / 子件拼装形态">
        <Table.Root>
          <ScrollAreaDemo>
            <Table.Content>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader sortable sorted={sorted} highlight={Boolean(sorted)}>
                    <Table.ColumnHeaderContent>
                      <Table.ColumnHeaderMain>
                        <button
                          type="button"
                          onClick={cycle}
                          className="inline-flex items-center gap-1 font-medium text-ink outline-none focus-visible:text-ink-dim">
                          姓名（{label}）
                        </button>
                        <Table.SortIndicator sorted={sorted} />
                      </Table.ColumnHeaderMain>
                    </Table.ColumnHeaderContent>
                  </Table.ColumnHeader>
                  <Table.ColumnHeader sortable sorted="asc">
                    <span className="inline-flex items-center gap-1 font-medium text-ink">图标覆盖</span>
                    <Table.SortIndicator
                      sorted="asc"
                      icons={{
                        asc: <IconArrowUp className="size-[1em]" />,
                        desc: <IconArrowDown className="size-[1em]" />,
                      }}
                    />
                  </Table.ColumnHeader>
                  <Table.ColumnHeader sortable sorted="desc">
                    <span className="inline-flex items-center gap-1 font-medium text-ink">函数 children</span>
                    <Table.SortIndicator sorted="desc">
                      {(direction) =>
                        direction === 'asc' ? (
                          <IconArrowUp className="size-[1em]" />
                        ) : (
                          <IconArrowDown className="size-[1em]" />
                        )
                      }
                    </Table.SortIndicator>
                  </Table.ColumnHeader>
                  <Table.ColumnHeader sortable sorted="asc">
                    <span className="inline-flex items-center gap-1 font-medium text-ink">子件拼装</span>
                    <Table.SortIndicator sorted="asc">
                      {(direction) => (
                        <>
                          <Table.SortIndicatorAsc sorted={direction}>
                            <IconChevronUp className="size-[1em]" />
                          </Table.SortIndicatorAsc>
                          <Table.SortIndicatorDesc sorted={direction}>
                            <IconChevronDown className="size-[1em]" />
                          </Table.SortIndicatorDesc>
                        </>
                      )}
                    </Table.SortIndicator>
                  </Table.ColumnHeader>
                  <Table.ColumnHeader sortable sorted={false}>
                    <span className="inline-flex items-center gap-1 font-medium text-ink">可排未排</span>
                    <Table.SortIndicator sorted={false} />
                  </Table.ColumnHeader>
                  <Table.ColumnHeader>
                    <span className="inline-flex items-center gap-1 font-medium text-ink">不可排</span>
                  </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                <Table.Row>
                  <Table.Cell>当前：{label}</Table.Cell>
                  <Table.Cell>覆盖件吃 currentColor</Table.Cell>
                  <Table.Cell>拿到 sorted 自行分支</Table.Cell>
                  <Table.Cell>子件各收 sorted 自算点亮</Table.Cell>
                  <Table.Cell>aria-sort=none</Table.Cell>
                  <Table.Cell>无 aria-sort</Table.Cell>
                </Table.Row>
              </Table.Body>
            </Table.Content>
          </ScrollAreaDemo>
        </Table.Root>
      </StorySection>
    )
  },
} satisfies Story
/**
 * 列头槽件（`ColumnHeaderMain/Aside/Reveal`）：主区 + 尾区 + 悬浮控件。
 * 悬浮控件隐藏时保留占宽，hover / 列头焦点时显形；排序/过滤态由列级 context
 * 自动下发到 Main/Aside/Reveal，不要求逐件手动挂属性。
 */
export const HeaderParts = {
  name: '列头槽件（主区/尾区/悬浮控件/拖拽浮层）',
  render: () => (
    <Table.Root>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader sorted="asc" highlight>
                <Table.ColumnHeaderContent>
                  <Table.ColumnHeaderMain>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <span>姓名（已排序）</span>
                      <Table.SortIndicator sorted="asc" />
                    </span>
                  </Table.ColumnHeaderMain>
                  <Table.ColumnHeaderAside>
                    <Table.ColumnHeaderReveal>
                      <button type="button" className="text-xs text-ink-dim" aria-label="姓名列操作">
                        ⋯
                      </button>
                    </Table.ColumnHeaderReveal>
                  </Table.ColumnHeaderAside>
                </Table.ColumnHeaderContent>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Table.ColumnHeaderContent>
                  <Table.ColumnHeaderMain>
                    <span>年龄</span>
                  </Table.ColumnHeaderMain>
                  <Table.ColumnHeaderAside>
                    <Table.ColumnHeaderReveal>
                      <button type="button" className="text-xs text-ink-dim" aria-label="年龄列操作">
                        ⋯
                      </button>
                    </Table.ColumnHeaderReveal>
                  </Table.ColumnHeaderAside>
                </Table.ColumnHeaderContent>
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell highlight>张三</Table.Cell>
              <Table.Cell>28</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  ),
} satisfies Story

/**
 * 空态 + 加载遮罩（纯受控哑件）：Empty 自带 tbody 跨列居中，Loading 绝对定位铺满
 * 滚动宿主（宿主须为定位容器——由消费方 ScrollArea 提供）。互斥逻辑归消费方。
 */
export const EmptyLoading = {
  name: '空态与加载遮罩',
  render: () => (
    <StorySection description="Empty tbody 跨列居中 / Loading 绝对铺满（互斥逻辑归消费方）">
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Empty colSpan={2} />
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell>张三</Table.Cell>
                <Table.Cell>北京</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
        <Table.Loading show />
      </Table.Root>
    </StorySection>
  ),
} satisfies Story

function ExpansionDemo() {
  const [controlled, setControlled] = useState<string[]>(['李四'])
  return (
    <StorySection description="非受控（defaultExpandedValue 自闭环）/ 受控（expandedValue + 全部展开/收起）——零 v9，accordion 态 + collapsible 动画">
      <p className="text-sm text-ink-dim">非受控：点击钮自开合</p>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content defaultExpandedValue={['张三']}>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {DATA.map((person) => (
                <Fragment key={person.name}>
                  <Table.Row rowId={person.name}>
                    <Table.Cell>
                      <Table.ExpandTrigger rowId={person.name} />
                      {person.name}
                    </Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                  <Table.ExpandableContent rowId={person.name} colSpan={2}>
                    <div className="px-4 py-3 text-sm text-ink-dim">
                      {person.name}，{person.age} 岁，来自{person.city}。
                    </div>
                  </Table.ExpandableContent>
                </Fragment>
              ))}
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <p className="text-sm text-ink-dim">受控：外部 state 驱动</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => setControlled(DATA.map((p) => p.name))}>
          全部展开
        </button>
        <button type="button" onClick={() => setControlled([])}>
          全部收起
        </button>
      </div>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content expandedValue={controlled} onExpandedChange={setControlled}>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>姓名</Table.ColumnHeader>
                <Table.ColumnHeader>城市</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {DATA.map((person) => (
                <Fragment key={person.name}>
                  <Table.Row rowId={person.name}>
                    <Table.Cell>
                      <Table.ExpandTrigger rowId={person.name} />
                      {person.name}
                    </Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                  <Table.ExpandableContent rowId={person.name} colSpan={2}>
                    <div className="px-4 py-3 text-sm text-ink-dim">详情：{person.name}</div>
                  </Table.ExpandableContent>
                </Fragment>
              ))}
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
    </StorySection>
  )
}

/** 行展开：accordion 态容器挂 Content（非受控 + 受控双表示例），零 v9 自闭环 */
export const Expansion = {
  name: '行展开',
  render: () => <ExpansionDemo />,
} satisfies Story

/** 原生列组：ColumnGroup/Column 只做结构，宽度必须显式给 */
export const ColumnGroup = {
  name: '列组（原生 colgroup）',
  render: () => (
    <StorySection description="Table.ColumnGroup + Table.Column 是原生 colgroup/col 薄结构；不读 context、不接 Resizer，宽度由使用方显式给。">
      <Table.Root>
        <Table.Content style={{ width: 280, tableLayout: 'fixed' }}>
          <Table.ColumnGroup>
            <Table.Column style={{ width: 160 }} />
            <Table.Column style={{ width: 120 }} />
          </Table.ColumnGroup>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>姓名</Table.ColumnHeader>
              <Table.ColumnHeader>城市</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>张三</Table.Cell>
              <Table.Cell>北京</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.Root>
    </StorySection>
  ),
} satisfies Story
