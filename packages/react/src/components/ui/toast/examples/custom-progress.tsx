import { useEffect, useRef, useState } from 'react'

import { createToaster, Toast, Toaster, Progress as UIProgress, useToastContext } from '@yaniverse/react/components'

import { toasterOptions, triggerButton } from './shared.tsx'

const customProgressToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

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

export default function Example() {
  return (
    <>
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
    </>
  )
}
