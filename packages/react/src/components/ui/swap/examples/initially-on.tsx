import type { SwapProps } from '@yaniverse/react/components'
import { IconMoon, IconSun, Swap } from '@yaniverse/react/components'

export default function Example(props: SwapProps) {
  return (
    <Swap {...props} swap aria-label="切换主题">
      <Swap.Indicator type="off">
        <IconMoon />
      </Swap.Indicator>
      <Swap.Indicator type="on">
        <IconSun />
      </Swap.Indicator>
    </Swap>
  )
}
