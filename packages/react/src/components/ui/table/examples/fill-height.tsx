import { StaticTable } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden border-r border-b border-l border-seam">
      <header className="flex h-12 shrink-0 items-center border-b border-seam px-4 text-sm">
        fillHeight: HTML shell (header/footer fixed, main fills rest), table fills main and scrolls internally
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="w-40 shrink-0 border-r border-seam px-3 py-4 text-sm text-ink-dim">Aside</aside>
        <main className="flex min-h-0 flex-1 flex-col p-4">
          <div className="flex min-h-0 flex-1 flex-col">
            <StaticTable rootProps={{ fillHeight: true }} />
          </div>
        </main>
      </div>
      <footer className="flex h-10 shrink-0 items-center border-t border-seam px-4 text-xs text-ink-dim">Footer</footer>
    </div>
  )
}
