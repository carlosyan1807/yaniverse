// biome-ignore-all lint/suspicious/noArrayIndexKey: 九宫格空位占位，位置索引即可
import type { TooltipProps, TooltipRootProps } from '@yaniverse/react/components'
import { Button, Tooltip } from '@yaniverse/react/components'

type TooltipPlacement = NonNullable<NonNullable<TooltipRootProps['positioning']>['placement']>

export default function Example(props: TooltipProps) {
  const placements = [
    'top-start',
    'top',
    'top-end',
    'left-start',
    null,
    'right-start',
    'left',
    null,
    'right',
    'left-end',
    null,
    'right-end',
    'bottom-start',
    'bottom',
    'bottom-end',
  ] as const satisfies (TooltipPlacement | null)[]
  return (
    <div className="grid grid-cols-3 gap-3">
      {placements.map((placement, index) =>
        placement ? (
          <Tooltip key={placement} {...props} positioning={{ placement }} content="✨提示内容">
            <Button variant="subtle" intent="neutral">
              {placement}
            </Button>
          </Tooltip>
        ) : (
          <div key={index} />
        ),
      )}
    </div>
  )
}
