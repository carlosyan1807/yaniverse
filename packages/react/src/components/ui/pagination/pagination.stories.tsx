import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import { paginationRecipe } from '@yaniverse/design/recipes'

import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from '#/components/icons/index.ts'
import { Pagination, PaginationContext } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(paginationRecipe.variants.variant)
const sizeOptions = getKeys(paginationRecipe.variants.size)
const roundedOptions = getKeys(paginationRecipe.variants.rounded)

const meta = {
  component: Pagination,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

function PageItems() {
  return (
    <PaginationContext>
      {(api) =>
        api.pages.map((page, index) =>
          page.type === 'page' ? (
            <Pagination.Item key={page.value} {...page}>
              {page.value}
            </Pagination.Item>
          ) : (
            <Pagination.Ellipsis key={`ellipsis-${index}`} index={index}>
              …
            </Pagination.Ellipsis>
          ),
        )
      }
    </PaginationContext>
  )
}

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Pagination count={100} pageSize={10} defaultPage={1} {...args}>
      <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
      <PageItems />
      <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
    </Pagination>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 首页时上一页原生 disabled（机器态直通裸壳）；点下一页翻页不断
    const prev = canvas.getByText('上一页')
    await expect(prev).toBeDisabled()
    const next = canvas.getByText('下一页')
    await userEvent.click(next)
    await expect(prev).not.toBeDisabled()
    // 涟漪层随裸壳渲染（press-effect 自接线）
    await expect(next.closest('button')?.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
} satisfies Story

/**
 * 图标触发器：纯图标内容（无障碍名走机器 translations 通道，无需消费方 aria-label），
 * 首页/末页双 chevron 同场。内容形态消费方自决（文案/图标/混合），裸壳零预设。
 */
export const IconTriggers = {
  name: '图标触发器',
  render: (args) => (
    <Pagination count={100} pageSize={10} defaultPage={1} {...args}>
      <Pagination.FirstTrigger aria-label="首页">
        <IconChevronsLeft />
      </Pagination.FirstTrigger>
      <Pagination.PrevTrigger aria-label="上一页">
        <IconChevronLeft />
      </Pagination.PrevTrigger>
      <PageItems />
      <Pagination.NextTrigger aria-label="下一页">
        <IconChevronRight />
      </Pagination.NextTrigger>
      <Pagination.LastTrigger aria-label="末页">
        <IconChevronsRight />
      </Pagination.LastTrigger>
    </Pagination>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 首页态：首/上双键禁用（机器态），末/下可用；点末页直达尾页
    await expect(canvas.getByRole('button', { name: '首页' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: '末页' }))
    await expect(canvas.getByRole('button', { name: '末页' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: '首页' })).not.toBeDisabled()
  },
} satisfies Story

export const Variants = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 全档（右对齐纵排）" className="items-end gap-2">
      {variantOptions.map((variant) => (
        <Pagination count={200} pageSize={5} defaultPage={10} {...args} variant={variant}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 全档（右对齐纵排）" className="items-end gap-2">
      {roundedOptions.map((rounded) => (
        <Pagination count={200} pageSize={5} defaultPage={10} {...args} rounded={rounded}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Size = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 全档（右对齐纵排）" className="items-end gap-2">
      {sizeOptions.map((size) => (
        <Pagination count={200} pageSize={5} defaultPage={10} {...args} size={size}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Ellipsis = {
  name: '省略号',
  render: (args) => (
    <StorySection description="多页 ellipsis 占位（后续可点菜单化，当前纯展示）">
      <Pagination count={200} pageSize={5} defaultPage={10} {...args}>
        <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
        <PageItems />
        <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
      </Pagination>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dots = canvas.getAllByText('…')
    await expect(dots.length).toBeGreaterThan(0)
  },
} satisfies Story

export const Controlled = {
  name: '受控页码',
  render: () => {
    const [page, setPage] = useState(3)

    return (
      <StorySection description="page + onPageChange 外部同步显示">
        <p>第 {page} 页</p>
        <Pagination count={100} pageSize={10} page={page} onPageChange={(details) => setPage(details.page)}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      </StorySection>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('第 3 页')).toBeInTheDocument()
    await userEvent.click(canvas.getByText('下一页'))
    await expect(canvas.getByText('第 4 页')).toBeInTheDocument()
  },
} satisfies Story

export const PageSize = {
  name: '每页条数',
  render: () => (
    <StorySection description="setPageSize 动态切换（Ark 官方示例同式，原生 select）">
      <Pagination count={100} defaultPageSize={10}>
        <PaginationContext>
          {(api) => (
            <>
              <label>
                每页
                <select value={api.pageSize} onChange={(e) => api.setPageSize(Number(e.target.value))}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                条
              </label>
              <div className="flex items-center gap-1">
                <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
                <PageItems />
                <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
              </div>
              <p>共 {api.totalPages} 页</p>
            </>
          )}
        </PaginationContext>
      </Pagination>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('共 10 页')).toBeInTheDocument()
    const select = canvas.getByRole('combobox') as HTMLSelectElement
    await userEvent.selectOptions(select, '20')
    await expect(canvas.getByText('共 5 页')).toBeInTheDocument()
  },
} satisfies Story

/**
 * 应用层自定义选中态：库只给缺省（intent 实底），exotic 经 `className` 直写
 * `data-selected:`（与缺省无属性 tie，干净叠加；调用方自理位——应用层想要
 * 什么选中态不可知，不在库内枚举）。此处加粗加描边，底色仍走缺省。
 */
export const CustomSelected = {
  name: '自定义选中态',
  render: (args) => (
    <Pagination count={100} pageSize={10} defaultPage={1} {...args}>
      <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
      <PaginationContext>
        {(api) =>
          api.pages.map((page, index) =>
            page.type === 'page' ? (
              <Pagination.Item key={page.value} {...page} className="data-selected:font-bold data-selected:outline-2">
                {page.value}
              </Pagination.Item>
            ) : (
              <Pagination.Ellipsis key={`ellipsis-${index}`} index={index}>
                …
              </Pagination.Ellipsis>
            ),
          )
        }
      </PaginationContext>
      <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
    </Pagination>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 逃生口落地：自定义类随 host 拼接到合并元素（断言类名字符串在位即可，视觉目检）
    const first = canvas.getByText('1')
    await expect(first.closest('button')?.className).toContain('data-selected:font-bold')
  },
} satisfies Story
