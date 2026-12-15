import type { ScrollAreaProps } from '@yaniverse/react/components'
import { ScrollArea } from '@yaniverse/react/components'

export default function Example(props: ScrollAreaProps) {
  return (
    <ScrollArea {...props} native orientations="both" className="h-40 w-64">
      <p className="w-80">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </p>
      <p className="w-80">
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
        aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
      </p>
    </ScrollArea>
  )
}
