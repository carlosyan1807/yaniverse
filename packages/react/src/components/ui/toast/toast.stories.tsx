import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useRef, useState } from 'react'

import type { ToastVariantProps } from '@yaniverse/design/recipes'
import { toastRecipe } from '@yaniverse/design/recipes'

import type {
  CreateToasterProps,
  CreateToasterReturn,
  ToasterProps,
  ToastPlacement,
  ToastType,
} from '#/components/index.ts'
import { createToaster, Toast, Toaster, Progress as UIProgress, useToastContext } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(toastRecipe.variants.variant)
const intentOptions = getKeys(toastRecipe.variants.intent)
const accentOptions = getKeys(toastRecipe.variants.accent)

/** 所有 story 共用的 toaster 行为参数（与真实用法一致：模块级单例 + createToaster 统一配置） */
const toasterOptions = { gap: 16, overlap: true, max: 6 } as const satisfies CreateToasterProps

// 模块级 toaster 单例：与应用侧真实用法一致（全局单例，任意处可 toaster.xxx 触发）。
// 每个 story 独立 store，避免切换 story 时残留的 toast 串场。
const variantsToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const topStartToaster = createToaster({ placement: 'top-start', ...toasterOptions })
const topToaster = createToaster({ placement: 'top', ...toasterOptions })
const topEndToaster = createToaster({ placement: 'top-end', ...toasterOptions })
const bottomStartToaster = createToaster({ placement: 'bottom-start', ...toasterOptions })
const bottomToaster = createToaster({ placement: 'bottom', ...toasterOptions })
const bottomEndToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const promiseToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const progressToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const hoverPauseToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const assemblyToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
// createToaster 的 meta 已被收窄成 ToastMeta：约定键有补全，调用处不必写 satisfies。
const metaToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const customProgressToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })
const accentToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

// 各 story 的 render 均自带 <Toaster>，store 为模块级单例（非 CSF args）。
// Storybook 的 `component` 仅用于文档/类型归属，故把必填 toaster 在类型层放宽为可选
// （单次 cast，无运行时影响）。
type MetaProps = Omit<ToasterProps, 'toaster'> & { toaster?: ToasterProps['toaster'] }

const meta = {
  component: Toaster as (props: MetaProps) => React.JSX.Element,
  parameters: { layout: 'centered' },
} satisfies Meta<MetaProps>

export default meta
type Story = StoryObj<MetaProps>

const triggerButton =
  'rounded-md border border-edge px-3 py-1.5 text-sm text-ink transition-colors hover:bg-neutral hover:text-on-neutral'

function VariantsDemo({ toaster }: { toaster: CreateToasterReturn }) {
  // variant 控制器：四变体收于一个 story（type 按钮正交保留，intent 由 type 映射）
  const [variant, setVariant] = useState<NonNullable<ToastVariantProps['variant']>>('subtle')
  const show = (type: ToastType) => {
    const data = { title: `${type} 通知`, description: '这是一条 toast 描述信息' }
    switch (type) {
      case 'success':
        return toaster.success(data)
      case 'info':
        return toaster.info(data)
      case 'warning':
        return toaster.warning(data)
      case 'error':
        return toaster.error(data)
      case 'loading':
        return toaster.loading({ title: '正在处理…', description: '请稍候' })
      default:
        return toaster.create(data)
    }
  }

  return (
    <StorySection description="type 五档 × variant 四档（intent 由 type 映射，点按钮发 toast 目检）">
      <Toaster toaster={toaster} variant={variant} />
      <StoryRow className="gap-2">
        <button type="button" className={triggerButton} onClick={() => show('success')}>
          Success
        </button>
        <button type="button" className={triggerButton} onClick={() => show('info')}>
          Info
        </button>
        <button type="button" className={triggerButton} onClick={() => show('warning')}>
          Warning
        </button>
        <button type="button" className={triggerButton} onClick={() => show('error')}>
          Error
        </button>
        <button type="button" className={triggerButton} onClick={() => show('loading')}>
          Loading
        </button>
      </StoryRow>
      <StoryRow className="gap-2">
        {variantOptions.map((v) => (
          <button key={v} type="button" className={triggerButton} onClick={() => setVariant(v)}>
            variant: {v}
          </button>
        ))}
      </StoryRow>
    </StorySection>
  )
}

export const Variants = {
  name: '类型与变体',
  render: () => <VariantsDemo toaster={variantsToaster} />,
} satisfies Story

