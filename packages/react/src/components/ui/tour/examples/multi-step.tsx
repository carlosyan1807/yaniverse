import type { TourStepDetails } from '@ark-ui/react/tour'

import { Tour, useTour } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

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

export default function Example() {
  const tour = useTour({ steps: tourSteps })
  return (
    <>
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
    </>
  )
}
