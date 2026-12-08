import { SEMANTIC_STEP_MAP } from '@yaniverse/design/colors'

// ---------------------------------------------------------------------------
// 基础语义展示
// ---------------------------------------------------------------------------

function CanvasSurfaceCards() {
  return (
    <div className="flex gap-4">
      {/* Canvas 卡片 */}
      <div className="flex-1 rounded-xl border border-edge p-6">
        <p className="mb-2 text-xs text-ink-dim">--canvas / bg-canvas</p>
        <p className="text-ink">这是正文 ink</p>
        <p className="text-ink-dim">这是弱化 ink-dim</p>
      </div>

      {/* Surface 卡片（带阴影） */}
      <div className="flex-1 rounded-xl bg-surface p-6 shadow-lg">
        <p className="mb-2 text-xs text-ink-dim">--surface / bg-surface</p>
        <p className="text-ink">这是正文 ink</p>
        <p className="text-ink-dim">这是弱化 ink-dim</p>
      </div>
    </div>
  )
}

function UICard() {
  return (
    <div className="cursor-pointer rounded-xl bg-ui p-6 transition-colors hover:bg-ui-hover active:bg-ui-active">
      <p className="mb-2 text-xs text-ink-dim">--ui / hover:bg-ui-hover / active:bg-ui-active</p>
      <p className="text-ink">这是正文 ink</p>
      <p className="text-ink-dim">这是弱化 ink-dim</p>
    </div>
  )
}

function BorderInputs() {
  return (
    <div className="flex gap-4">
      <div className="flex-1">
        <p className="mb-1 text-xs text-ink-dim">--seam</p>
        <input
          className="w-full border-b border-seam bg-transparent py-2 text-ink placeholder:text-ink-dim"
          placeholder="seam"
          readOnly
        />
      </div>
      <div className="flex-1">
        <p className="mb-1 text-xs text-ink-dim">--edge</p>
        <input
          className="w-full rounded border border-edge bg-transparent px-3 py-2 text-ink placeholder:text-ink-dim"
          placeholder="edge"
          readOnly
        />
      </div>
      <div className="flex-1">
        <p className="mb-1 text-xs text-ink-dim">--edge-hover / outline (focus)</p>
        <input
          className="w-full rounded border border-edge bg-transparent px-3 py-2 text-ink outline-2 outline-offset-2 outline-edge-hover placeholder:text-ink-dim focus:outline-solid"
          placeholder="edge-hover"
          readOnly
        />
      </div>
    </div>
  )
}

function SolidButtons() {
  return (
    <div className="flex gap-4">
      <button type="button" className="rounded-lg bg-neutral px-6 py-2 font-medium text-on-neutral">
        neutral
      </button>
      <button type="button" className="rounded-lg bg-neutral-hover px-6 py-2 font-medium text-on-neutral">
        neutral-hover
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 角色色展示
// ---------------------------------------------------------------------------

function RoleCard({ role }: { role: string }) {
  const solidVar = `var(--${role})`
  const textVar = `var(--on-${role})`
  const surfaceVar = `var(--${role}-surface)`
  const borderVar = `var(--${role}-edge)`

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface p-4 shadow">
      <p className="text-sm font-medium text-ink capitalize">{role}</p>

      {/* 按钮：solid 背景 + onSolid 前景 */}
      <button
        type="button"
        className="w-full rounded-lg px-4 py-2 text-sm font-medium"
        style={{ backgroundColor: solidVar, color: textVar }}>
        {role} 按钮
      </button>

      {/* 标签：surface 背景 + border 边框 */}
      <div
        className="inline-block self-start rounded border px-3 py-1 text-xs"
        style={{ backgroundColor: surfaceVar, borderColor: borderVar, color: textVar }}>
        {role} 标签
      </div>

      {/* 链接 */}
      <a href="#/" className="text-sm underline" style={{ color: textVar }}>
        {role} 链接
      </a>

      {/* 输入框 */}
      <input
        className="w-full rounded border bg-transparent px-3 py-1.5 text-sm text-ink placeholder:text-ink-dim"
        style={{ borderColor: borderVar }}
        placeholder={`${role} 输入框`}
        readOnly
      />
    </div>
  )
}

function RoleCards() {
  const roles = ['primary', ...Object.keys(SEMANTIC_STEP_MAP)]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {roles.map((role) => (
        <RoleCard key={role} role={role} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// 分隔线
// ---------------------------------------------------------------------------

function SectionDivider() {
  return <div className="col-span-full my-6 h-px bg-seam" />
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-lg font-semibold text-ink">{children}</h2>
}

// ---------------------------------------------------------------------------
// 主组件
// ---------------------------------------------------------------------------

export function SemanticColors() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-8">
      <SectionTitle>基础语义</SectionTitle>

      <CanvasSurfaceCards />
      <UICard />
      <BorderInputs />
      <SolidButtons />

      <SectionDivider />

      <SectionTitle>角色色</SectionTitle>

      <RoleCards />
    </div>
  )
}