function PlacementDemo() {
  const push = (toaster: CreateToasterReturn, placement: ToastPlacement) => {
    toaster.info({ title: placement, description: '不同 placement 的 toaster 互不干扰' })
  }

  // ark placement 全集（6 个，无 center 系）：一档一 toaster，互不干扰
  return (
    <StorySection description="六 placement 各一 toaster（点按钮看落点）">
      <Toaster toaster={topStartToaster} />
      <Toaster toaster={topToaster} />
      <Toaster toaster={topEndToaster} />
      <Toaster toaster={bottomStartToaster} />
      <Toaster toaster={bottomToaster} />
      <Toaster toaster={bottomEndToaster} />
      <StoryRow className="gap-2">
        <button type="button" className={triggerButton} onClick={() => push(topStartToaster, 'top-start')}>
          top-start
        </button>
        <button type="button" className={triggerButton} onClick={() => push(topToaster, 'top')}>
          top
        </button>
        <button type="button" className={triggerButton} onClick={() => push(topEndToaster, 'top-end')}>
          top-end
        </button>
        <button type="button" className={triggerButton} onClick={() => push(bottomStartToaster, 'bottom-start')}>
          bottom-start
        </button>
        <button type="button" className={triggerButton} onClick={() => push(bottomToaster, 'bottom')}>
          bottom
        </button>
        <button type="button" className={triggerButton} onClick={() => push(bottomEndToaster, 'bottom-end')}>
          bottom-end
        </button>
      </StoryRow>
    </StorySection>
  )
}

export const Placements = {
  name: '多 toaster 多 placement',
  render: () => <PlacementDemo />,
} satisfies Story

function PromiseDemo() {
  const run = () =>
    promiseToaster.promise<string>(
      () =>
        new Promise<string>((resolve, reject) => {
          setTimeout(() => (Math.random() > 0.5 ? resolve('归档完成') : reject(new Error('归档失败'))), 1500)
        }),
      {
        loading: { title: '正在归档…' },
        success: (result) => ({ title: result }),
        error: () => ({ title: '归档失败' }),
      },
    )

  return (
    <StorySection description="promise 三态流转（loading→success/error，点按钮看）">
      <Toaster toaster={promiseToaster} />
      <button type="button" className={triggerButton} onClick={run}>
        发起 Promise
      </button>
    </StorySection>
  )
}

export const PromiseFlow = {
  name: 'Promise 状态流转',
  render: () => <PromiseDemo />,
} satisfies Story

function ProgressDemo() {
  return (
    <StorySection description="showProgress 进度条 + hover 暂停（duration 8s 方便观察）">
      {/* 自定义 children：完整拼装 + 进度条 */}
      <Toaster toaster={progressToaster}>{(toast) => <Toast toast={toast} showProgress />}</Toaster>
      <button
        type="button"
        className={triggerButton}
        onClick={() =>
          progressToaster.info({ title: '带进度条', description: '鼠标悬停可暂停进度动画', duration: 8000 })
        }>
        显示带进度条的 toast
      </button>
    </StorySection>
  )
}

export const Progress = {
  name: '进度条拼装',
  render: () => <ProgressDemo />,
} satisfies Story

function HoverPauseDemo() {
  return (
    <StorySection description="hover 暂停进度（intent info 固化，悬停试试）">
      <Toaster toaster={hoverPauseToaster}>{(toast) => <Toast toast={toast} intent="info" showProgress />}</Toaster>
      <button
        type="button"
        className={triggerButton}
        onClick={() =>
          hoverPauseToaster.info({ title: '悬停暂停', description: 'hover 时进度动画暂停', duration: 8000 })
        }>
        显示 toast
      </button>
    </StorySection>
  )
}

export const HoverPause = {
  name: 'hover 暂停',
  render: () => <HoverPauseDemo />,
} satisfies Story

function AssemblyDemo() {
  return (
    <StorySection description="Toast.Root 手工拼装 + 精确进度条（完全体覆盖不到时的直组）">
      {/* 自己拼装：<Toast.Root> + 子部（含精确进度条 <Toast.Progress />） */}
      <Toaster toaster={assemblyToaster}>
        {(toast) => (
          <Toast.Root intent="info">
            <Toast.Title>{toast.title}</Toast.Title>
            {toast.description != null && <Toast.Description>{toast.description}</Toast.Description>}
            <Toast.Progress />
          </Toast.Root>
        )}
      </Toaster>
      <button
        type="button"
        className={triggerButton}
        onClick={() =>
          assemblyToaster.info({ title: '自己拼装', description: 'Toast.Root + 子部 + 精确进度条', duration: 8000 })
        }>
        显示自己拼装的 toast
      </button>
    </StorySection>
  )
}

export const Assembly = {
  name: '自己拼装（Toast.Root + 子部）',
  render: () => <AssemblyDemo />,
} satisfies Story

