import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar } from '@yaniverse/react/components'

const sizes = ['tiny', 'xs', 'sm', 'md', 'lg', 'xl', 'xl2'] as const

export default function Example(props: AvatarProps) {
  return (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <Avatar {...props} key={size} size={size} initials={false} fallback={size} />
      ))}
    </div>
  )
}
