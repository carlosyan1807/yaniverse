import { attempt } from '../function/attempt.ts'

/**
 * 存储反序列化意图（storage 语义，不是通用 JSON 语义）：
 *
 * - `ok`：解析成功；
 * - `missing`：storage 中无该 key（被外部清空）；
 * - `removed`：存了 JSON `null`，视为显式删除；
 * - `corrupt`：解析失败（坏数据）。
 */
export const STORAGE_DESERIALIZE_INTENTS = {
  Ok: 'ok',
  Missing: 'missing',
  Removed: 'removed',
  Corrupt: 'corrupt',
} as const

/** 反序列化意图 union（从值集派生，单一事实源） */
export type StorageDeserializeIntent = (typeof STORAGE_DESERIALIZE_INTENTS)[keyof typeof STORAGE_DESERIALIZE_INTENTS]

/** 反序列化结果：生效值 + 意图标记（调用方决定自愈/清缓存/报错） */
export interface StorageDeserializeResult<T> {
  /** 解析得到的生效值（missing/removed/corrupt 时为回退值） */
  value: T
  /** 意图标记 */
  intent: StorageDeserializeIntent
}

/**
 * 默认序列化：`JSON.stringify`。错误（循环引用等）由调用方捕获。
 *
 * @param value - 待序列化值
 * @returns JSON 字符串
 */
export function serializeStorageValue(value: unknown): string {
  return JSON.stringify(value)
}

/**
 * 默认反序列化：基于 `JSON.parse`，用意图标记描述结果语义，不直接产生副作用。
 *
 * - 入参 `null` → `missing`，返回 fallback
 * - 解析结果为 `null` → `removed`，返回 fallback
 * - 解析失败 → `corrupt`，返回 fallback
 * - 其余 → `ok`
 *
 * @param raw - storage 原始字符串（可能为 `null`）
 * @param fallback - 无值或解析失败时的回退值
 * @returns 含生效值与意图标记的结果
 */
export function deserializeStorageValue<T>(raw: string | null, fallback: T): StorageDeserializeResult<T> {
  if (raw === null) {
    return { value: fallback, intent: STORAGE_DESERIALIZE_INTENTS.Missing }
  }

  const [error, parsed] = attempt(() => JSON.parse(raw) as T)

  if (error) {
    return { value: fallback, intent: STORAGE_DESERIALIZE_INTENTS.Corrupt }
  }

  if (parsed === null) {
    return { value: fallback, intent: STORAGE_DESERIALIZE_INTENTS.Removed }
  }

  return { value: parsed as T, intent: STORAGE_DESERIALIZE_INTENTS.Ok }
}
