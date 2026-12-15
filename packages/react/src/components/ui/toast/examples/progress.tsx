import { createToaster, Toast, Toaster } from '@yaniverse/react/components'

import { toasterOptions, triggerButton } from './shared.tsx'

const progressToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  return (
    <>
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
    </>
  )
}
