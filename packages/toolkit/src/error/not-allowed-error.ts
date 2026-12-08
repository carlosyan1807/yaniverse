/**
 * 操作因权限/策略不被允许时抛出的错误。
 *
 * 继承自 Web 标准 `DOMException`，`name` 固定为 `'NotAllowedError'`
 * （该 name 无 legacy `code`，为 `0`），与 Clipboard / Permissions 等
 * 平台 API 的拒绝语义一致。
 *
 * @remarks
 * 与 {@link AbortError} 共享同一套 `DOMException` 约束：
 * 不做 `DOMException` 存在性兜底；跨序列化边界需显式投影；
 * 平台原生错误跨来源判定用 {@link isDOMExceptionNamed}。
 *
 * @param message - 错误消息，默认 `'操作不被允许。'`
 *
 * @example
 * ```ts
 * throw new NotAllowedError('剪贴板写入被用户或策略拒绝')
 * ```
 */
export class NotAllowedError extends DOMException {
  constructor(message = '操作不被允许。') {
    super(message, 'NotAllowedError')
  }
}
