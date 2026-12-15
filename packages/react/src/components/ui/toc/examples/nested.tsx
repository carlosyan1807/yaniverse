import { useRef } from 'react'

import type { TocProps } from '@yaniverse/react/components'
import { Toc } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

const nestedItems = [
  { value: 'toc-nested-guide', depth: 2, label: '指南' },
  { value: 'toc-nested-setup', depth: 2, label: '配置' },
  { value: 'toc-nested-basic', depth: 3, label: '基础配置' },
  { value: 'toc-nested-advanced', depth: 3, label: '高级配置' },
  { value: 'toc-nested-api', depth: 2, label: '接口' },
]

export default function Example(props: TocProps) {
  const contentRef = useRef<HTMLElement>(null)

  return (
    <Toc {...props} items={nestedItems} scrollEl={() => contentRef.current}>
      <StoryRow>
        <Toc.Content ref={contentRef} className="h-64 w-80 overflow-y-auto">
          {nestedItems.map((item) => (
            <section key={`nested-${item.value}`} className="min-h-44">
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
            {nestedItems.map((item) => (
              <Toc.Item key={item.value} item={item} className={item.depth > 2 ? 'ps-4' : undefined}>
                <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </StoryRow>
    </Toc>
  )
}
