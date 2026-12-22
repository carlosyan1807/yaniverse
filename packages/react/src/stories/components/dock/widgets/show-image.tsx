import type { AvatarProps } from '@yaniverse/react/components'
import { Avatar, Switch } from '@yaniverse/react/components'

import { useStoryDockValue } from '../store.ts'

const SHOW_IMAGE_KEY = 'avatar.showImage'
const SHOW_IMAGE_DEFAULT = false

export function ShowImageWidget() {
  const [showImage, setShowImage] = useStoryDockValue(SHOW_IMAGE_KEY, SHOW_IMAGE_DEFAULT)

  return (
    <Switch.Root
      className="flex w-40 items-center justify-around"
      checked={showImage}
      onCheckedChange={(e) => setShowImage(e.checked)}
      size="sm">
      <Switch.Label>显示图片</Switch.Label>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
    </Switch.Root>
  )
}

export function AvatarWithShowImage({ src, ...props }: AvatarProps) {
  const [showImage] = useStoryDockValue(SHOW_IMAGE_KEY, SHOW_IMAGE_DEFAULT)

  return <Avatar {...(showImage ? { src } : {})} {...props} />
}
