import { createToaster, Toaster } from '@yaniverse/react/components'

import { toasterOptions, triggerButton } from './shared.tsx'

const promiseToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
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
    <>
      <Toaster toaster={promiseToaster} />
      <button type="button" className={triggerButton} onClick={run}>
        发起 Promise
      </button>
    </>
  )
}
