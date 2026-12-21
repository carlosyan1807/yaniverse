import { Root, RootProvider, Tree } from './primitives.ts'

export {
  type UseJsonTreeViewProps,
  type UseJsonTreeViewReturn,
  useJsonTreeView,
} from './primitives.ts'

export const JsonTreeView = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Tree,
  },
  { displayName: 'JsonTreeView' },
)

export {
  Root as JsonTreeViewRoot,
  type RootProps as JsonTreeViewRootProps,
  type RootProps as JsonTreeViewProps,
  RootProvider as JsonTreeViewRootProvider,
  type RootProviderProps as JsonTreeViewRootProviderProps,
  type Translations as JsonTreeViewTranslations,
  Tree as JsonTreeViewTree,
  type TreeProps as JsonTreeViewTreeProps,
} from './primitives.ts'
