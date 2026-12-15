import { Button } from '@yaniverse/react/components'

import { IconSettings } from '#/components/icons/index.ts'

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Button isLoading ripple={false}>
        Saving
      </Button>
      <Button isLoading ripple={false} loadingPosition="trailing" leading={<IconSettings />}>
        Next
      </Button>
      <Button isLoading ripple={false} loadingIndicator={null}>
        Plain text
      </Button>
    </div>
  )
}
