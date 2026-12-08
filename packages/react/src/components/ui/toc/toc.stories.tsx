import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef } from 'react'

import { Toc } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const basicItems = [
  { value: 'toc-basic-intro', depth: 2, label: '简介' },
  { value: 'toc-basic-start', depth: 2, label: '快速上手' },
  { value: 'toc-basic-install', depth: 2, label: '安装' },
  { value: 'toc-basic-usage', depth: 2, label: '用法' },
  { value: 'toc-basic-end', depth: 2, label: '结语' },
]

const nestedItems = [
  { value: 'toc-nested-guide', depth: 2, label: '指南' },
  { value: 'toc-nested-setup', depth: 2, label: '配置' },
  { value: 'toc-nested-basic', depth: 3, label: '基础配置' },
  { value: 'toc-nested-advanced', depth: 3, label: '高级配置' },
  { value: 'toc-nested-api', depth: 2, label: '接口' },
]

const meta = {
  component: Toc,
  parameters: { layout: 'centered' },
  args: {
    items: basicItems,
  },
} satisfies Meta<typeof Toc>

export default meta
type Story = StoryObj<typeof meta>

function Doc({ items }: { items: typeof basicItems }) {
  const contentRef = useRef<HTMLElement>(null)
  return (
    <Toc items={items} scrollEl={() => contentRef.current}>
      <StoryRow>
        <Toc.Content ref={contentRef} className="h-64 w-80 overflow-y-auto">
          {items.map((item) => (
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
            {items.map((item) => (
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

export const Default = {
  name: '基础用法',
  parameters: { layout: 'padded' },
  render: () => <Doc items={basicItems} />,
} satisfies Story

export const Nested = {
  name: '嵌套缩进',
  parameters: { layout: 'padded' },
  render: (args) => {
    const contentRef = useRef<HTMLElement>(null)
    return (
      <StorySection description="depth>2 自行缩进（机器不代劳，调用方按 depth 挂缩进）">
        <Toc {...args} items={nestedItems} scrollEl={() => contentRef.current}>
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
      </StorySection>
    )
  },
} satisfies Story

const leftItems = basicItems.map((item) => ({ ...item, value: `toc-left-${item.label}` }))
const rightItems = basicItems.map((item) => ({ ...item, value: `toc-right-${item.label}` }))

export const Placement = {
  name: '导航位置',
  parameters: { layout: 'padded' },
  render: (args) => {
    const leftRef = useRef<HTMLElement>(null)
    const rightRef = useRef<HTMLElement>(null)
    return (
      <StorySection description="Nav placement 左 / 右（目录栏落内容两侧；id 全局唯一，两组各自前缀）">
        <StoryRow>
          <Toc {...args} items={leftItems} scrollEl={() => leftRef.current}>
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
          <Toc {...args} items={rightItems} scrollEl={() => rightRef.current}>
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
      </StorySection>
    )
  },
} satisfies Story
