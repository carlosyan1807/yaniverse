import { cn } from '@yaniverse/design/styling'

import type { IconProps } from './icon.tsx'
import { IconLoader2 } from './icon-set.gen.tsx'

export interface SpinnerProps extends IconProps {}

/**
 * 共享加载菊花：Loader2 常转形态，尺寸由调用方给
 *（button `size-4` / avatar 百分比 / toast 缺省 em）。
 */
export function Spinner({ className, ...rest }: SpinnerProps) {
  return <IconLoader2 className={cn('animate-spin', className)} {...rest} />
}

Spinner.displayName = 'Spinner'
