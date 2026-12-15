import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar } from '@yaniverse/react/components'

export default function Example(props: AvatarProps) {
  return (
    <div className="flex gap-3">
      <Avatar {...props}>
        <Avatar.Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" alt="John Doe" />
        <Avatar.Fallback>John Doe</Avatar.Fallback>
      </Avatar>
      <Avatar {...props}>
        <Avatar.Fallback>John Doe</Avatar.Fallback>
      </Avatar>
    </div>
  )
}
