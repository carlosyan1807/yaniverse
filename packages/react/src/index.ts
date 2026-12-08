// useClipboard 在本包有两个不同声明（hooks 通用工具 vs ui/clipboard 的 ark machine hook），
// star 展开歧义：入口层显式固定 hooks 版（既有语义）；ark 版经 `#/components/ui/clipboard/index.ts` 取。

export * from './components/index.ts'
export * from './hooks/index.ts'
export {
  type UseClipboardError,
  type UseClipboardOptions,
  type UseClipboardReturn,
  useClipboard,
} from './hooks/index.ts'
export * from './providers/index.ts'
export * from './utils/index.ts'
