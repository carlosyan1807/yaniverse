import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { tabsRecipe } from '@yaniverse/design/recipes'

import { IconChevronLeft, IconChevronRight, ScrollArea, Tabs, useScrollAreaContext } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(tabsRecipe.variants.variant)
const fitOptions = getKeys(tabsRecipe.variants.fit)
const sizeOptions = getKeys(tabsRecipe.variants.size)
const roundedOptions = getKeys(tabsRecipe.variants.rounded)
const indicatorFitOptions = getKeys(tabsRecipe.variants.indicatorFit)

const meta = {
  component: Tabs,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

const items = [
  { value: 'tab1', label: '标签一', content: '第一屏内容' },
  { value: 'tab2', label: '标签二', content: '第二屏内容' },
  { value: 'tab3', label: '标签三', content: '第三屏内容' },
]

const scrollItems = Array.from({ length: 10 }, (_, i) => ({
  value: `tab${i + 1}`,
  label: `标签 ${i + 1}`,
  content: `第 ${i + 1} 屏内容`,
}))

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Tabs {...args} defaultValue="tab1" className="w-80">
      <Tabs.List>
        {items.map((item) => (
          <Tabs.Trigger key={item.value} value={item.value}>
            {item.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {items.map((item) => (
        <Tabs.Content key={item.value} value={item.value} className="p-3">
          {item.content}
        </Tabs.Content>
      ))}
    </Tabs>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState('tab1')
    return (
      <StorySection description="value + onValueChange 外部持有选中态">
        <Tabs {...args} value={value} onValueChange={(details) => setValue(details.value)} className="w-80">
          <Tabs.List>
            {items.map((item) => (
              <Tabs.Trigger key={item.value} value={item.value}>
                {item.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {items.map((item) => (
            <Tabs.Content key={item.value} value={item.value} className="p-3">
              {item.content}
            </Tabs.Content>
          ))}
        </Tabs>
        <output className="text-sm text-ink-dim">当前值：{value}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="segment / line 双形态 × 横竖两轴（line 形态 fit 恒为 content）">
      {variantOptions.map((variant) => (
        <StoryRow key={variant}>
          {(['horizontal', 'vertical'] as const).map((orientation) => (
            <Tabs
              key={orientation}
              {...args}
              variant={variant}
              fit={variant === 'line' ? 'content' : undefined}
              orientation={orientation}
              defaultValue="tab1"
              className={orientation === 'vertical' ? 'h-56' : 'w-80'}>
              <Tabs.List>
                {items.map((item) => (
                  <Tabs.Trigger key={item.value} value={item.value}>
                    {item.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {items.map((item) => (
                <Tabs.Content key={item.value} value={item.value} className="p-3">
                  {item.content}
                </Tabs.Content>
              ))}
            </Tabs>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Fit = {
  name: '均摊对照',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="fill 均摊槽宽 / content 贴内容宽 × 横竖两轴">
      {fitOptions.map((fit) => (
        <StoryRow key={fit}>
          {(['horizontal', 'vertical'] as const).map((orientation) => (
            <Tabs
              key={orientation}
              {...args}
              fit={fit}
              orientation={orientation}
              defaultValue="tab1"
              className={orientation === 'vertical' ? 'h-60' : 'w-80'}>
              <Tabs.List>
                {items.map((item) => (
                  <Tabs.Trigger key={item.value} value={item.value}>
                    {item.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {items.map((item) => (
                <Tabs.Content key={item.value} value={item.value} className="p-3">
                  {item.content}
                </Tabs.Content>
              ))}
            </Tabs>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const IndicatorFit = {
  name: '指示器贴合度',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="inset = 与凹槽 p-1 差一圈（缺省）/ flush = 滑块即 trigger rect（凹槽 p-0；line 形态不消费）">
      {indicatorFitOptions.map((indicatorFit) => (
        <StoryRow key={indicatorFit}>
          {(['horizontal', 'vertical'] as const).map((orientation) => (
            <Tabs
              key={orientation}
              {...args}
              indicatorFit={indicatorFit}
              orientation={orientation}
              defaultValue="tab1"
              className={orientation === 'vertical' ? 'h-40' : 'w-80'}>
              <Tabs.List>
                {items.map((item) => (
                  <Tabs.Trigger key={item.value} value={item.value}>
                    {item.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {items.map((item) => (
                <Tabs.Content key={item.value} value={item.value} className="p-3">
                  {item.content}
                </Tabs.Content>
              ))}
            </Tabs>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="sm / md / lg 三档 × 横竖两轴（高度节奏 32 / 36 / 40）">
      {sizeOptions.map((size) => (
        <StoryRow key={size}>
          {(['horizontal', 'vertical'] as const).map((orientation) => (
            <Tabs
              key={orientation}
              {...args}
              size={size}
              orientation={orientation}
              defaultValue="tab1"
              className={orientation === 'vertical' ? 'h-40' : 'w-80'}>
              <Tabs.List>
                {items.map((item) => (
                  <Tabs.Trigger key={item.value} value={item.value}>
                    {item.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {items.map((item) => (
                <Tabs.Content key={item.value} value={item.value} className="p-3">
                  {item.content}
                </Tabs.Content>
              ))}
            </Tabs>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="none / sm / md / lg / full 五档（line 形态恒直角，经 compound 收敛）">
      {roundedOptions.map((rounded) => (
        <StoryRow key={rounded}>
          {(['horizontal', 'vertical'] as const).map((orientation) => (
            <Tabs
              key={orientation}
              {...args}
              rounded={rounded}
              orientation={orientation}
              defaultValue="tab1"
              className={orientation === 'vertical' ? 'h-40' : 'w-80'}>
              <Tabs.List>
                {items.map((item) => (
                  <Tabs.Trigger key={item.value} value={item.value}>
                    {item.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {items.map((item) => (
                <Tabs.Content key={item.value} value={item.value} className="p-3">
                  {item.content}
                </Tabs.Content>
              ))}
            </Tabs>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  parameters: { layout: 'padded' },
  render: (args) => {
    const disabledItems = items.map((item, i) => ({ ...item, disabled: i === 1 }))
    return (
      <StorySection description="中间项禁用夹选中 × 全变体">
        {variantOptions.map((variant) => (
          <Tabs
            key={variant}
            {...args}
            variant={variant}
            fit={variant === 'line' ? 'content' : undefined}
            defaultValue="tab1"
            className="w-80">
            <Tabs.List>
              {disabledItems.map((item) => (
                <Tabs.Trigger key={item.value} value={item.value} disabled={item.disabled}>
                  {item.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {disabledItems.map((item) => (
              <Tabs.Content key={item.value} value={item.value} className="p-3">
                {item.content}
              </Tabs.Content>
            ))}
          </Tabs>
        ))}
      </StorySection>
    )
  },
} satisfies Story

type ScrollNavDirection = 'prev' | 'next'

interface ScrollNavButtonProps {
  direction: ScrollNavDirection
  onScroll: (direction: ScrollNavDirection) => void
}

/**
 * 滚动翻页按钮（story 专用）：at 边判定取自 `useScrollAreaContext()`，边界处是**真
 * `disabled`**——CSS 的 `data-at-*` 只能做显隐，赋不了 `disabled` / `aria-disabled`。
 */
function ScrollNavButton({ direction, onScroll }: ScrollNavButtonProps) {
  const api = useScrollAreaContext()
  const Icon = direction === 'prev' ? IconChevronLeft : IconChevronRight

  return (
    <button
      type="button"
      aria-label={direction === 'prev' ? '向前滚动' : '向后滚动'}
      disabled={direction === 'prev' ? api.isAtLeft : api.isAtRight}
      onClick={() => onScroll(direction)}
      className={`absolute top-1/2 z-1 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-ink-dim transition-opacity hover:bg-ui-hover hover:text-ink disabled:pointer-events-none disabled:opacity-0 ${direction === 'prev' ? 'inset-s-0' : 'inset-e-0'}`}>
      <Icon />
    </button>
  )
}

interface ScrollableTabsListProps {
  orientation: 'horizontal' | 'vertical'
  selectedValue: string
  children: ReactNode
}

/**
 * story 专用的 ScrollArea **原子件**装配：Root + Viewport + Content + Scrollbar。
 * 刻意不用 `ScrollArea` 组装件（它走 `RootProvider` 自建 service，形态待 0062 定形），
 * 也不建 `ListContainer`（滚动导航归属 scroll-area，tabs 只是第一个消费者）。
 */
function ScrollableTabsList({ orientation, selectedValue, children }: ScrollableTabsListProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const horizontal = orientation === 'horizontal'

  const scrollStep = (direction: ScrollNavDirection) => {
    const viewport = viewportRef.current
    if (!viewport) return
    // RTL 下 Chromium 的 scrollLeft 是负向坐标，翻页方向要跟着翻
    const rtl = getComputedStyle(viewport).direction === 'rtl'
    const step = (horizontal ? viewport.clientWidth : viewport.clientHeight) * 0.8
    const delta = (direction === 'next' ? 1 : -1) * step * (horizontal && rtl ? -1 : 1)
    viewport.scrollBy(horizontal ? { left: delta, behavior: 'smooth' } : { top: delta, behavior: 'smooth' })
  }

  // 选中项滚入：zag 的 trigger 自带 `data-value`，不必自己记账
  useEffect(() => {
    viewportRef.current
      ?.querySelector(`[data-value="${selectedValue}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [selectedValue])

  return (
    <ScrollArea.Root shadow autoHide thickness="sm" className={horizontal ? '' : 'h-full'}>
      <ScrollArea.Viewport ref={viewportRef}>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {horizontal ? (
        <>
          <ScrollNavButton direction="prev" onScroll={scrollStep} />
          <ScrollNavButton direction="next" onScroll={scrollStep} />
        </>
      ) : null}
      <ScrollArea.Scrollbar orientation={orientation} />
    </ScrollArea.Root>
  )
}

function ScrollExample(props: ComponentProps<typeof Tabs>) {
  const [value, setValue] = useState('tab1')

  return (
    <Tabs {...props} value={value} onValueChange={(details) => setValue(details.value)}>
      <ScrollableTabsList orientation={props.orientation ?? 'horizontal'} selectedValue={value}>
        <Tabs.List>
          {scrollItems.map((item) => (
            <Tabs.Trigger key={item.value} value={item.value}>
              {item.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </ScrollableTabsList>
      {scrollItems.map((item) => (
        <Tabs.Content key={item.value} value={item.value} className="p-3">
          {item.content}
        </Tabs.Content>
      ))}
    </Tabs>
  )
}

export const Scroll = {
  name: '溢出滚动（ScrollArea 原子件装配）',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="tabs 不内置滚动件：ScrollArea 包一层即得溢出滚动 + 边缘淡出（at 边由 machine 驱动）。翻页按钮读 `useScrollAreaContext()` 拿真 disabled，边界处不可聚焦；选中项滚入直接复用 zag 的 `data-selected`。这里只用原子件——`ScrollArea` 组装件的形态待 0062 定形。">
      <ScrollExample {...args} className="w-96" />
      <ScrollExample {...args} orientation="vertical" className="h-56" />
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const back = canvas.getByRole('button', { name: '向前滚动' })

    // 缺省落在首个标签 → 已在起点，向前按钮真 disabled
    await expect(back).toBeDisabled()

    await userEvent.click(canvas.getByRole('button', { name: '向后滚动' }))
    await waitFor(() => expect(back).toBeEnabled())

    // 选中项滚入：点末尾标签，滚动容器把它带进视口（两个示例同名，取横向那个）
    const last = canvas.getAllByRole('tab', { name: '标签 10' })[0]
    if (!last) throw new Error('未找到末尾标签')
    await userEvent.click(last)
    await waitFor(() => expect(last).toHaveAttribute('data-selected'))
  },
} satisfies Story
