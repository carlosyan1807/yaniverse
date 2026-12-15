import { createToaster, Toaster } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { toasterOptions, triggerButton } from './shared.tsx'

// createToaster 的 meta 已被收窄成 ToastMeta：约定键有补全，调用处不必写 satisfies。
const metaToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  return (
    <>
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
    </>
  )
}
