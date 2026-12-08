import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'

import { scrollAreaRecipe } from '@yaniverse/design/recipes'

import { ScrollArea } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const thicknessOptions = getKeys(scrollAreaRecipe.variants.thickness)
// offset 的 none 与「不传」等价（Default/Both 已展示贴边），故只列有边距的四档
const offsetOptions = getKeys(scrollAreaRecipe.variants.offsetX).filter((o) => o !== 'none')
// gap 的 none 是「零缝」对照基准，按序列保留
const gapXOptions = getKeys(scrollAreaRecipe.variants.gapX)
const gapYOptions = getKeys(scrollAreaRecipe.variants.gapY)

const meta = {
  component: ScrollArea,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <ScrollArea
      {...args}
      className="h-40 w-64 rounded-md border border-edge"
      classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} className="py-1">
          滚动内容行 {i + 1}
        </p>
      ))}
    </ScrollArea>
  ),
} satisfies Story

export const Both = {
  name: '双向滚动',
  render: (args) => (
    <ScrollArea {...args} orientations="both" className="h-40 w-64">
      <p className="w-80">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <p className="w-80">
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
        aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo
        enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
        qui ratione voluptatem sequi nesciunt.
      </p>
      <p className="w-80">
        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque
        corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in
        culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
      </p>
    </ScrollArea>
  ),
} satisfies Story

export const AutoHide = {
  name: '自动隐藏',
  render: (args) => (
    <ScrollArea
      {...args}
      autoHide
      className="h-40 w-64 rounded-md border border-edge"
      classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} className="py-1">
          滚动内容行 {i + 1}
        </p>
      ))}
    </ScrollArea>
  ),
} satisfies Story

