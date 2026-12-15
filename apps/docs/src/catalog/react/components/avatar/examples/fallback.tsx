import { Avatar, IconUser } from '@yaniverse/react/components'

export default function Fallback() {
  return (
    <div className="flex gap-3">
      <Avatar fallback="John Doe" />
      <Avatar fallback={<IconUser />} />
      <Avatar fallback="🚀 Rocket" />
      <Avatar fallback="John Doe" initials={{ maxLength: 1 }} />
      <Avatar fallback="John Doe" initials={{ separator: '.' }} />
      <Avatar fallback="John Doe" initials={false} />
    </div>
  )
}
