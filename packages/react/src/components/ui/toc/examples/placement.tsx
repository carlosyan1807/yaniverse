import { useRef } from 'react'

import type { TocProps } from '@yaniverse/react/components'
import { Toc } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { basicItems } from './items.ts'

const leftItems = basicItems.map((item) => ({ ...item, value: `toc-left-${item.label}` }))
const rightItems = basicItems.map((item) => ({ ...item, value: `toc-right-${item.label}` }))

export default function Example(props: TocProps) {
  const leftRef = useRef<HTMLElement>(null)
  const rightRef = useRef<HTMLElement>(null)

  return (
    <StoryRow>
      <Toc {...props} items={leftItems} scrollEl={() => leftRef.current}>
        <StoryRow>
          <Toc.Nav placement="left">
            <Toc.Title>本页目录</Toc.Title>
            <Toc.List>
              {leftItems.map((item) => (
                <Toc.Item key={item.value} item={item}>
                  <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
                </Toc.Item>
              ))}
            </Toc.List>
          </Toc.Nav>
          <Toc.Content ref={leftRef} className="h-64 w-72 overflow-y-auto">
            {leftItems.map((item) => (
              <section key={item.value} className="min-h-44">
                <h2 id={item.value} data-depth={item.depth}>
                  {item.label}
                </h2>
                <p className="text-sm text-ink-dim">滚动跟踪高亮占位正文。</p>
              </section>
            ))}
          </Toc.Content>
        </StoryRow>
      </Toc>
      <Toc {...props} items={rightItems} scrollEl={() => rightRef.current}>
        <StoryRow>
          <Toc.Content ref={rightRef} className="h-64 w-72 overflow-y-auto">
            {rightItems.map((item) => (
              <section key={item.value} className="min-h-44">
                <h2 id={item.value} data-depth={item.depth}>
                  {item.label}
                </h2>
                <p className="text-sm text-ink-dim">滚动跟踪高亮占位正文。</p>
              </section>
            ))}
          </Toc.Content>
          <Toc.Nav placement="right">
            <Toc.Title>本页目录</Toc.Title>
            <Toc.List>
              {rightItems.map((item) => (
                <Toc.Item key={item.value} item={item}>
                  <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
                </Toc.Item>
              ))}
            </Toc.List>
          </Toc.Nav>
        </StoryRow>
      </Toc>
    </StoryRow>
  )
}
