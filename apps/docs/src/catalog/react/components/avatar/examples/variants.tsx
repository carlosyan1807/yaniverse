import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar } from '@yaniverse/react/components'

export default function Basic(props: AvatarProps) {
  return (
    <Avatar {...props}>
      <Avatar.Fallback>John Doe</Avatar.Fallback>
    </Avatar>
  )
}
