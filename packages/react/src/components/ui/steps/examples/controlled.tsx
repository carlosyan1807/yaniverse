import { useState } from 'react'

import type { StepsProps } from '@yaniverse/react/components'

import { items, Wizard } from './shared.tsx'

export default function Example(props: StepsProps) {
  const [step, setStep] = useState(0)
  return (
    <>
      <Wizard {...props} step={step} onStepChange={(details) => setStep(details.step)} />
      <output className="text-sm text-ink-dim">
        当前第 {step + 1} 步：{items[step]}
      </output>
    </>
  )
}
