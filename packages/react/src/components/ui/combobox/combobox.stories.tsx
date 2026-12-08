import type { Meta, StoryObj } from '@storybook/react-vite'
import { useMemo, useState } from 'react'

import { comboboxRecipe } from '@yaniverse/design/recipes'

import type { ComboboxProps } from '#/components/index.ts'
import { Chip, Combobox, createListCollection, useListCollection } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const sizeOptions = getKeys(comboboxRecipe.variants.size)
const roundedOptions = getKeys(comboboxRecipe.variants.rounded)
const variantOptions = getKeys(comboboxRecipe.variants.variant)

const meta = {
  component: Combobox,
  parameters: { layout: 'centered' },
  // 各故事 render 不消费 args（collection 自建），此处给空集占位以满足 Story 类型
  args: { collection: createListCollection<Item>({ items: [] }) },
} satisfies Meta<typeof Combobox<Item>>

interface Item {
  label: string
  value: string
  disabled?: boolean
}

/** 禁用项数据（ark 范式：`disabled` 写进选项数据）。 */
const disabledItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape', disabled: true },
] as const satisfies Item[]

const fruitItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape' },
] as const satisfies Item[]

const labelOf = (items: Item[], v: string) => items.find((item) => item.value === v)?.label ?? v

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => {
    // `useListCollection` 是 React hook，必须在组件内调用（模块顶层无渲染上下文会崩）
    const { collection } = useListCollection({ initialItems: fruitItems })
    return (
      <Combobox {...args} collection={collection}>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {collection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
    )
  },
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const { collection } = useListCollection({ initialItems: fruitItems })
    const [value, setValue] = useState<string[]>(['banana'])
    return (
      <StorySection description="value + onValueChange 外部持有选中态">
        <Combobox {...args} collection={collection} value={value} onValueChange={(details) => setValue(details.value)}>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索水果" />
            <Combobox.IndicatorGroup>
              <Combobox.ClearTrigger />
              <Combobox.Trigger />
            </Combobox.IndicatorGroup>
          </Combobox.Control>
          <Combobox.Content>
            {collection.items.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                {item.label}
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox>
        <output className="text-sm text-ink-dim">
          当前值：{value.map((v) => labelOf(collection.items, v)).join('、') || '无'}
        </output>
      </StorySection>
    )
  },
} satisfies Story

export const States = {
  name: '禁用与无效',
  render: (args) => {
    return (
      <StorySection description="整框禁用 / 单项禁用（葡萄，disabled 写进选项数据）">
        {variantOptions.map((variant) => (
          <StatesDemo {...args} variant={variant} />
        ))}
      </StorySection>
    )
  },
} satisfies Story

function StatesDemo(props: Omit<ComboboxProps, 'collection'>) {
  const { collection } = useListCollection({ initialItems: fruitItems })
  const { collection: disabledCollection } = useListCollection({ initialItems: disabledItems })
  return (
    <>
      <Combobox {...props} collection={collection} disabled>
        <Combobox.Label>variant={props.variant} disabled=true</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {collection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
      <Combobox {...props} collection={disabledCollection}>
        <Combobox.Label>variant={props.variant} 单项禁用（葡萄）</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {disabledCollection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
      <Combobox {...props} collection={disabledCollection} invalid>
        <Combobox.Label>variant={props.variant} invalid=true</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {collection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
    </>
  )
}
export const Multiple = {
  name: '多选',
  render: () => {
    const [searchValue, setSearchValue] = useState('')
    const [value, setValue] = useState<string[]>(['apple', 'banana'])
    const filteredItems = useMemo(() => fruitItems.filter((item) => item.label.includes(searchValue)), [searchValue])
    const collection = useMemo(() => createListCollection({ items: filteredItems }), [filteredItems])
    return (
      <StorySection description="多选徽章式：选中项渲染为徽章行（input 只负责搜索，复杂内容不进输入框）">
        {value.length > 0 ? (
          <div className="mb-2 flex flex-wrap gap-1">
            {value.map((v) => (
              <Chip key={v}>
                <Chip.Label>{labelOf(fruitItems, v)}</Chip.Label>
              </Chip>
            ))}
          </div>
        ) : null}
        <Combobox
          multiple
          value={value}
          collection={collection}
          onValueChange={(details) => setValue(details.value)}
          onInputValueChange={(details) => setSearchValue(details.inputValue)}>
          <Combobox.Label>multiple=true</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索水果" />
            <Combobox.IndicatorGroup>
              <Combobox.Trigger />
            </Combobox.IndicatorGroup>
          </Combobox.Control>
          <Combobox.Content>
            {filteredItems.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                {item.label}
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox>
      </StorySection>
    )
  },
} satisfies Story

const citrusItems: Item[] = [
  { label: '橙子', value: 'orange' },
  { label: '柠檬', value: 'lemon' },
]
const berryItems: Item[] = [
  { label: '草莓', value: 'strawberry' },
  { label: '蓝莓', value: 'blueberry' },
]

export const OptionGroup = {
  name: '选项分组',
  render: (args) => {
    const { collection } = useListCollection({ initialItems: [...citrusItems, ...berryItems] })
    return (
      <StorySection description="ItemGroup + ItemGroupLabel 分组陈列">
        <Combobox {...args} collection={collection}>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索水果" />
            <Combobox.IndicatorGroup>
              <Combobox.ClearTrigger />
              <Combobox.Trigger />
            </Combobox.IndicatorGroup>
          </Combobox.Control>
          <Combobox.Content>
            <Combobox.ItemGroup>
              <Combobox.ItemGroupLabel>柑橘</Combobox.ItemGroupLabel>
              {citrusItems.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  {item.label}
                </Combobox.Item>
              ))}
            </Combobox.ItemGroup>
            <Combobox.ItemGroup>
              <Combobox.ItemGroupLabel>浆果</Combobox.ItemGroupLabel>
              {berryItems.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  {item.label}
                </Combobox.Item>
              ))}
            </Combobox.ItemGroup>
          </Combobox.Content>
        </Combobox>
      </StorySection>
    )
  },
} satisfies Story

