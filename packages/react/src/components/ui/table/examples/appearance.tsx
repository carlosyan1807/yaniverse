import { StaticTable } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <StaticTable rootProps={{ appearance: 'card' }} />
      <div className="rounded-lg bg-info-ui p-4">
        <StaticTable rootProps={{ appearance: 'plain' }} />
      </div>
    </div>
  )
}
