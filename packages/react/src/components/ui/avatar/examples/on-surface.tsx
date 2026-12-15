import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar } from '@yaniverse/react/components'

export default function Example(props: AvatarProps) {
  return (
    <div className="flex flex-col gap-6 bg-surface p-6">
      <Avatar.Group className="[--avatar-separator-color:var(--color-surface)]">
        <Avatar {...props} fallback="Jane" />
        <Avatar {...props} fallback="Alex" />
        <Avatar {...props} fallback="Tom" />
        <Avatar {...props} fallback="Sophia" />
        <Avatar>
          <Avatar.Fallback initials={false}>+2</Avatar.Fallback>
        </Avatar>
      </Avatar.Group>
    </div>
  )
}
