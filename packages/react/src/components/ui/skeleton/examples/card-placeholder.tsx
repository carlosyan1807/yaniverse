import { Skeleton } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div className="flex w-64 flex-col gap-3 rounded-xl border border-edge p-4">
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  )
}
