import { useState } from 'react'

import type { MarqueeProps } from '@yaniverse/react/components'

import { Demo } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  const [loops, setLoops] = useState(0)
  const [done, setDone] = useState(0)
  return (
    <>
      <Demo
        {...props}
        loopCount={3}
        speed={200}
        onLoopComplete={() => setLoops((c) => c + 1)}
        onComplete={() => setDone((c) => c + 1)}
        className="w-96"
      />
      <output className="text-sm text-ink-dim">
        已循环 {loops} 次 / 完结 {done} 次
      </output>
    </>
  )
}
