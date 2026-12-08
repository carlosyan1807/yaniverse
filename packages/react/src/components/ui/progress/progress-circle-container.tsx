'use client'

import type { CircleContainerProps } from './primitives.ts'
import { CircleContainer, partAttrs } from './primitives.ts'

export interface ProgressCircleContainerProps extends CircleContainerProps {}

/**
 * 包裹圆形轨道与数值文本，让数值居中显示。
 *
 * @element div
 */
export function ProgressCircleContainer({ children, ...rest }: ProgressCircleContainerProps) {
  // ValueText 不能作为 <svg> 子节点，须与 Circle 平级；data-progress-circle-container
  // 供 valueText 槽的祖先选择器定位，二者共同构成本容器的存在理由。
  return (
    <CircleContainer {...partAttrs.circleContainer} {...rest}>
      {children}
    </CircleContainer>
  )
}

ProgressCircleContainer.displayName = 'ProgressCircleContainer'
