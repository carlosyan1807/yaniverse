import { useState } from 'react'

import type { ToastVariantProps } from '@yaniverse/design/recipes'
import { toastRecipe } from '@yaniverse/design/recipes'
import { createToaster, Toast, Toaster } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

import { toasterOptions, triggerButton } from './shared.tsx'

const variantOptions = getKeys(toastRecipe.variants.variant)
const intentOptions = getKeys(toastRecipe.variants.intent)
const accentOptions = getKeys(toastRecipe.variants.accent)

const accentToaster = createToaster({ placement: 'bottom-end', ...toasterOptions })

export default function Example() {
  // 三轴全开：accent 装饰边方位（callout 同构，直观对比）+ variant 翻 solid 看白边 + intent 换边色
  const [accent, setAccent] = useState<NonNullable<ToastVariantProps['accent']>>('start')
  const [variant, setVariant] = useState<NonNullable<ToastVariantProps['variant']>>('subtle')
  const [intent, setIntent] = useState<NonNullable<ToastVariantProps['intent']>>('info')
  return (
    <>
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
    </>
  )
}
