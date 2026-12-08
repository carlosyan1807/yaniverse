import {
  Branch,
  BranchContent,
  BranchControl,
  BranchText,
  Item,
  ItemText,
  Label,
  NodeRenameInput,
  Root,
  RootProvider,
  Tree,
  TreeViewContext,
  TreeViewNodeContext,
  TreeViewNodeProvider,
} from './primitives.ts'
import { TreeViewBranchIndentGuide } from './tree-view-branch-indent-guide.tsx'
import { TreeViewBranchTrigger } from './tree-view-branch-trigger.tsx'
import { TreeViewNode } from './tree-view-node.tsx'
import { TreeViewNodeCheckbox } from './tree-view-node-checkbox.tsx'
import { TreeViewNodeCheckboxIndicator } from './tree-view-node-checkbox-indicator.tsx'
import { TreeViewNodeIndicator } from './tree-view-node-indicator.tsx'

export {
  createFileTreeCollection,
  createTreeCollection,
  type TreeCollection,
  type TreeNode,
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
  TreeViewNodeProvider,
  type TreeViewNodeProviderBaseProps,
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
} from './primitives.ts'

export const TreeView = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Branch,
    BranchContent,
    BranchControl,
    BranchIndentGuide: TreeViewBranchIndentGuide,
    BranchText,
    BranchTrigger: TreeViewBranchTrigger,
    Item,
    ItemText,
    Label,
    NodeCheckbox: TreeViewNodeCheckbox,
    NodeCheckboxIndicator: TreeViewNodeCheckboxIndicator,
    NodeRenameInput,
    Tree,
    Node: TreeViewNode,
    NodeIndicator: TreeViewNodeIndicator,
    Context: TreeViewContext,
    NodeContext: TreeViewNodeContext,
    NodeProvider: TreeViewNodeProvider,
  },
  { displayName: 'TreeView' },
)

export {
  Branch as TreeViewBranch,
  BranchContent as TreeViewBranchContent,
  type BranchContentProps as TreeViewBranchContentProps,
  BranchControl as TreeViewBranchControl,
  type BranchControlProps as TreeViewBranchControlProps,
  type BranchProps as TreeViewBranchProps,
  BranchText as TreeViewBranchText,
  type BranchTextProps as TreeViewBranchTextProps,
  Item as TreeViewItem,
  type ItemProps as TreeViewItemProps,
  ItemText as TreeViewItemText,
  type ItemTextProps as TreeViewItemTextProps,
  Label as TreeViewLabel,
  type LabelProps as TreeViewLabelProps,
  NodeRenameInput as TreeViewNodeRenameInput,
  type NodeRenameInputProps as TreeViewNodeRenameInputProps,
  Root as TreeViewRoot,
  type RootProps as TreeViewRootProps,
  type RootProps as TreeViewProps,
  RootProvider as TreeViewRootProvider,
  type RootProviderProps as TreeViewRootProviderProps,
  Tree as TreeViewTree,
  type TreeProps as TreeViewTreeProps,
} from './primitives.ts'
export { type TreeViewTranslations } from './translations.ts'
export { TreeViewBranchIndentGuide, type TreeViewBranchIndentGuideProps } from './tree-view-branch-indent-guide.tsx'
export { TreeViewBranchTrigger, type TreeViewBranchTriggerProps } from './tree-view-branch-trigger.tsx'
export { TreeViewNode, type TreeViewNodeProps } from './tree-view-node.tsx'
export { TreeViewNodeCheckbox, type TreeViewNodeCheckboxProps } from './tree-view-node-checkbox.tsx'
export {
  TreeViewNodeCheckboxIndicator,
  type TreeViewNodeCheckboxIndicatorProps,
} from './tree-view-node-checkbox-indicator.tsx'
export { TreeViewNodeIndicator, type TreeViewNodeIndicatorProps } from './tree-view-node-indicator.tsx'
