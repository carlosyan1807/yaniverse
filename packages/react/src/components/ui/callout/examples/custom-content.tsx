import type { CalloutProps } from '@yaniverse/react/components'
import { Button, Callout } from '@yaniverse/react/components'

export default function Example(props: CalloutProps) {
  return (
    <Callout
      {...props}
      actions={
        <Button size="sm" intent="info">
          详情
        </Button>
      }>
      <table className="my-2 w-full border-collapse border border-seam text-sm">
        <thead>
          <tr className="border-b border-seam bg-info-ui text-left text-xs font-medium tracking-wider text-ink uppercase">
            <th className="px-3 py-2">姓名</th>
            <th className="px-3 py-2">部门</th>
            <th className="px-3 py-2">角色</th>
            <th className="px-3 py-2 text-right">入职日期</th>
            <th className="px-3 py-2 text-right">状态</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-seam">
          <tr>
            <td className="px-3 py-2 font-medium text-ink">张三</td>
            <td className="px-3 py-2">工程部</td>
            <td className="px-3 py-2">前端开发</td>
            <td className="px-3 py-2 text-right tabular-nums">2024-03-15</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-success px-2 py-0.5 text-xs font-medium text-on-success">
                在职
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">李四</td>
            <td className="px-3 py-2 text-ink-dim">产品设计部</td>
            <td className="px-3 py-2 text-ink-dim">高级设计师</td>
            <td className="px-3 py-2 text-right text-ink-dim tabular-nums">2023-11-02</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-success px-2 py-0.5 text-xs font-medium text-on-success">
                在职
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">王五</td>
            <td className="px-3 py-2 text-ink-dim">数据平台部</td>
            <td className="px-3 py-2 text-ink-dim">数据分析师</td>
            <td className="px-3 py-2 text-right tabular-nums">2025-01-08</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-warning px-2 py-0.5 text-xs font-medium text-on-warning">
                试用期
              </span>
            </td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium text-ink">赵六</td>
            <td className="px-3 py-2 text-ink-dim">工程部</td>
            <td className="px-3 py-2 text-ink-dim">后端开发</td>
            <td className="px-3 py-2 text-right tabular-nums">2022-07-20</td>
            <td className="px-3 py-2 text-right">
              <span className="inline-block rounded-full bg-neutral px-2 py-0.5 text-xs font-medium text-on-neutral">
                已离职
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </Callout>
  )
}
