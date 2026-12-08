import type { Meta, StoryObj } from '@storybook/react-vite'

import { avatarRecipe } from '@yaniverse/design/recipes'

import { Spinner } from '#/components/icons/index.ts'
import { Avatar } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(avatarRecipe.variants.variant)
const intentOptions = getKeys(avatarRecipe.variants.intent)
const sizeOptions = getKeys(avatarRecipe.variants.size)

const meta = {
  component: Avatar,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** 演示用成员集（pravatar 占位） */
const groupUsers = [
  { id: 'u1', label: '卡', img: 12 },
  { id: 'u2', label: '远', img: 32 },
  { id: 'u3', label: '舟', img: 45 },
  { id: 'u4', label: '宇', img: 57 },
  { id: 'u5', label: '怡', img: 63 },
] as const

/** 完全体成员：src + fallback 一行出头像，img 由组装体代管 */
function GroupUser({ user }: { user: (typeof groupUsers)[number] }) {
  return <Avatar src={`https://i.pravatar.cc/96?img=${user.img}`} fallback={user.label} />
}

/**
 * 基础形态（完全体）。三态自动：
 * 有图 loading → loaded 自动切换；无 src 直接 initials（无 loading 态）；
 * 非 string fallback 原样渲染（逐字展示逃生舱）；error 立刻见字（破图卸载）。
 */
export const Default = {
  name: '基础用法',
  render: () => (
    <StorySection description="三态自动：有图加载切换 / 无 src 直接缩写 / 非 string 原样 / 破图立刻见字">
      <StoryRow className="gap-3">
        {/* 有图：loading → loaded 自动切换 */}
        <Avatar src="https://i.pravatar.cc/96?img=12" fallback="John Doe" />
        {/* 无 src：直接 initials，无 loading 态 */}
        <Avatar fallback="陈晨" />
        {/* 非 string fallback：原样渲染 */}
        <Avatar fallback={<span>全文</span>} />
        {/* error：立刻见字，破图卸载 */}
        <Avatar src="https://invalid.invalid/avatar.png" fallback="John Doe" />
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

/**
 * variant × intent 全矩阵（完全体）。string fallback 即名字：矩阵色由首字母/首字承载。
 * intent 语义色取值以 chip 命名为基准（presets 单一来源）。
 */
export const Variants = {
  name: '变体矩阵',
  parameters: { layout: 'padded' },
  render: () => (
    <StorySection description="variant × intent 全矩阵（矩阵色由首字母/首字承载，intent 以 chip 命名为基准）">
      {variantOptions.map((variant) => (
        <StoryRow key={variant} className="gap-3">
          {intentOptions.map((intent) => (
            <Avatar
              key={intent}
              variant={variant}
              intent={intent}
              src="https://i.pravatar.cc/96?img=12"
              fallback={intent}
            />
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  render: () => (
    <StorySection description="size 全档">
      <StoryRow className="gap-3">
        {sizeOptions.map((size) => (
          <Avatar key={size} size={size} initials={false} src="https://i.pravatar.cc/96?img=12" fallback={size} />
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

/**
 * loading 时序（完全体）。缺省 delayMs=300 避免图片快速加载时回退内容闪现；
 * 常驻 spinner 态去 Network 限速 Slow 4G 观察。
 */
export const Loading = {
  name: '加载时序',
  render: () => (
    <StorySection description="delayMs 缺省 300 防闪 / 0 即时菊花 / 自定义指示器 / null 空占位">
      <StoryRow className="gap-3">
        {/* 缺省 delayMs=300：delay 内空占位，图片快速返回时回退内容不出现 */}
        <Avatar src="https://i.pravatar.cc/96?img=12" fallback="John Doe" />
        {/* delayMs={0}：即时 spinner，图到即换 */}
        <Avatar src="https://i.pravatar.cc/96?img=32" fallback="Jane Doe" delayMs={0} />
        {/* 自定义指示器 */}
        <Avatar
          src="https://i.pravatar.cc/96?img=45"
          fallback="卡叔"
          delayMs={0}
          loadingIndicator={<Spinner className="size-[45%]" />}
        />
        {/* 显式 null = 空占位不要菊花 */}
        <Avatar src="https://i.pravatar.cc/96?img=57" fallback="John Doe" delayMs={0} loadingIndicator={null} />
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

/**
 * 缩写控制（initials）。string fallback 的内容加工参数全量透传 toolkit：
 * 缺省取首末段首字素（CJK 单段 1 字、emoji 参与）；false 直显（计数/全名/非人名）；
 * GetInitialsOptions 定制（maxLength / uppercase / separator / includeEmoji / fallback）。
 */
export const Initials = {
  name: '缩写控制',
  render: () => (
    <StorySection description="缺省首末字素 / emoji 参与 / false 直显 / maxLength / separator">
      <StoryRow className="gap-3">
        {/* 缺省：getInitials 全默认（'John Doe' → 'JD'，中文单段 1 字） */}
        <Avatar src="https://i.pravatar.cc/96?img=12" fallback="John Doe" />
        {/* emoji 默认参与（emoji 段取首字素） */}
        <Avatar src="https://i.pravatar.cc/96?img=32" fallback="🚀 Rocket" />
        {/* false 直显：中文全名不缩写 */}
        <Avatar src="https://i.pravatar.cc/96?img=45" fallback="陈晨" initials={false} />
        {/* maxLength: 1：只取首段首字素 */}
        <Avatar src="https://i.pravatar.cc/96?img=57" fallback="John Doe" initials={{ maxLength: 1 }} />
        {/* separator：项间分隔（占宽注意，xs 档位可能溢出） */}
        <Avatar src="https://i.pravatar.cc/96?img=63" fallback="John Doe" initials={{ separator: '.' }} />
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

/**
 * 零件拼装（唯一的组装形态示例）。Root + Image + Fallback 经 Ark machine context
 * 协调三态，CSS 叠层（fallback 在上）+ data-state opacity 互换承载过渡。
 */
export const Parts = {
  name: '零件拼装',
  render: () => (
    <StorySection description="Root + Image + Fallback 经 machine context 协调三态">
      <StoryRow className="gap-3">
        {/* 基础拼装 */}
        <Avatar>
          <Avatar.Image src="https://i.pravatar.cc/96?img=12" alt="陈晨" />
          <Avatar.Fallback>陈晨</Avatar.Fallback>
        </Avatar>
        {/* 长尾 img 属性走零件 Image（完全体白名单只收高频集，见 avatar.tsx imagePassthroughKeys） */}
        <Avatar>
          <Avatar.Image
            src="https://i.pravatar.cc/96?img=32"
            alt="Jane"
            loading="lazy"
            decoding="async"
            style={{ filter: 'grayscale(1)' }}
          />
          <Avatar.Fallback>Jane</Avatar.Fallback>
        </Avatar>
        {/* 独立 Fallback 的 delayMs 语义不同：machine 只露 loaded 布尔，loading/error 不区分一律等
            delay，error 也会一直转——需 error 立见字走完全体（其 error 分支不传 delay 与 indicator） */}
        <Avatar>
          <Avatar.Fallback delayMs={2000} loadingIndicator={<Spinner className="size-[45%]" />}>
            卡叔
          </Avatar.Fallback>
        </Avatar>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

/**
 * 叠排组。variants 经 GroupVariantContext 组级下发，头像与 GroupCount 全体同步；
 * 叠排序 = DOM 序（后压前），RTL 由逻辑属性自动镜像。
 */
export const Group = {
  name: '叠排组',
  render: () => (
    <StorySection description="叠排 + ring 缝 / size 组级同步 / variant-intent 组级下发">
      {/* 基础：叠排 + ring 缝 */}
      <Avatar.Group>
        {groupUsers.map((user) => (
          <GroupUser key={user.id} user={user} />
        ))}
      </Avatar.Group>
      {/* size 只在组上写一次：全体同步 */}
      {sizeOptions.map((size) => (
        <Avatar.Group key={size} size={size}>
          {groupUsers.map((user) => (
            <GroupUser key={user.id} user={user} />
          ))}
        </Avatar.Group>
      ))}
      {/* variant/intent 组级下发 */}
      <Avatar.Group intent="danger" variant="solid">
        {groupUsers.slice(0, 4).map((user) => (
          <GroupUser key={user.id} user={user} />
        ))}
      </Avatar.Group>
      <Avatar.Group intent="neutral">
        {groupUsers.slice(0, 4).map((user) => (
          <GroupUser key={user.id} user={user} />
        ))}
      </Avatar.Group>
    </StorySection>
  ),
} satisfies Story

/**
 * 截断与计数（显式组合，shadcn 主流形态）。
 * GroupCount 是 Avatar 的语义化子集（root + fallback 槽绑定）；
 * onClick 存在时渲染委托 `<button type="button">`（渐进增强，键盘可达）。
 */
export const GroupCount = {
  name: '截断计数',
  render: () => (
    <StorySection description="GroupCount 截断计数（onClick 存在即 button 委托，键盘可达）">
      {sizeOptions.map((size) => (
        <Avatar.Group key={size} size={size}>
          {groupUsers.slice(0, 3).map((user) => (
            <GroupUser key={user.id} user={user} />
          ))}
          <Avatar.GroupCount>+{groupUsers.length - 3}</Avatar.GroupCount>
        </Avatar.Group>
      ))}
      <Avatar.Group>
        {groupUsers.slice(0, 2).map((user) => (
          <GroupUser key={user.id} user={user} />
        ))}
        <Avatar.GroupCount
          intent="info"
          aria-label={`还有 ${groupUsers.length - 2} 位未显示`}
          onClick={() => undefined}>
          +{groupUsers.length - 2}
        </Avatar.GroupCount>
      </Avatar.Group>
    </StorySection>
  ),
} satisfies Story

/** 非 canvas 底：分隔色（ring 缝）须覆写到容器 token；canvas 直放走缺省零改 */
export const OnSurface = {
  name: '非画布底',
  render: () => (
    <StorySection description="分隔色覆写到容器 token（canvas 直放零改）">
      <div className="bg-surface p-6">
        <Avatar.Group className="[--avatar-separator-color:var(--color-surface)]">
          {groupUsers.slice(0, 4).map((user) => (
            <GroupUser key={user.id} user={user} />
          ))}
          <Avatar.GroupCount>+1</Avatar.GroupCount>
        </Avatar.Group>
      </div>
    </StorySection>
  ),
} satisfies Story
