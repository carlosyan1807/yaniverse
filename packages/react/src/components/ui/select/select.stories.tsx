import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment, useRef, useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { selectRecipe } from '@yaniverse/design/recipes'

import type { CollectionItem, ListCollection } from '#/components/index.ts'
import { createListCollection, Field, Select } from '#/components/index.ts'
import { useVirtualCollection } from '#/hooks/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(selectRecipe.variants.size)
const roundedOptions = getKeys(selectRecipe.variants.rounded)
const variantOptions = getKeys(selectRecipe.variants.variant)

interface Item {
  label: string
  value: string
  disabled?: boolean
}

const collection = createListCollection<Item>({
  items: [
    { label: '苹果', value: 'apple' },
    { label: '香蕉', value: 'banana' },
    { label: '樱桃', value: 'cherry' },
  ],
})

const meta = {
  component: Select,
  parameters: { layout: 'centered' },
  args: {
    // storybook Meta 会把泛型组件的 collection 实例化为 ListCollection<unknown>，需显式放宽
    collection: collection as ListCollection<CollectionItem>,
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Select {...args}>
      <Select.Label>水果</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="请选择水果" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.ClearTrigger />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Content>
        {collection.items.map((item) => (
          <Select.Item key={item.value} item={item}>
            {item.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  ),
} satisfies Story

export const Interaction = {
  name: '交互校验',
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('combobox')
    await userEvent.click(trigger)
    const option = await canvas.findByText('香蕉')
    await userEvent.click(option)
    await expect(canvas.getByText('香蕉')).toBeInTheDocument()
  },
} satisfies Story

const emptyCollection = createListCollection<Item>({ items: [] })

export const Empty = {
  name: '空集空态',
  render: (args) => (
    <StorySection description="空 collection + empty 文案（Empty 抬升至 Content，见档案）">
      <Select {...args} collection={emptyCollection}>
        <Select.Label>水果</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="请选择水果" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Content empty="暂无可选项">
          {emptyCollection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </StorySection>
  ),
} satisfies Story

const bigItems = Array.from({ length: 1000 }, (_, i) => ({ label: `选项 ${i + 1}`, value: `v${i}` }))
const bigCollection = createListCollection({ items: bigItems })

export const Virtualized = {
  name: '虚拟滚动',
  render: (args) => {
    const parentRef = useRef<HTMLDivElement>(null)
    const { scrollToIndexFn, virtualizer } = useVirtualCollection({
      count: bigItems.length,
      getScrollElement: () => parentRef.current,
      estimateSize: () => 36,
      overscan: 8,
    })
    return (
      <StorySection description="千级选项虚拟滚动（measureElement + 绝对定位，见档案）">
        <Select
          {...args}
          collection={bigCollection}
          positioning={{ sameWidth: true }}
          scrollToIndexFn={scrollToIndexFn}>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="请选择" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Select.Content className="max-h-none overflow-visible">
            <div ref={parentRef} style={{ height: 240, overflow: 'auto' }}>
              <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
                {virtualizer.getVirtualItems().map((vi) => {
                  const item = bigItems[vi.index]
                  if (!item) return null
                  return (
                    <Select.Item
                      key={vi.key}
                      item={item}
                      asChild
                      ref={virtualizer.measureElement}
                      data-index={vi.index}
                      style={{
                        height: vi.size,
                        left: 0,
                        position: 'absolute',
                        top: 0,
                        transform: `translateY(${vi.start}px)`,
                        width: '100%',
                      }}>
                      {item.label}
                    </Select.Item>
                  )
                })}
              </div>
            </div>
          </Select.Content>
        </Select>
      </StorySection>
    )
  },
} satisfies Story

const citrusItems = [
  { label: '橙子', value: 'orange' },
  { label: '柠檬', value: 'lemon' },
]
const berryItems = [
  { label: '草莓', value: 'strawberry' },
  { label: '蓝莓', value: 'blueberry' },
]

export const OptionGroup = {
  name: '选项分组',
  render: (args) => (
    <StorySection description="ItemGroup + ItemGroupLabel 分组陈列">
      <Select {...args}>
        <Select.Label>水果</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="请选择水果" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Content>
          <Select.ItemGroup>
            <Select.ItemGroupLabel>柑橘</Select.ItemGroupLabel>
            {citrusItems.map((item) => (
              <Select.Item key={item.value} item={item}>
                {item.label}
              </Select.Item>
            ))}
          </Select.ItemGroup>
          <Select.ItemGroup>
            <Select.ItemGroupLabel>浆果</Select.ItemGroupLabel>
            {berryItems.map((item) => (
              <Select.Item key={item.value} item={item}>
                {item.label}
              </Select.Item>
            ))}
          </Select.ItemGroup>
        </Select.Content>
      </Select>
    </StorySection>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState<string[]>(['banana'])
    return (
      <StorySection description="value + onValueChange 外部持有选中态">
        <Select {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <Select.Label>水果</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="请选择水果" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.ClearTrigger />
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Select.Content>
            {collection.items.map((item) => (
              <Select.Item key={item.value} item={item}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
        <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

/** 禁用项数据（ark 范式：`disabled` 写进选项数据）。 */
const disabledItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape', disabled: true },
]
const disabledCollection = createListCollection({ items: disabledItems })

export const States = {
  name: '禁用与无效',
  render: (args) => (
    <StorySection description="整框禁用 / 单项禁用（葡萄，disabled 写进选项数据）">
      {variantOptions.map((variant) => (
        <Fragment key={variant}>
          <Select {...args} variant={variant} disabled>
            <Select.Label>variant={variant} disabled=true</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择水果" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              {collection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
          <Select {...args} variant={variant} collection={disabledCollection}>
            <Select.Label>variant={variant} 单项禁用（葡萄）</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择水果" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              {disabledCollection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
          <Select {...args} variant={variant} invalid>
            <Select.Label>variant={variant} invalid=true</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择水果" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              {collection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </Fragment>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Invalid = {
  name: '校验态',
  render: (args) => (
    <StorySection description="Field 包裹表达 invalid + 错误文案">
      <Field.Root invalid>
        <Field.Label>水果</Field.Label>
        <Select {...args}>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="请选择水果" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Select.Content>
            {collection.items.map((item) => (
              <Select.Item key={item.value} item={item}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
        <Field.ErrorText>请选择一项水果</Field.ErrorText>
      </Field.Root>
    </StorySection>
  ),
} satisfies Story

export const Variant = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 两档 outline/subtle">
      <StoryRow>
        {variantOptions.map((variant) => (
          <Select key={variant} {...args} variant={variant}>
            <Select.Label>variant={variant}</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              {collection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Multiple = {
  name: '多选',
  render: (args) => (
    <StorySection description="multiple 允许多个值" className="w-64">
      <Select {...args} multiple defaultValue={['apple', 'banana']}>
        <Select.Label>水果（可多选）</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="请选择水果" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.ClearTrigger />
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Content>
          {collection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </StorySection>
  ),
} satisfies Story

const descriptedItems = [
  { label: '苹果', value: 'apple', description: '脆甜多汁' },
  { label: '香蕉', value: 'banana', description: '软糯香甜' },
  { label: '樱桃', value: 'cherry', description: '酸甜开胃' },
]

export const ItemDescription = {
  name: '条目描述',
  render: (args) => (
    <StorySection description="description 落 ItemContent 描述区">
      <Select {...args}>
        <Select.Label>水果</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="请选择水果" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Content>
          {descriptedItems.map((item) => (
            <Select.Item key={item.value} item={item} description={item.description}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </StorySection>
  ),
} satisfies Story

export const Size = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 三档 sm/md/lg：标签字号 + 触发框高联动；选项行密度需打开面板目检">
      <StoryRow>
        {sizeOptions.map((size) => (
          <Select key={size} {...args} size={size}>
            <Select.Label>size={size}</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              <Select.ItemGroup>
                <Select.ItemGroupLabel>水果</Select.ItemGroupLabel>
                {collection.items.map((item) => (
                  <Select.Item key={item.value} item={item}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.ItemGroup>
            </Select.Content>
          </Select>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 七档 none/xs/sm/md/lg/xl/full：只跟触发框，下拉面板与选项行固定 md">
      <StoryRow>
        {roundedOptions.map((rounded) => (
          <Select key={rounded} {...args} rounded={rounded}>
            <Select.Label>水果（{rounded}）</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="请选择" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>
            <Select.Content>
              {collection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story