function MetaDemo() {
  return (
    <StorySection description="meta 约定键控制（进度条 / 无关闭 / 自定义标记位，API 层）">
      {/* 默认渲染 + meta 控制（toaster.xxx 的 meta 约定键） */}
      <Toaster toaster={metaToaster} />
      <StoryRow className="gap-2">
        <button
          type="button"
          className={triggerButton}
          onClick={() =>
            metaToaster.success({
              title: '带进度条',
              description: 'meta.showProgress: true',
              meta: { showProgress: true },
            })
          }>
          meta 进度条
        </button>
        <button
          type="button"
          className={triggerButton}
          onClick={() =>
            metaToaster.success({
              title: '无关闭按钮',
              description: 'meta.showClose: false',
              meta: { showClose: false },
            })
          }>
          meta 无关闭
        </button>
        <button
          type="button"
          className={triggerButton}
          onClick={() =>
            metaToaster.info({
              title: '自定义图标',
              description: 'meta.indicator',
              meta: { indicator: '🚀' },
            })
          }>
          meta 标记位
        </button>
      </StoryRow>
    </StorySection>
  )
}

export const MetaControl = {
  name: 'meta 控制（API 层）',
  render: () => <MetaDemo />,
} satisfies Story

/**
 * ui/progress 版 toast 进度（替换默认 bar 的应用层姿势）。
 *
 * 三个已知量缺一不可，全在本例内聚：duration 调用方自带（与下发 toast 的 duration
 * 同源，`toast.duration ?? 5000`）；paused 读 ark context（hover 暂停同步，不做就是
 * 撒谎进度）；elapsed 走 rAF 自累积（paused 时不累加）。生产若要数值型进度，按此形状
 * 提 hook；CSS 定时类自定义同理复用 duration + paused。
 */
function ToastUiProgress({ duration }: { duration: number }) {
  const { paused } = useToastContext()
  const [value, setValue] = useState(0)
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    let raf = 0
    let acc = 0
    let last = performance.now()
    const tick = (now: number) => {
      if (!pausedRef.current) acc += now - last
      last = now
      setValue(Math.min(100, (acc / duration) * 100))
      if (acc < duration) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [duration])

  return (
    <div className="absolute inset-x-0 bottom-0">
      <UIProgress.Root value={value} min={0} max={100}>
        <UIProgress.Track>
          <UIProgress.Range />
        </UIProgress.Track>
      </UIProgress.Root>
    </div>
  )
}

function CustomProgressDemo() {
  return (
    <StorySection description="ui/progress 替换默认 bar（rAF 时钟 + hover 暂停同步）">
      {/* 不用 <Toast showProgress>，整 toast 自己拼，进度位换 ui/progress */}
      <Toaster toaster={customProgressToaster}>
        {(toast) => (
          <Toast.Root intent="info">
            <Toast.Title>{toast.title}</Toast.Title>
            {toast.description != null && <Toast.Description>{toast.description}</Toast.Description>}
            <Toast.CloseTrigger>×</Toast.CloseTrigger>
            <ToastUiProgress duration={toast.duration ?? 5000} />
          </Toast.Root>
        )}
      </Toaster>
      <button
        type="button"
        className={triggerButton}
        onClick={() =>
          customProgressToaster.info({
            title: 'ui/progress 进度',
            description: 'rAF 时钟 + hover 暂停同步，悬停试试',
            duration: 8000,
          })
        }>
        显示 ui/progress 版 toast
      </button>
    </StorySection>
  )
}

export const CustomProgress = {
  name: '进度条替换为 ui/progress',
  render: () => <CustomProgressDemo />,
} satisfies Story

function AccentDemo() {
  // 三轴全开：accent 装饰边方位（callout 同构，直观对比）+ variant 翻 solid 看白边 + intent 换边色
  const [accent, setAccent] = useState<NonNullable<ToastVariantProps['accent']>>('start')
  const [variant, setVariant] = useState<NonNullable<ToastVariantProps['variant']>>('subtle')
  const [intent, setIntent] = useState<NonNullable<ToastVariantProps['intent']>>('info')
  return (
    <StorySection description="accent 装饰边方位 × variant × intent 三轴（callout 同构，直观对比）">
      <Toaster toaster={accentToaster}>
        {(toast) => <Toast toast={toast} showProgress accent={accent} variant={variant} intent={intent} />}
      </Toaster>
      <StoryRow className="gap-2">
        <button
          type="button"
          className={triggerButton}
          onClick={() =>
            accentToaster.info({ title: '装饰边', description: '切换下方三轴看边位/边色', duration: 30_000 })
          }>
          显示 toast
        </button>
      </StoryRow>
      <StoryRow className="gap-2">
        {accentOptions.map((a) => (
          <button key={a} type="button" className={triggerButton} onClick={() => setAccent(a)}>
            accent: {a}
          </button>
        ))}
      </StoryRow>
      <StoryRow className="gap-2">
        {variantOptions.map((v) => (
          <button key={v} type="button" className={triggerButton} onClick={() => setVariant(v)}>
            variant: {v}
          </button>
        ))}
      </StoryRow>
      <StoryRow className="gap-2">
        {intentOptions.map((i) => (
          <button key={i} type="button" className={triggerButton} onClick={() => setIntent(i)}>
            intent: {i}
          </button>
        ))}
      </StoryRow>
    </StorySection>
  )
}

export const Accent = {
  name: '装饰边 accent',
  render: () => <AccentDemo />,
} satisfies Story
