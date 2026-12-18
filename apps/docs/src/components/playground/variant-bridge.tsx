import type { ComponentType, LazyExoticComponent } from 'react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

type DemoComponent = ComponentType<Record<string, string>>
type DemoModule = { default: DemoComponent }

/** 组件名 → 变体舞台组件的动态加载器（catalog/react/components/<组件>/examples/variants.tsx 的默认导出）。 */
const DEMO_LOADERS = import.meta.glob<DemoModule>('/src/catalog/react/components/*/examples/variants.tsx')
const lazyDemos = new Map<string, LazyExoticComponent<DemoComponent>>()

function getDemo(component: string): LazyExoticComponent<DemoComponent> {
  const cached = lazyDemos.get(component)
  if (cached) return cached

  const loader = DEMO_LOADERS[`/src/catalog/react/components/${component}/examples/variants.tsx`]
  if (!loader) {
    throw new Error(`[variant-bridge] 缺少 catalog/react/components/${component}/examples/variants.tsx`)
  }

  const Demo = lazy(loader)
  lazyDemos.set(component, Demo)
  return Demo
}

function isSameState(a: Record<string, string>, b: Record<string, string>): boolean {
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key])
}

interface VariantBridgeProps {
  /** 组件名，与 catalog/react/components/<组件>/ 的目录名一致 */
  component: string
  /** 服务端按合并后的轴默认值算出的初值，保证 SSR 首帧与控件选中值一致 */
  initialState: Record<string, string>
}

/**
 * 变体桥：把 `.astro` 侧 SegmentGroup 的状态喂给示例组件。
 *
 * 为什么需要它——`variants.tsx` 必须是**可直接复制走**的纯示例，不能掺入任何
 * 订阅/读 store 的垫片代码；而 `.astro` 的控件又不是 React 树。于是中间放一个
 * 只做「读 DOM → 传 props」的薄 island。
 *
 * 通信走 DOM 约定，不走全局 store：
 *   - 每个轴由带 `data-docs-variant-axis="variant"` 的 `.astro` SegmentGroup 承载；
 *   - SegmentGroup 值变化时在 root 上派发冒泡的 `segment-group:change`；
 *   - 这里用 `closest('[data-docs-variant-controls]')` 锁定本实例容器，避免同页
 *     多个 playground 串台。
 *
 * 首帧初值由服务端从合并后的轴默认值算好，经 `initialState` 传入，SSR 直接以正确
 * 轴值渲染；挂载后仍从 DOM collect 一次以兼容浏览器恢复选中态，值相同则不重渲染。
 * 示例模块按组件动态 import，由 Vite 拆成独立 chunk，避免每页下载全部 demo。
 */
export function VariantBridge({ component, initialState }: VariantBridgeProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<Record<string, string>>(initialState)

  useEffect(() => {
    const host = hostRef.current
    const container = host?.closest<HTMLElement>('[data-docs-variant-controls]')
    if (!container) return

    const readAxis = (value: string): string | undefined => {
      const checked = container.querySelector<HTMLInputElement>(`[data-docs-variant-axis="${value}"] input:checked`)
      return checked?.value
    }

    const collect = () => {
      const next: Record<string, string> = {}
      for (const node of container.querySelectorAll<HTMLElement>('[data-docs-variant-axis]')) {
        const axis = node.dataset.docsVariantAxis
        const value = axis ? readAxis(axis) : undefined
        if (axis && value) next[axis] = value
      }
      return next
    }

    setState((prev) => {
      const next = collect()
      return isSameState(prev, next) ? prev : next
    })

    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<string | null>).detail
      if (typeof detail !== 'string') return
      const axis = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-docs-variant-axis]')?.dataset
        .docsVariantAxis
      if (!axis) return
      setState((prev) => ({ ...prev, [axis]: detail }))
    }

    container.addEventListener('segment-group:change', onChange)
    return () => container.removeEventListener('segment-group:change', onChange)
  }, [])

  const Demo = getDemo(component)

  return (
    // `contents`：本层只是 `hostRef` 的锚点与 `closest()` 的起点，不参与布局。
    // 若写成 `flex items-center justify-center`，它会成为 Stage 的 flex item 并
    // shrink-to-fit（实测 202px vs stage 717px），示例再也撑不满画布。
    <div ref={hostRef} className="contents">
      <Suspense fallback={null}>
        <Demo {...state} />
      </Suspense>
    </div>
  )
}
