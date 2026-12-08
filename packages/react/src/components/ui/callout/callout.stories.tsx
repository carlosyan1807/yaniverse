import type { Meta, StoryObj } from '@storybook/react-vite'

import { calloutRecipe } from '@yaniverse/design/recipes'

import { Button, Callout } from '#/components/index.ts'
import { StoryGrid, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(calloutRecipe.variants.variant)
const intentOptions = getKeys(calloutRecipe.variants.intent)
const accentOptions = getKeys(calloutRecipe.variants.accent)

const meta = {
  component: Callout,
  args: { title: '这是 Callout 标题', description: '这是 Callout 的具体描述。' },
} satisfies Meta<typeof Callout>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  args: { intent: 'info' },
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent 外层 × variant 内层，描述取 variant/intent">
      <StoryGrid columns={variantOptions.length}>
        {intentOptions.map((intent) =>
          variantOptions.map((variant) => (
            <Callout
              key={`${variant}-${intent}`}
              {...args}
              description={`${variant}/${intent}`}
              intent={intent}
              variant={variant}
            />
          )),
        )}
      </StoryGrid>
    </StorySection>
  ),
} satisfies Story

export const Indicator = {
  name: '标记位',
  render: (args) => (
    <StorySection description="自定义内容（emoji）与 indicator={false} 无标记对照">
      <Callout {...args} indicator="🤣" title="自定义内容" />
      <Callout {...args} indicator={false} title="无标记" />
    </StorySection>
  ),
} satisfies Story
export const Actions = {
  name: '操作',
  args: {
    intent: 'danger',
    actions: (
      <Button intent="danger" size="sm">
        重试
      </Button>
    ),
  },
} satisfies Story

export const CustomContent = {
  name: '自定义内容',
  args: {
    actions: (
      <Button size="sm" intent="info">
        详情
      </Button>
    ),
    children: (
      <table className="my-2 w-full border-collapse border border-seam text-sm">
        <thead>
          <tr className="border-b border-seam bg-info-ui text-left text-xs font-medium tracking-wider text-ink uppercase">
            <th className="px-3 py-2">姓名</th>
            <th className="px-3 py-2">部门</th>
            <th className="px-3 py-2">角色</th>
            <th className="px-3 py-2 text-right">入职日期</th>
            <th className="px-3 py-2 text-right">状态</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-seam">
          <tr>
            <td className="px-3 py-2 font-medium text-ink">张三</td>
            <td className="px-3 py-2">工程部</td>
            <td className="px-3 py-2">前端开发</td>
            <td className="px-3 py-2 text-right tabular-nums">2024-03-15</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-success px-2 py-0.5 text-xs font-medium text-on-success">
                在职
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">李四</td>
            <td className="px-3 py-2 text-ink-dim">产品设计部</td>
            <td className="px-3 py-2 text-ink-dim">高级设计师</td>
            <td className="px-3 py-2 text-right text-ink-dim tabular-nums">2023-11-02</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-success px-2 py-0.5 text-xs font-medium text-on-success">
                在职
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">王五</td>
            <td className="px-3 py-2 text-ink-dim">数据平台部</td>
            <td className="px-3 py-2 text-ink-dim">数据分析师</td>
            <td className="px-3 py-2 text-right tabular-nums">2025-01-08</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-warning px-2 py-0.5 text-xs font-medium text-on-warning">
                试用期
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">赵六</td>
            <td className="px-3 py-2 text-ink-dim">工程部</td>
            <td className="px-3 py-2 text-ink-dim">后端开发</td>
            <td className="px-3 py-2 text-right tabular-nums">2022-07-20</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-neutral px-2 py-0.5 text-xs font-medium text-on-neutral">
                已离职
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    ),
  },
} satisfies Story
export const Accents = {
  name: '装饰条方位',
  render: (args) => (
    <StorySection description="accent 全档（info 意图下看边位）">
      {accentOptions.map((accent) => (
        <Callout key={accent} intent="info" {...args} accent={accent} />
      ))}
    </StorySection>
  ),
} satisfies Story
