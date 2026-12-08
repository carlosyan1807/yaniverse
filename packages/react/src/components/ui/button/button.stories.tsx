import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { buttonRecipe } from '@yaniverse/design/recipes'

import { IconSettings } from '#/components/icons/index.ts'
import { Button, IconButton } from '#/components/index.ts'
import { ConfigProvider } from '#/providers/config/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(buttonRecipe.variants.variant)
const intentOptions = getKeys(buttonRecipe.variants.intent)
const sizeOptions = getKeys(buttonRecipe.variants.size)
const roundedOptions = getKeys(buttonRecipe.variants.rounded)

const meta = {
  component: Button,
  args: { children: '按钮' },
  render: (args) => <Button {...args}>{args.children}</Button>,
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  args: { intent: 'primary' },
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  args: { ripple: false },
  render: (args) => (
    <StorySection description="variant × intent 全矩阵">
      <div className="grid grid-cols-6 gap-4">
        {variantOptions.map((variant) =>
          intentOptions.map((intent) => (
            <Button key={`${variant}-${intent}`} {...args} variant={variant} intent={intent}>
              {variant}/{intent}
            </Button>
          )),
        )}
      </div>
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  args: { ripple: false },
  render: (args) => (
    <StorySection description="rounded 全档">
      <div className="grid grid-cols-6 gap-4">
        {roundedOptions.map((rounded) => (
          <Button key={rounded} {...args} rounded={rounded}>
            {rounded}
          </Button>
        ))}
      </div>
    </StorySection>
  ),
} satisfies Story
export const Sizes = {
  name: '尺寸对比',
  render: (args) => (
    <StorySection description="Button 与 IconButton 尺寸对照（size 全档同场）">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {sizeOptions.map((size) => (
            <Button {...args} size={size}>
              {size}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {sizeOptions.map((size) => (
            <IconButton {...args} size={size} aria-label={size}>
              <IconSettings />
            </IconButton>
          ))}
        </div>
      </div>
    </StorySection>
  ),
} satisfies Story

/**
 * 内容位与状态合集：前置 / 后置 / 加载态 / 禁用态 / 禁用涟漪 / 自定义加载指示器。
 * 断言合并：加载态 aria 三连、禁用态原生 disabled、禁用涟漪点击后无涟漪层（局部查询）。
 */
export const ContentAndStates = {
  name: '内容与状态',
  render: () => (
    <StorySection description="前置 / 后置 / 加载态 / 禁用态 / 禁用涟漪 / 自定义加载指示器">
      <div className="flex flex-col items-start gap-3">
        <Button intent="primary" leading={<span aria-hidden="true">＋</span>}>
          新建
        </Button>
        <Button intent="primary" trailing={<span aria-hidden="true">→</span>}>
          下一步
        </Button>
        {/* 加载态：指示器占 start 位，文本保留即是可访问名（断言查询点，无需另补 aria-label） */}
        <Button isLoading>保存中</Button>
        <Button isLoading loadingIndicator={<span aria-hidden="true">…</span>}>
          处理中
        </Button>
        <Button disabled>禁用</Button>
        <Button ripple={false}>无涟漪</Button>
      </div>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 加载态：aria 默认注入 + 原生 disabled
    const loading = canvas.getByRole('button', { name: '保存中' })
    await expect(loading).toHaveAttribute('aria-busy', 'true')
    await expect(loading).toHaveAttribute('aria-disabled', 'true')
    await expect(loading).toBeDisabled()
    // 禁用态
    await expect(canvas.getByRole('button', { name: '禁用' })).toBeDisabled()
    // 禁用涟漪：点击后该按钮内无涟漪层（同屏其它按钮照常渲染，须局部查询）
    const noRipple = canvas.getByRole('button', { name: '无涟漪' })
    await userEvent.click(noRipple)
    await expect(noRipple.querySelector('[data-press-effect-root]')).toBeNull()
  },
} satisfies Story

export const ClickResolved = {
  name: '常规点击',
  args: { children: '点击我' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button')
    await userEvent.click(button)
    await expect(button).not.toHaveAttribute('aria-busy')
  },
} satisfies Story

/** variant × intent 全矩阵（与 Button 侧同构；aria-label 承载组合名——icon-only 必须有可访问名）。 */
export const IconButtons = {
  name: '图标按钮',
  args: { ripple: false },
  render: (args) => (
    <StorySection description="variant × intent 全矩阵（aria-label 承载组合名）">
      <div className="flex flex-col gap-4">
        {variantOptions.map((variant) => (
          <div key={variant} className="flex items-center gap-2">
            {intentOptions.map((intent) => (
              <IconButton key={intent} {...args} variant={variant} intent={intent} aria-label={`${variant}/${intent}`}>
                <IconSettings />
              </IconButton>
            ))}
          </div>
        ))}
      </div>
    </StorySection>
  ),
} satisfies Story

/** 图标按钮三态：加载 / 禁用 / 禁用涟漪（断言同 Button 侧口径）。 */
export const IconButtonStates = {
  name: '图标按钮状态',
  render: () => (
    <StorySection description="加载 / 禁用 / 禁用涟漪（断言同 Button 侧口径）">
      <div className="flex items-center gap-2">
        <IconButton isLoading aria-label="加载中">
          <IconSettings />
        </IconButton>
        <IconButton disabled aria-label="禁用">
          <IconSettings />
        </IconButton>
        <IconButton ripple={false} aria-label="无涟漪">
          <IconSettings />
        </IconButton>
      </div>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const loading = canvas.getByRole('button', { name: '加载中' })
    await expect(loading).toHaveAttribute('aria-busy', 'true')
    await expect(loading).toBeDisabled()
    await expect(canvas.getByRole('button', { name: '禁用' })).toBeDisabled()
    const noRipple = canvas.getByRole('button', { name: '无涟漪' })
    await userEvent.click(noRipple)
    await expect(noRipple.querySelector('[data-press-effect-root]')).toBeNull()
  },
} satisfies Story

/**
 * 涟漪全局开关：`ConfigProvider button.ripple=false` 关闭缺省涟漪，
 * 显式 `ripple` prop 优先于全局（三级优先的头两级）。
 */
export const GlobalRipple = {
  name: '全局涟漪开关',
  render: () => (
    <StorySection description="ConfigProvider 关缺省涟漪，显式 ripple 优先于全局">
      <ConfigProvider value={{ button: { ripple: false } }}>
        <div className="flex items-start gap-3">
          <Button>跟随全局</Button>
          <Button ripple>显式开启</Button>
        </div>
      </ConfigProvider>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const off = canvas.getByRole('button', { name: '跟随全局' })
    await userEvent.click(off)
    await expect(off.querySelector('[data-press-effect-root]')).toBeNull()
    const on = canvas.getByRole('button', { name: '显式开启' })
    await userEvent.click(on)
    await expect(on.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
} satisfies Story

/**
 * `raised` 涟漪缺省（四级优先的后两级）：缺省静音（拟物按压独存），
 * 显式 `ripple` 与全局 `button.ripple=true` 可开回。
 */
export const RaisedRipple = {
  name: 'raised 涟漪缺省',
  render: () => (
    <StorySection description="raised 缺省静音，显式 ripple 与全局可开回">
      <div className="flex flex-col items-start gap-3">
        <Button variant="raised">缺省静音</Button>
        <Button variant="raised" ripple>
          显式开启
        </Button>
        <ConfigProvider value={{ button: { ripple: true } }}>
          <Button variant="raised">全局开回</Button>
        </ConfigProvider>
      </div>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const silent = canvas.getByRole('button', { name: '缺省静音' })
    await userEvent.click(silent)
    await expect(silent.querySelector('[data-press-effect-root]')).toBeNull()
    const explicit = canvas.getByRole('button', { name: '显式开启' })
    await userEvent.click(explicit)
    await expect(explicit.querySelector('[data-press-effect-root]')).not.toBeNull()
    const global = canvas.getByRole('button', { name: '全局开回' })
    await userEvent.click(global)
    await expect(global.querySelector('[data-press-effect-root]')).not.toBeNull()
  },
} satisfies Story

/**
 * 加载态布局（三槽保留）：缺省指示器占 start 位（文本保留即是可访问名），
 * `loadingPosition="trailing"` 占后置位（前置图标保留），`loadingIndicator={null}` 无指示器。
 */
export const LoadingLayout = {
  name: '加载态布局',
  render: () => (
    <StorySection description="缺省 start 位 / end 位（start 图标保留）/ null 无指示器">
      <div className="flex flex-col items-start gap-3">
        <Button isLoading ripple={false}>
          保存中
        </Button>
        <Button isLoading ripple={false} loadingPosition="trailing" leading={<IconSettings />}>
          下一步
        </Button>
        <Button isLoading ripple={false} loadingIndicator={null}>
          纯文本
        </Button>
      </div>
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 缺省 start：文本保留（即是可访问名）+ 首个元素即指示器 svg
    const start = canvas.getByRole('button', { name: '保存中' })
    await expect(start.querySelector('svg')).not.toBeNull()
    await expect(start.firstElementChild?.tagName).toBe('svg')
    // end 位：start 图标保留（双 svg）+ 末位即指示器 + 文本保留
    const end = canvas.getByRole('button', { name: '下一步' })
    await expect(end.querySelectorAll('svg').length).toBe(2)
    await expect(end.lastElementChild?.tagName).toBe('svg')
    // null = 无指示器：无 svg，文本保留
    const none = canvas.getByRole('button', { name: '纯文本' })
    await expect(none.querySelector('svg')).toBeNull()
  },
} satisfies Story
