import { IconButton } from '@yaniverse/react/components'

import { IconSettings } from '#/components/icons/index.ts'

export default function Example() {
  return (
    <div className="flex items-center gap-2">
      <IconButton isLoading aria-label="Loading">
        <IconSettings />
      </IconButton>
      <IconButton disabled aria-label="Disabled">
        <IconSettings />
      </IconButton>
      <IconButton ripple={false} aria-label="No ripple">
        <IconSettings />
      </IconButton>
    </div>
  )
}
