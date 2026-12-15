import { useRef } from 'react'

import { Toc } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { basicItems } from './items.ts'

export default function Example() {
  const contentRef = useRef<HTMLElement>(null)

  return (
    <Toc items={basicItems} scrollEl={() => contentRef.current}>
      <StoryRow>
        <Toc.Content ref={contentRef} className="h-64 w-80 overflow-y-auto">
          {basicItems.map((item) => (
            <section key={item.value} className="min-h-44">
              <h2 id={item.value} data-depth={item.depth}>
                {item.label}
              </h2>
              <p className="text-sm text-ink-dim">滚动跟踪高亮：本段为占位正文，滚动容器观察标题可见性。</p>
            </section>
          ))}
        </Toc.Content>
        <Toc.Nav>
          <Toc.Title>本页目录</Toc.Title>
          <Toc.List>
            {basicItems.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </StoryRow>
    </Toc>
  )
}
