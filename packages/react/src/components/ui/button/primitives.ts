'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { buttonRecipe, iconButtonRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, styled } from '#/components/shared/index.ts'

/** Button primitives：单节点 recipe 绑定（`<button>`）；partAttrs 自动 fallback `root`。无业务语义。 */
export const Root = styled(ark.button, buttonRecipe)

Root.displayName = 'ButtonRoot'

export const partAttrs = createPartAttrs(buttonRecipe, 'button')

/** IconButton primitives：单节点 recipe 绑定（`<button>`），icon-only 外观域。无业务语义。 */
export const IconRoot = styled(ark.button, iconButtonRecipe)

IconRoot.displayName = 'IconButtonRoot'

export interface IconRootProps extends ComponentProps<typeof IconRoot> {}

export interface RootProps extends ComponentProps<typeof Root> {}
