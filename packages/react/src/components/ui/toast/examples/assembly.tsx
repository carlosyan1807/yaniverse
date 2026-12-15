import { createToaster, Toast, Toaster } from '@yaniverse/react/components'

import { toasterOptions, triggerButton } from './shared.tsx'

const assemblyToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  return (
    <>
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
    </>
  )
}
