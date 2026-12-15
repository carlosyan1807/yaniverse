import { Skeleton } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <StoryRow className="gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-40" />
      </div>
    </StoryRow>
  )
}
