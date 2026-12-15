import type { CreateToasterReturn, ToastPlacement } from '@yaniverse/react/components'
import { createToaster, Toaster } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { toasterOptions, triggerButton } from './shared.tsx'

const topStartToaster = createToaster({ placement: 'top-start', ...toasterOptions })
const topToaster = createToaster({ placement: 'top', ...toasterOptions })
const topEndToaster = createToaster({ placement: 'top-end', ...toasterOptions })
const bottomStartToaster = createToaster({ placement: 'bottom-start', ...toasterOptions })
const bottomToaster = createToaster({ placement: 'bottom', ...toasterOptions })
const bottomEndToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  const push = (toaster: CreateToasterReturn, placement: ToastPlacement) => {
    toaster.info({ title: placement, description: '不同 placement 的 toaster 互不干扰' })
  }

  // ark placement 全集（6 个，无 center 系）：一档一 toaster，互不干扰
  return (
    <>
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
    </>
  )
}
