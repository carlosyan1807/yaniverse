import type { Meta, StoryObj } from '@storybook/react-vite'

import { JsonTreeView } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const data = {
  name: 'yaniverse',
  version: 1,
  tags: ['start', 'react', 'prisma'],
  nested: { enabled: true, count: 3 },
}

const meta = {
  component: JsonTreeView,
  args: { data },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof JsonTreeView>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <JsonTreeView {...args} data={data} defaultExpandedDepth={2}>
      <JsonTreeView.Tree />
    </JsonTreeView>
  ),
} satisfies Story

export const ExpandDepth = {
  name: '展开深度',
  render: (args) => (
    <StorySection description="defaultExpandedDepth 0（全收）/ 1 / 3（全开），机器无受控展开态">
      {[0, 1, 3].map((depth) => (
        <JsonTreeView key={depth} {...args} data={data} defaultExpandedDepth={depth}>
          <JsonTreeView.Tree />
        </JsonTreeView>
      ))}
    </StorySection>
  ),
} satisfies Story
