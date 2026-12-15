import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar, Skeleton, Spinner } from '@yaniverse/react/components'

export default function Example(props: AvatarProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar {...props}>
        <Avatar.Fallback delayMs={3000}>John Doe</Avatar.Fallback>
      </Avatar>
      <Avatar {...props}>
        <Avatar.Fallback loadingIndicator={<Spinner />}>John Doe</Avatar.Fallback>
      </Avatar>
      <Avatar {...props}>
        <Avatar.Fallback loadingIndicator={<Skeleton variant="shimmer" className="size-full" />}>
          John Doe
        </Avatar.Fallback>
      </Avatar>
      <Avatar {...props} fallback="John Doe" loadingIndicator={null} />
    </div>
  )
}
