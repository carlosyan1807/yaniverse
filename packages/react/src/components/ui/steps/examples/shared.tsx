import type { StepsRootProps } from '@yaniverse/react/components'
import { Steps } from '@yaniverse/react/components'

export const items = ['账户', '资料', '完成']

export function Wizard(props: StepsRootProps) {
  return (
    <div className="w-96">
      <Steps count={items.length} {...props}>
        <Steps.List>
          {items.map((label, index) => (
            <Steps.Item key={label} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                {label}
              </Steps.Trigger>
              {index < items.length - 1 ? <Steps.Separator /> : null}
            </Steps.Item>
          ))}
        </Steps.List>
        {items.map((label, index) => (
          <Steps.Content key={label} index={index}>
            第 {index + 1} 步：{label}
          </Steps.Content>
        ))}
        <div className="flex justify-between">
          <Steps.PrevTrigger>上一步</Steps.PrevTrigger>
          <Steps.NextTrigger>下一步</Steps.NextTrigger>
        </div>
      </Steps>
    </div>
  )
}
