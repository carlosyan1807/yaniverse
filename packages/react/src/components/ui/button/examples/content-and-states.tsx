import { Button } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Button intent="primary" leading={<span aria-hidden="true">+</span>}>
        Create
      </Button>
      <Button intent="primary" trailing={<span aria-hidden="true">→</span>}>
        Next
      </Button>
      <Button isLoading>Saving</Button>
      <Button isLoading loadingIndicator={<span aria-hidden="true">…</span>}>
        Processing
      </Button>
      <Button disabled>Disabled</Button>
      <Button ripple={false}>No ripple</Button>
    </div>
  )
}
