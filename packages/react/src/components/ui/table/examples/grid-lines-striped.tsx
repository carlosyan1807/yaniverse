import { StaticTable } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <StaticTable columnHeaderProps={{ gridLines: true }} cellProps={{ gridLines: true }} />
      <StaticTable columnHeaderProps={{ gridLines: true }} cellProps={{ gridLines: true }} striped />
    </div>
  )
}
