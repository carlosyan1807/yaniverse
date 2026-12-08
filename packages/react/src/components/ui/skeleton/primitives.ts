import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { skeletonRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, styled } from '#/components/shared/index.ts'

/** Skeleton primitives：单节点 recipe 绑定；partAttrs 自动 fallback `root`。 */
export const Root = styled(ark.div, skeletonRecipe)

Root.displayName = 'SkeletonRoot'

export const partAttrs = createPartAttrs(skeletonRecipe, 'skeleton')

export interface RootProps extends ComponentProps<typeof Root> {}
