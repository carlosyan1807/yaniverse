import { Avatar } from '@yaniverse/react/components'

export default function Basic() {
  return (
    <Avatar>
      <Avatar.Image src="/avatars/john.svg" alt="John Doe" />
      <Avatar.Fallback>John Doe</Avatar.Fallback>
    </Avatar>
  )
}
