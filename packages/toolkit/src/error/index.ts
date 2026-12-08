/**
 * Web 标准语义错误类。
 *
 * **运行时基线**：`DOMException` 是 WHATWG 标准内置对象，Node 17+ / 现代浏览器 /
 * Deno / Bun / Workers 均提供——本目录按该基线直接继承，**不做存在性兜底**。
 * 形如 `globalThis.DOMException ?? Error` 的降级不可取：它会令 `name` 退化为
 * `'Error'`（`new Error(msg, name)` 的第二参数被忽略），且类型声称与运行时不符。
 * 若未来需要支持无 `DOMException` 的运行时（如 Hermes / RN），应走完整语义的
 * polyfill 注入，而非替换基类。
 */
export { AbortError } from './abort-error.ts'
export { isDOMExceptionNamed } from './is-dom-exception-named.ts'
export { NotAllowedError } from './not-allowed-error.ts'
export { NotSupportedError } from './not-supported-error.ts'
export { QuotaExceededError } from './quota-exceeded-error.ts'
export { TimeoutError } from './timeout-error.ts'
