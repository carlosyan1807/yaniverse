import { Avatar } from '@yaniverse/react/components'

export default function Group() {
  return (
    <Avatar.Group>
      <Avatar src="/avatars/john.svg" fallback="John Doe" />
      <Avatar src="/avatars/alice.svg" fallback="Alice Smith" />
      <Avatar src="/avatars/michael.svg" fallback="Michael Chen" />
      <Avatar src="/avatars/sofia.svg" fallback="Sofia Garcia" />
      <Avatar src="/avatars/david.svg" fallback="David Lee" />
    </Avatar.Group>
  )
}
