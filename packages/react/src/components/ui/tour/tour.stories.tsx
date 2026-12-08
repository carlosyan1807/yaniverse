import type { TourStepDetails } from '@ark-ui/react/tour'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Tour, useTour } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const steps: TourStepDetails[] = [
  {
    id: 'step-1',
    type: 'tooltip',
    target: () => document.querySelector('#tour-target'),
    title: '欢迎',
    description: '这是引导的第一步。',
    actions: [{ label: '完成', action: 'dismiss' }],
  },
]

const tourSteps: TourStepDetails[] = [
  {
    id: 'tour-a',
    type: 'tooltip',
    target: () => document.querySelector('#tour-a'),
    title: '第一步',
    description: '从这里开始。',
    actions: [
      { label: '下一步', action: 'next' },
      { label: '跳过', action: 'dismiss' },
    ],
  },
  {
    id: 'tour-b',
    type: 'tooltip',
    target: () => document.querySelector('#tour-b'),
    title: '第二步',
    description: '继续往下走。',
    actions: [
      { label: '上一步', action: 'prev' },
      { label: '下一步', action: 'next' },
    ],
  },
  {
    id: 'tour-c',
    type: 'tooltip',
    target: () => document.querySelector('#tour-c'),
    title: '第三步',
    description: '到终点了。',
    actions: [
      { label: '上一步', action: 'prev' },
      { label: '完成', action: 'dismiss' },
    ],
  },
]

const meta = {
  component: Tour,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tour>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: () => {
    const tour = useTour({ steps })
    return (
      <>
        <button
          type="button"
          id="tour-target"
          className="rounded-md border border-edge px-3 py-1.5"
          onClick={() => tour.start()}>
          启动引导
        </button>
        <Tour tour={tour}>
          <Tour.Content>
            <Tour.Title />
            <Tour.Description />
            <Tour.ProgressText />
            <Tour.Actions>
              {(actions) =>
                actions.map((action) => (
                  <Tour.ActionTrigger key={action.label} action={action}>
                    {action.label}
                  </Tour.ActionTrigger>
                ))
              }
            </Tour.Actions>
            <Tour.CloseTrigger>×</Tour.CloseTrigger>
          </Tour.Content>
        </Tour>
      </>
    )
  },
} satisfies Omit<Story, 'args'>

export const MultiStep = {
  name: '多步',
  render: () => {
    const tour = useTour({ steps: tourSteps })
    return (
      <StorySection description="三步串行（上一步/下一步/跳过/完成，ProgressText 显示进度）">
        <StoryRow>
          <button
            type="button"
            id="tour-a"
            className="rounded-md border border-edge px-3 py-1.5"
            onClick={() => tour.start()}>
            从头开始
          </button>
          <button type="button" id="tour-b" className="rounded-md border border-edge px-3 py-1.5">
            中途锚点
          </button>
          <button type="button" id="tour-c" className="rounded-md border border-edge px-3 py-1.5">
            终点锚点
          </button>
        </StoryRow>
        <Tour tour={tour}>
          <Tour.Content>
            <Tour.Title />
            <Tour.Description />
            <Tour.ProgressText />
            <Tour.Actions>
              {(actions) =>
                actions.map((action) => (
                  <Tour.ActionTrigger key={action.label} action={action}>
                    {action.label}
                  </Tour.ActionTrigger>
                ))
              }
            </Tour.Actions>
            <Tour.CloseTrigger>×</Tour.CloseTrigger>
          </Tour.Content>
        </Tour>
      </StorySection>
    )
  },
} satisfies Omit<Story, 'args'>
