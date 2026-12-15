import { useState } from 'react'

import type { ToastVariantProps } from '@yaniverse/design/recipes'
import { toastRecipe } from '@yaniverse/design/recipes'
import type { ToastType } from '@yaniverse/react/components'
import { createToaster, Toaster } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

import { toasterOptions, triggerButton } from './shared.tsx'

const variantOptions = getKeys(toastRecipe.variants.variant)

const variantsToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  // variant 控制器：四变体收于一个 story（type 按钮正交保留，intent 由 type 映射）
  const [variant, setVariant] = useState<NonNullable<ToastVariantProps['variant']>>('subtle')
  const show = (type: ToastType) => {
    const data = { title: `${type} 通知`, description: '这是一条 toast 描述信息' }
    switch (type) {
      case 'success':
        return variantsToaster.success(data)
      case 'info':
        return variantsToaster.info(data)
      case 'warning':
        return variantsToaster.warning(data)
      case 'error':
        return variantsToaster.error(data)
      case 'loading':
        return variantsToaster.loading({ title: '正在处理…', description: '请稍候' })
      default:
        return variantsToaster.create(data)
    }
  }

  return (
    <>
      <Toaster toaster={variantsToaster} variant={variant} />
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
    </>
  )
}
