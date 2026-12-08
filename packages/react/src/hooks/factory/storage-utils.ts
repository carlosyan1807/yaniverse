/**
 * 存储读写错误上下文。
 */
export type LocalStorageError = {
  /** 出错阶段：`'read'` 读取/解析，`'write'` 写入。 */
  phase: 'read' | 'write'
  /** 发生错误的完整 key（含前缀）。 */
  key: string
  /** 底层抛出的原始错误。 */
  error: unknown
}

export {
  deserializeStorageValue as defaultDeserialize,
  type StorageDeserializeIntent as DeserializeIntent,
  type StorageDeserializeResult as DeserializeResult,
  serializeStorageValue as defaultSerialize,
} from '@yaniverse/toolkit/browser'
