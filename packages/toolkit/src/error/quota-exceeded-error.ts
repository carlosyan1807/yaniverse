/**
 * 存储配额超出时抛出的错误。
 *
 * 继承自 Web 标准 `DOMException`，`name` 固定为 `'QuotaExceededError'`（`code` 为 `22`），
 * 与 Storage API 写入超限时的平台错误形态一致（如 localStorage 配额耗尽、
 * 隐私模式下的写入拒绝）。
 *
 * @remarks
 * 与 {@link AbortError} 共享同一套 `DOMException` 约束：
 * 不做 `DOMException` 存在性兜底；跨序列化边界需显式投影；
 * 平台原生错误跨来源判定用 {@link isDOMExceptionNamed}。
 *
 * @param message - 错误消息，默认 `'存储配额已超出。'`
 *
 * @example
 * ```ts
 * try {
 *   localStorage.setItem(key, value)
 * } catch (error) {
 *   if (isDOMExceptionNamed(error, 'QuotaExceededError')) { ... }
 * }
 * ```
 */
export class QuotaExceededError extends DOMException {
  constructor(message = '存储配额已超出。') {
    super(message, 'QuotaExceededError')
  }
}
