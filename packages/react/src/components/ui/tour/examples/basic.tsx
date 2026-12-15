import type { TourStepDetails } from '@ark-ui/react/tour'

import { Tour, useTour } from '@yaniverse/react/components'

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

export default function Example() {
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
}
