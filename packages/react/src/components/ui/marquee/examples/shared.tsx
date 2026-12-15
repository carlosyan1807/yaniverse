import type { MarqueeRootProps } from '@yaniverse/react/components'
import { Marquee } from '@yaniverse/react/components'

export const items = ['设计系统', '组件库', '无障碍', '主题', '暗色模式', '国际化']

export function Demo(props: MarqueeRootProps & { edges?: boolean }) {
  const { children, edges, ...rootProps } = props
  return (
    <Marquee {...rootProps}>
      {children}
      {edges ? <Marquee.Edge side="start" /> : null}
      <Marquee.Viewport>
        <Marquee.Content>
          {items.map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      {edges ? <Marquee.Edge side="end" /> : null}
    </Marquee>
  )
}