export const Thickness = {
  name: '粗细',
  render: (args) => (
    <StorySection description="thickness 全档（标签为轴值，demo 内 caption 保留）">
      <StoryRow>
        {thicknessOptions.map((thickness) => (
          <div key={thickness} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">{thickness}</span>
            <ScrollArea
              {...args}
              thickness={thickness}
              className="h-40 w-44 rounded-md border border-edge"
              classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
              {Array.from({ length: 20 }).map((_, i) => (
                <p key={i} className="py-1">
                  滚动内容行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Native = {
  name: '原生形态',
  render: (args) => (
    <ScrollArea {...args} native orientations="both" className="h-40 w-64">
      <p className="w-80">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </p>
      <p className="w-80">
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
        aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
      </p>
    </ScrollArea>
  ),
} satisfies Story

export const Offset = {
  name: '边距',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="offsetX/offsetY 双轴边距：双轴同值 / 混合 / 单轴 X（横条离底）/ 单轴 Y（竖条离边，RTL 镜像）">
      {/* 双轴同值直接双传（无快捷）：竖条 me- 离边 + 横条 mb- 离底，角双值 */}
      <StoryRow>
        {offsetOptions.map((offset) => (
          <div key={offset} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">
              offsetX={offset} offsetY={offset}
            </span>
            <ScrollArea
              {...args}
              offsetX={offset}
              offsetY={offset}
              orientations="both"
              className="h-40 w-44 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-72 px-3 py-1 text-sm text-ink-dim">
                  滚动内容行 {i + 1}，横向延展触发双向滚动
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      {/* 混合双传：横竖各值（table 现场即 offsetX=xs + 竖条贴边） */}
      <StoryRow>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-ink-dim">offsetX=xs offsetY=md（混合）</span>
          <ScrollArea
            {...args}
            offsetX="xs"
            offsetY="md"
            orientations="both"
            className="h-40 w-44 rounded-md border border-edge">
            {Array.from({ length: 12 }).map((_, i) => (
              <p key={i} className="w-72 px-3 py-1 text-sm text-ink-dim">
                滚动内容行 {i + 1}，横向延展触发双向滚动
              </p>
            ))}
          </ScrollArea>
        </div>
      </StoryRow>
      {/* 单轴 offsetX：横条离底（mb-，顶满宽不缩短）——table 现场即此用法 */}
      <StoryRow>
        {(['xs', 'md'] as const).map((offsetX) => (
          <div key={offsetX} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">offsetX={offsetX}（横条离底）</span>
            <ScrollArea
              {...args}
              offsetX={offsetX}
              orientations="horizontal"
              className="h-20 w-64 rounded-md border border-edge">
              <p className="w-lg px-3 py-3 text-sm text-ink-dim">横向延展触发水平滚动的长内容</p>
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      {/* 单轴 offsetY：竖条离边（me-，RTL 镜像） */}
      <StoryRow>
        {offsetOptions.map((offsetY) => (
          <div key={offsetY} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">offsetY={offsetY}（竖条离边）</span>
            <ScrollArea
              {...args}
              offsetY={offsetY}
              className="h-40 w-44 rounded-md border border-edge"
              classNames={{ viewport: 'p-3 text-ink-dim text-sm' }}>
              {Array.from({ length: 20 }).map((_, i) => (
                <p key={i} className="py-1">
                  滚动内容行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Gutter = {
  name: '内容避让',
  render: (args) => (
    <StorySection description="gutter 内容避让 vs overlay 覆盖对照">
      <StoryRow>
        {[false, true].map((gutter) => (
          <div key={String(gutter)} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">{gutter ? 'gutter（内容避让）' : 'overlay（对照）'}</span>
            <ScrollArea
              {...args}
              gutter={gutter}
              orientations="both"
              className="h-40 w-44 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-72 border-b border-edge px-2 py-1.5 text-xs">
                  滚动内容行 {i + 1}，横向延展触发双向滚动
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Gap = {
  name: '条与内容间距',
  render: (args) => (
    <StorySection description="gapX/gapY 只在 gutter 下加宽内容带，条位置不动——缝 = gap（取 ≥ --scroll-grow 可让 hover 变宽不压内容）">
      <StoryRow>
        {gapYOptions.map((gapY) => (
          <div key={gapY} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">gapY={gapY}（竖条缝）</span>
            <ScrollArea
              {...args}
              gutter
              gapY={gapY}
              orientations="both"
              classNames={{ content: 'border-edge border-e' }}
              className="h-40 w-40 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-56 border-b border-edge px-2 py-1.5 text-xs">
                  行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
      <StoryRow>
        {gapXOptions.map((gapX) => (
          <div key={gapX} className="flex flex-col gap-2">
            <span className="text-xs text-ink-dim">gapX={gapX}（横条缝）</span>
            <ScrollArea
              {...args}
              gutter
              gapX={gapX}
              orientations="both"
              classNames={{ viewport: 'bg-surface' }}
              className="h-40 w-40 rounded-md border border-edge">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="w-56 border-b border-edge px-2 py-1.5 text-xs">
                  行 {i + 1}
                </p>
              ))}
            </ScrollArea>
          </div>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Shadow = {
  name: '边缘淡出',
  render: (args) => (
    <StorySection description="shadow 边缘淡出：垂直缺省 / 水平 + --shadow-size 32px 覆盖（单轴语义）">
      <StoryRow>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-ink-dim">shadow（垂直，缺省宽度）</span>
          <ScrollArea {...args} shadow className="h-40 w-64 rounded-md border border-edge">
            {Array.from({ length: 20 }).map((_, i) => (
              <p key={i} className="px-3 py-1 text-sm text-ink-dim">
                滚动内容行 {i + 1}
              </p>
            ))}
          </ScrollArea>
        </div>
        <div className="flex flex-col gap-2">
          {/* 淡出宽度经 style 直设 --shadow-size 覆盖（shadowSize prop 已删，见 scroll-area.md 决策） */}
          {/* 单轴演示：双轴同屏时 mask-image 单属性后写胜（y 覆盖 x），故 shadow 只承诺单轴语义 */}
          <span className="text-xs text-ink-dim">shadow（水平 + 宽度覆盖 32px）</span>
          <ScrollArea
            {...args}
            shadow
            orientations="horizontal"
            style={{ '--shadow-size': '32px' } as CSSProperties}
            className="h-20 w-64 rounded-md border border-edge">
            <p className="w-lg px-3 py-3 text-sm text-ink-dim">横向延展触发水平滚动的长内容，单轴演示水平淡出</p>
          </ScrollArea>
        </div>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story
