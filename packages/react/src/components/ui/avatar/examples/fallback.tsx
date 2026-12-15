import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar, IconUser } from '@yaniverse/react/components'

export default function Example(props: AvatarProps) {
  return (
    <div className="flex gap-3">
      <Avatar {...props} fallback="John Doe" />
      <Avatar {...props} fallback={<IconUser />} />
      <Avatar {...props} fallback="🚀 Rocket" />
      <Avatar {...props} fallback="John Doe" initials={{ maxLength: 1 }} />
      <Avatar {...props} fallback="John Doe" initials={{ separator: '.' }} />
      <Avatar {...props} fallback="John Doe" initials={false} />
    </div>
  )
}
