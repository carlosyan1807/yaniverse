import { parse, serialize } from 'cookie-es'

const DAY_IN_MS = 86_400_000

/**
 * Cookie 设置选项。
 *
 * 用于配置 {@link setCookie} 的 Cookie 属性。
 * `expires` 支持传入 `Date` 对象或从当前时间起的天数，传入天数时会自动转换为对应的 `Date` 对象。
 *
 * @remarks
 * `httpOnly` 属性无法通过客户端 JavaScript 设置，因此不包含在此选项中。
 * `maxAge` 的优先级高于 `expires`；若同时提供，浏览器将以 `maxAge` 为准。
 */
export interface CookieOptions {
  /** Cookie 的过期时间。传入 `Date` 对象或从当前时间起的天数。 */
  expires?: Date | number
  /** Cookie 的最大存活时间，单位为秒。优先级高于 `expires`。 */
  maxAge?: number
  /** Cookie 的作用域名。 */
  domain?: string
  /** Cookie 的作用路径。 */
  path?: string
  /** 是否仅在 HTTPS 连接下发送 Cookie。 */
  secure?: boolean
  /** SameSite 策略，用于控制跨站请求时是否发送 Cookie。 */
  sameSite?: 'lax' | 'strict' | 'none'
}

/**
 * 获取指定名称的 Cookie 值。
 *
 * 在非浏览器环境（如 SSR）中安全返回 `undefined`。
 *
 * @param name - Cookie 名称。
 * @returns Cookie 值；若不存在或不在浏览器环境中则返回 `undefined`。
 *
 * @example
 * ```ts
 * getCookie('token') // 'abc123'
 * getCookie('nonexistent') // undefined
 * ```
 */
export function getCookie(name: string) {
  if (typeof document === 'undefined') return undefined
  return parse(document.cookie)[name]
}

/**
 * 获取所有 Cookie 的键值对。
 *
 * 在非浏览器环境（如 SSR）中安全返回空对象。
 *
 * @returns 所有 Cookie 的键值映射；若不在浏览器环境中则返回 `{}`。
 *
 * @example
 * ```ts
 * getAllCookies() // { token: 'abc123', lang: 'zh-CN' }
 * ```
 */
export function getAllCookies() {
  if (typeof document === 'undefined') return {}
  return parse(document.cookie)
}

/**
 * 设置 Cookie。
 *
 * 在非浏览器环境（如 SSR）中为空操作。
 *
 * @param name - Cookie 名称。
 * @param value - Cookie 值。
 * @param options - Cookie 属性配置，参见 {@link CookieOptions}。
 *
 * @example
 * ```ts
 * // 设置一个会话 Cookie（浏览器关闭后失效）
 * setCookie('token', 'abc123')
 *
 * // 设置 7 天后过期的 Cookie
 * setCookie('token', 'abc123', { expires: 7 })
 *
 * // 设置指定日期过期的 Cookie
 * setCookie('token', 'abc123', { expires: new Date('2025-12-31') })
 *
 * // 设置带完整属性的 Cookie
 * setCookie('session', 'xyz', {
 *   maxAge: 3600,
 *   domain: 'example.com',
 *   path: '/',
 *   secure: true,
 *   sameSite: 'lax',
 * })
 * ```
 */
export function setCookie(name: string, value: string, options?: CookieOptions) {
  if (typeof document === 'undefined') return

  const opts = options ?? {}

  // biome-ignore lint/suspicious/noDocumentCookie: Cookie 工具必须通过 document.cookie 写入
  document.cookie = serialize(name, value, {
    ...(opts.maxAge !== undefined && { maxAge: opts.maxAge }),
    ...(opts.domain !== undefined && { domain: opts.domain }),
    ...(opts.path !== undefined && { path: opts.path }),
    ...(opts.secure !== undefined && { secure: opts.secure }),
    ...(opts.sameSite !== undefined && { sameSite: opts.sameSite }),
    ...(opts.expires !== undefined && {
      expires: typeof opts.expires === 'number' ? new Date(Date.now() + opts.expires * DAY_IN_MS) : opts.expires,
    }),
  })
}

/**
 * 删除指定名称的 Cookie。
 *
 * 通过将 Cookie 的过期时间设为 Unix 纪元来使其失效。
 * 删除时必须提供与设置时相同的 `path` 和 `domain`，否则删除可能不生效。
 * 在非浏览器环境（如 SSR）中为空操作。
 *
 * @param name - Cookie 名称。
 * @param options - 必须与设置 Cookie 时一致的 `path` 和 `domain`。
 *
 * @example
 * ```ts
 * // 删除 Cookie（无额外属性时）
 * removeCookie('token')
 *
 * // 删除带 path/domain 的 Cookie
 * removeCookie('token', { path: '/', domain: 'example.com' })
 * ```
 */
export function removeCookie(name: string, options?: Pick<CookieOptions, 'path' | 'domain'>) {
  if (typeof document === 'undefined') return

  // biome-ignore lint/suspicious/noDocumentCookie: Cookie 工具必须通过 document.cookie 写入
  document.cookie = serialize(name, '', {
    ...(options?.path !== undefined && { path: options.path }),
    ...(options?.domain !== undefined && { domain: options.domain }),
    expires: new Date(0),
  })
}

/**
 * 检查指定名称的 Cookie 是否存在。
 *
 * 在非浏览器环境（如 SSR）中安全返回 `false`。
 *
 * @param name - Cookie 名称。
 * @returns 若 Cookie 存在则返回 `true`；否则返回 `false`。
 *
 * @example
 * ```ts
 * hasCookie('token') // true
 * hasCookie('nonexistent') // false
 * ```
 */
export function hasCookie(name: string) {
  return getCookie(name) !== undefined
}
