'use client'

import { ark } from '@ark-ui/react/factory'
import type { TreeViewRootComponentProps, TreeViewRootProviderProps } from '@ark-ui/react/tree-view'
import { TreeView } from '@ark-ui/react/tree-view'
import type { ComponentProps, JSX } from 'react'

import type { TreeViewParts, TreeViewVariantProps } from '@yaniverse/design/recipes'
import { treeViewRecipe } from '@yaniverse/design/recipes'

import type { WithPartChannels } from '#/components/shared/index.ts'
import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import type { TreeNode } from '../../collection/index.ts'
import { treeViewTranslations } from './translations.ts'

export {
  type TreeViewCheckedChangeDetails,
  TreeViewContext,
  type TreeViewContextProps,
  type TreeViewExpandedChangeDetails,
  type TreeViewFocusChangeDetails,
  type TreeViewLoadChildrenCompleteDetails,
  type TreeViewLoadChildrenDetails,
  type TreeViewLoadChildrenErrorDetails,
  TreeViewNodeContext,
  type TreeViewNodeContextProps,
  type TreeViewNodeProps as TreeViewRawNodeProps,
  type TreeViewNodeProviderProps,
  type TreeViewNodeState,
  type TreeViewRenameCompleteDetails,
  type TreeViewRenameStartDetails,
  type TreeViewSelectionChangeDetails,
  type UseTreeViewContext,
  type UseTreeViewNodeContext,
  type UseTreeViewProps,
  type UseTreeViewReturn,
  useTreeView,
  useTreeViewContext,
  useTreeViewNodeContext,
} from '@ark-ui/react/tree-view'

export {
  createFileTreeCollection,
  createTreeCollection,
  type TreeCollection,
  type TreeNode,
} from '../../collection/index.ts'
/**
 * 为节点子树提供节点上下文。
 *
 * @element none
 */
export const TreeViewNodeProvider = TreeView.NodeProvider

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(treeViewRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(TreeView.RootProvider, { styledPart: 'root' }) as <
  T extends TreeNode = TreeNode,
>(
  props: RootProviderProps<T>,
) => JSX.Element
/** @element div */
export const Root = withTranslations(withProvider(TreeView.Root, 'root'), 'treeView', treeViewTranslations) as <
  T extends TreeNode = TreeNode,
>(
  props: RootProps<T>,
) => JSX.Element
/** @element div */
export const Branch = withContext(TreeView.Branch, 'branch')
/** @element div */
export const BranchContent = withContext(TreeView.BranchContent, 'branchContent')
/** @element div */
export const BranchControl = withContext(TreeView.BranchControl, 'branchControl')
export const BranchIndentGuide = withContext(TreeView.BranchIndentGuide, 'branchIndentGuide')
export const BranchIndicator = withContext(TreeView.BranchIndicator, 'branchIndicator')
/** @element span */
export const BranchText = withContext(TreeView.BranchText, 'branchText')
export const BranchTrigger = withContext(TreeView.BranchTrigger, 'branchTrigger')
/** @element div */
export const Item = withContext(TreeView.Item, 'item')
export const ItemIndicator = withContext(TreeView.ItemIndicator, 'itemIndicator')
/** @element span */
export const ItemText = withContext(TreeView.ItemText, 'itemText')
/** @element h3 */
export const Label = withContext(TreeView.Label, 'label')
export const NodeCheckbox = withContext(TreeView.NodeCheckbox, 'nodeCheckbox')
export const NodeCheckboxIndicator = withContext(TreeView.NodeCheckboxIndicator, 'nodeCheckboxIndicator')
/** @element input */
export const NodeRenameInput = withContext(TreeView.NodeRenameInput, 'nodeRenameInput', ['size'] as const)
/** @element div */
export const Tree = withContext(TreeView.Tree, 'tree')
export const NodeIndicator = withContext(ark.div, 'nodeIndicator')

export interface RootProviderProps<T extends TreeNode = TreeNode>
  extends TreeViewRootProviderProps<T>,
    TreeViewVariantProps,
    WithPartChannels<TreeViewParts> {}
export interface RootProps<T extends TreeNode = TreeNode>
  extends TreeViewRootComponentProps<T>,
    TreeViewVariantProps,
    WithPartChannels<TreeViewParts> {}
export interface BranchProps extends ComponentProps<typeof Branch> {}
export interface BranchContentProps extends ComponentProps<typeof BranchContent> {}
export interface BranchControlProps extends ComponentProps<typeof BranchControl> {}
export interface BranchIndentGuideProps extends ComponentProps<typeof BranchIndentGuide> {}
export interface BranchIndicatorProps extends ComponentProps<typeof BranchIndicator> {}
export interface BranchTextProps extends ComponentProps<typeof BranchText> {}
export interface BranchTriggerProps extends ComponentProps<typeof BranchTrigger> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface ItemIndicatorProps extends ComponentProps<typeof ItemIndicator> {}
export interface ItemTextProps extends ComponentProps<typeof ItemText> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface NodeCheckboxProps extends ComponentProps<typeof NodeCheckbox> {}
export interface NodeCheckboxIndicatorProps extends ComponentProps<typeof NodeCheckboxIndicator> {}
export interface NodeRenameInputProps extends ComponentProps<typeof NodeRenameInput> {}
export interface TreeProps extends ComponentProps<typeof Tree> {}
export interface NodeIndicatorProps extends ComponentProps<typeof NodeIndicator> {}

export const partAttrs = createPartAttrs(treeViewRecipe, 'tree-view')

export interface Translations extends NonNullable<ComponentProps<typeof TreeView.Root>['translations']> {}