export const Size = {
  name: '尺寸',
  render: () => {
    const { collection } = useListCollection({ initialItems: fruitItems })
    return (
      <StorySection description="size 三档 sm/md/lg">
        {sizeOptions.map((size) => (
          <Combobox key={size} collection={collection} size={size}>
            <Combobox.Label>size={size}</Combobox.Label>
            <Combobox.Control>
              <Combobox.Input placeholder="搜索" />
              <Combobox.IndicatorGroup>
                <Combobox.Trigger />
              </Combobox.IndicatorGroup>
            </Combobox.Control>
            <Combobox.Content>
              <Combobox.ItemGroup>
                <Combobox.ItemGroupLabel>水果</Combobox.ItemGroupLabel>
                {collection.items.map((item) => (
                  <Combobox.Item key={item.value} item={item}>
                    {item.label}
                  </Combobox.Item>
                ))}
              </Combobox.ItemGroup>
            </Combobox.Content>
          </Combobox>
        ))}
      </StorySection>
    )
  },
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: () => {
    const { collection } = useListCollection({ initialItems: fruitItems })
    return (
      <StorySection description="rounded 七档 none/xs/sm/md/lg/xl/full：只跟输入框，下拉面板与选项行固定 md">
        {roundedOptions.map((rounded) => (
          <Combobox key={rounded} collection={collection} rounded={rounded}>
            <Combobox.Label>rounded={rounded}</Combobox.Label>
            <Combobox.Control>
              <Combobox.Input placeholder="搜索" />
              <Combobox.IndicatorGroup>
                <Combobox.Trigger />
              </Combobox.IndicatorGroup>
            </Combobox.Control>
            <Combobox.Content>
              {collection.items.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  {item.label}
                </Combobox.Item>
              ))}
            </Combobox.Content>
          </Combobox>
        ))}
      </StorySection>
    )
  },
} satisfies Story

export const Variant = {
  name: '变体',
  render: () => {
    const { collection } = useListCollection({ initialItems: fruitItems })
    return (
      <StorySection description="variant 两档 outline/subtle">
        {variantOptions.map((variant) => (
          <Combobox key={variant} collection={collection} variant={variant}>
            <Combobox.Label>variant={variant}</Combobox.Label>
            <Combobox.Control>
              <Combobox.Input placeholder="搜索" />
              <Combobox.IndicatorGroup>
                <Combobox.Trigger />
              </Combobox.IndicatorGroup>
            </Combobox.Control>
            <Combobox.Content>
              {collection.items.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  {item.label}
                </Combobox.Item>
              ))}
            </Combobox.Content>
          </Combobox>
        ))}
      </StorySection>
    )
  },
} satisfies Story
