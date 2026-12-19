'use client'

import type { MouseEventHandler, ReactNode } from 'react'
import { useCallback } from 'react'

import { runIfFn } from '@yaniverse/toolkit'

import { IconSquareRoundedMinus, IconSquareRoundedPlus } from '#/components/icons/index.ts'
import { dataAttr, useRootTranslations } from '#/components/shared/index.ts'
import type { IconButtonProps } from '#/components/ui/button/index.ts'
import { IconButton } from '#/components/ui/button/index.ts'
import { warning } from '#/utils/warning.ts'

import { useTableExpansionContext } from './context.ts'
import { usePartProps } from './primitives.ts'
import { tableTranslations } from './translations.ts'

/** children 函数形态收到的展开态快照 */
export interface TableExpandTriggerState {
  /** 当前行展开态（应用层据此换图标） */
  isExpanded: boolean
}

/**
 * 行展开触发按钮 props。
 *
 * 集成 `IconButtonProps`；`expanded` 缺省时自行读取展开状态，传入时受控。
 */
export interface TableExpandTriggerProps extends Omit<IconButtonProps, 'children'> {
  /** 展开键（须与 `Table.Row[rowId]` / `Table.ExpandableContent[rowId]` 同值） */
  rowId: string
  /** 受控展开态；缺省时自读展开状态。 */
  expanded?: boolean | undefined
  /** 可访问名；缺省使用内置的展开/收起文案。 */
  label?: string | undefined
  /** 按钮内容；缺省 plus/minus。函数形态收 `{ isExpanded }`，可按状态换图标。 */
  children?: ReactNode | ((state: TableExpandTriggerState) => ReactNode) | undefined
  /**
   * 行层级深度，用于缩进。
   * @defaultValue `0`
   */
  depth?: number | undefined
}

/**
 * 显示 plus/minus 并同步 `aria-expanded`。不内置 Tooltip，请按需在外层组合。
 * 未处于可展开表格且未受控时不渲染，并给出开发期提示。
 *
 * @element button
 */
export function TableExpandTrigger(props: TableExpandTriggerProps) {
  const accordion = useTableExpansionContext()
  const standalone = props.expanded === undefined

  // 普通表内误用（无 Provider 又不受控）：无展开能力即无按钮。
  // 只在此处判断并 return，所有 hooks 都留在 Inner，避免条件调用。
  if (accordion === null && standalone) {
    warning('Table.ExpandTrigger', '须挂载于启用展开的 Table.Content 内，或传入 expanded 受控。')
    return null
  }

  return <TableExpandTriggerInner {...props} accordion={accordion} standalone={standalone} />
}

interface TableExpandTriggerInnerProps extends TableExpandTriggerProps {
  accordion: ReturnType<typeof useTableExpansionContext>
  standalone: boolean
}

function TableExpandTriggerInner({
  rowId,
  expanded: expandedProp,
  label,
  children,
  onClick,
  depth,
  size = 'xs',
  variant = 'ghost',
  className,
  style,
  accordion,
  standalone,
  ...rest
}: TableExpandTriggerInnerProps) {
  const translations = useRootTranslations('table', tableTranslations)
  const selfExpanded = accordion === null ? undefined : accordion.getItemState({ value: rowId }).expanded
  const expanded = expandedProp ?? selfExpanded ?? false

  const handleClick = useCallback<MouseEventHandler<HTMLButtonElement>>(
    (event) => {
      onClick?.(event)
      if (!standalone) return
      const current = accordion?.getItemState({ value: rowId }).expanded ?? false
      const next = accordion?.value.filter((key) => key !== rowId) ?? []
      accordion?.setValue(current ? next : [...next, rowId])
    },
    [accordion, onClick, rowId, standalone],
  )

  const text = label ?? (expanded ? translations.expand.collapse : translations.expand.expand)
  // vendor data 键（data-scope/part）不在 React button 类型上，经 Record 中转剥离
  const {
    onClick: _dropOnClick,
    onKeyDown: _dropOnKeyDown,
    'data-scope': _dropScope,
    'data-part': _dropPart,
    ...triggerProps
  } = (accordion?.getItemTriggerProps({ value: rowId }) ?? {}) as Record<string, unknown>

  // 行深度转为 CSS 变量，供缩进样式使用。
  const { partClassName, partStyle } = usePartProps('expandTrigger', { className, style })
  const styleVars = depth === undefined ? undefined : { '--table-depth': String(depth) }

  return (
    <IconButton
      aria-label={text}
      data-row-expanded={dataAttr(expanded)}
      size={size}
      variant={variant}
      onClick={handleClick}
      className={partClassName}
      style={{ ...styleVars, ...partStyle }}
      {...triggerProps}
      {...rest}>
      {children === undefined ? (
        expanded ? (
          <IconSquareRoundedMinus />
        ) : (
          <IconSquareRoundedPlus />
        )
      ) : (
        runIfFn(children, { isExpanded: expanded })
      )}
    </IconButton>
  )
}

TableExpandTrigger.displayName = 'TableExpandTrigger'
