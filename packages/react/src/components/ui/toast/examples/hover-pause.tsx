import { createToaster, Toast, Toaster } from '@yaniverse/react/components'

import { toasterOptions, triggerButton } from './shared.tsx'

const hoverPauseToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  return (
    <>
      <Toaster toaster={hoverPauseToaster}>{(toast) => <Toast toast={toast} intent="info" showProgress />}</Toaster>
      <button
        type="button"
        className={triggerButton}
        onClick={() =>
          hoverPauseToaster.info({ title: '悬停暂停', description: 'hover 时进度动画暂停', duration: 8000 })
        }>
        显示 toast
      </button>
    </>
  )
}
