import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { LOCALES } from '#/lib/locales.ts'

import type { Check } from './types.ts'

/**
 * 校验 i18n 文件的清单、键集合与占位符一致性。
 *
 * 约定：文件名是 `locales.ts` 中 `lang` 的规范 BCP 47 写法（`zh-CN.json`）；各语言
 * 键集合必须一致，值非空，`{{name}}` / `{name}` 占位符集合一致。Starlight 的文案
 * 回退是静默的——少一个键不会报错，只会悄悄显示英文，所以在构建前拦掉。
 */
const I18N_DIR = resolve(import.meta.dirname, '../../../src/content/i18n')
const PLACEHOLDER = /\{\{\s*([\w.]+)\s*\}\}|\{\s*([\w.]+)\s*[;}]/g

type Messages = Record<string, unknown>

function canonicalLang(lang: string): string {
  try {
    const [canonical] = Intl.getCanonicalLocales(lang)
    return canonical ?? lang
  } catch {
    throw new Error(`不是合法的 BCP 47 语言标签：${lang}`)
  }
}

function placeholders(value: string): string[] {
  const names = new Set<string>()
  for (const match of value.matchAll(PLACEHOLDER)) {
    const name = match[1] ?? match[2]
    if (name) names.add(name)
  }
  return [...names].sort()
}

function readMessages(file: string): Messages {
  const parsed: unknown = JSON.parse(readFileSync(resolve(I18N_DIR, file), 'utf-8'))
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${file} 的顶层必须是对象`)
  }
  return parsed as Messages
}

export const i18nCheck = {
  id: 'i18n',
  description: '校验 i18n 文件清单、键集合与占位符一致性',
  run() {
    const errors: string[] = []
    const locales = Object.entries(LOCALES).map(([key, locale]) => ({ key, ...locale }))
    const expected = new Map(locales.map((locale) => [`${locale.lang}.json`, locale]))
    const actual = readdirSync(I18N_DIR)
      .filter((file) => file.endsWith('.json'))
      .sort()

    for (const locale of locales) {
      const canonical = canonicalLang(locale.lang)
      if (canonical !== locale.lang) {
        errors.push(`locale "${locale.key}" 的 lang "${locale.lang}" 不是规范写法，应为 "${canonical}"`)
      }
    }

    for (const file of expected.keys()) {
      if (!actual.includes(file)) errors.push(`缺少 i18n 文件：src/content/i18n/${file}`)
    }
    for (const file of actual) {
      if (!expected.has(file)) {
        errors.push(`未在 locales.ts 中登记的 i18n 文件：src/content/i18n/${file}`)
      }
    }

    const messages = new Map<string, Messages>()
    for (const [file, locale] of expected) {
      if (!actual.includes(file)) continue
      const parsed = readMessages(file)
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value !== 'string') {
          errors.push(`${file} 的 "${key}" 必须是字符串`)
        } else if (value.trim() === '') {
          errors.push(`${file} 的 "${key}" 不能为空串`)
        }
      }
      messages.set(locale.key, parsed)
    }

    const [reference, ...rest] = locales
    if (!reference) throw new Error('locales.ts 至少需要一个 locale')
    const referenceMessages = messages.get(reference.key)
    if (referenceMessages) {
      const referenceKeys = Object.keys(referenceMessages)
      for (const locale of rest) {
        const other = messages.get(locale.key)
        if (!other) continue
        const otherKeys = new Set(Object.keys(other))
        const missing = referenceKeys.filter((key) => !otherKeys.has(key))
        const extra = [...otherKeys].filter((key) => !(key in referenceMessages))
        if (missing.length > 0) errors.push(`${locale.key} 缺少键：${missing.join(', ')}`)
        if (extra.length > 0) errors.push(`${locale.key} 多出键：${extra.join(', ')}`)
        for (const key of referenceKeys) {
          const expectedValue = referenceMessages[key]
          const value = other[key]
          if (typeof expectedValue !== 'string' || typeof value !== 'string') continue
          const expectedNames = placeholders(expectedValue)
          const actualNames = placeholders(value)
          if (JSON.stringify(expectedNames) !== JSON.stringify(actualNames)) {
            errors.push(
              `${key} 的占位符不一致：${reference.key} [${expectedNames.join(', ')}]，${locale.key} [${actualNames.join(', ')}]`,
            )
          }
        }
      }
    }

    if (errors.length > 0) throw new Error(errors.join('\n'))
  },
} satisfies Check
