/**
 * 键盘按键定义与别名表（keyValue 查表源）。
 *
 * 三形态设计：
 * - glyphs：符号形态（macOS 惯例），如 ⌘ ⌃ ⌥ ⇧
 * - text：缩写词形态（Windows 惯例），如 Cmd Ctrl
 * - label：完整名称，用于 aria-label 与读屏朗读（英文固定，无 i18n 通道——
 *   需要本地化时调用侧手写 aria-label，本表不做覆盖 plumbing）
 *
 * 键名查表前经别名表归一（平台别名 → 静态别名），
 * 使 resolver 只命中规范名。
 */

/**
 * 单个按键的显示与无障碍定义（查表行形态）。
 *
 * 全字段可选：缺省形态由 resolveKey 的回退链自动补齐。
 */
export type KbdKeyDefinition = {
  /** 符号形态（macOS 惯例），如 ⌘ ⌃ ⌥ */
  glyphs?: string
  /** 缩写词形态（Windows 惯例），如 Cmd Ctrl */
  text?: string
  /** 完整名称，用于 aria-label 与读屏朗读 */
  label?: string
}

/** 平台类别 */
export type KbdPlatform = 'mac' | 'windows' | 'linux'

/**
 * 内置按键定义表。
 *
 * 键为规范键名（短名，与 text 字段及热键生态惯例一致）。
 * 箭头等跨平台通用符号只提供 glyphs，不提供 text。
 * alt/option、enter/return 为语义对（平台键位印刷惯例不同），
 * 有意区分而非重复。
 */
export const defaultKeyDefinitions = {
  // 修饰键
  cmd: { glyphs: '⌘', text: 'Cmd', label: 'Command' },
  ctrl: { glyphs: '⌃', text: 'Ctrl', label: 'Control' },
  alt: { glyphs: '⌥', text: 'Alt', label: 'Alt' },
  option: { glyphs: '⌥', text: 'Option', label: 'Option' },
  shift: { glyphs: '⇧', text: 'Shift', label: 'Shift' },
  win: { glyphs: '⊞', text: 'Win', label: 'Windows' },
  super: { glyphs: '⊞', text: 'Super', label: 'Super' },
  // 功能键
  enter: { glyphs: '↵', text: 'Enter', label: 'Enter' },
  return: { glyphs: '↵', text: 'Return', label: 'Return' },
  backspace: { glyphs: '⌫', text: 'Backspace', label: 'Backspace' },
  del: { glyphs: '⌦', text: 'Del', label: 'Delete' },
  esc: { glyphs: '⎋', text: 'Esc', label: 'Escape' },
  tab: { glyphs: '⇥', text: 'Tab', label: 'Tab' },
  space: { glyphs: '␣', text: 'Space', label: 'Space' },
  capslock: { glyphs: '⇪', text: 'Caps Lock', label: 'Caps Lock' },
  fn: { text: 'Fn', label: 'Fn' },
  // 方向与导航（箭头符号跨平台通用，不提供 text）
  up: { glyphs: '↑', label: 'Up Arrow' },
  down: { glyphs: '↓', label: 'Down Arrow' },
  left: { glyphs: '←', label: 'Left Arrow' },
  right: { glyphs: '→', label: 'Right Arrow' },
  home: { glyphs: '↖', text: 'Home', label: 'Home' },
  end: { glyphs: '↘', text: 'End', label: 'End' },
  pageup: { glyphs: '⇞', text: 'PgUp', label: 'Page Up' },
  pagedown: { glyphs: '⇟', text: 'PgDn', label: 'Page Down' },
} as const satisfies Record<string, KbdKeyDefinition>

/** 内置定义表支持的规范键名 */
export type KbdKeyName = keyof typeof defaultKeyDefinitions

/**
 * 平台相关键别名表。
 *
 * 将平台相关逻辑键名归一到规范键名后再查定义表，
 * 使应用层只需书写平台无关的键名（如 mod）：
 * - mod：mac 为 ⌘，windows/linux 为 Ctrl
 * - meta：mac 为 ⌘，windows 为 ⊞（Win 键），linux 为 Super
 * - super：mac 为 ⌘，其余平台保留字面（⊞/Super）
 */
export const platformKeyAliases = {
  mod: { mac: 'cmd', windows: 'ctrl', linux: 'ctrl' },
  meta: { mac: 'cmd', windows: 'win', linux: 'super' },
  super: { mac: 'cmd' },
} as const satisfies Record<string, Partial<Record<KbdPlatform, KbdKeyName>>>

/**
 * 平台无关键别名表（长名 → 规范短名）。
 *
 * control/escape 等长拼写归一到规范短名后查表，
 * 保证应用层 resolver 只命中规范名（一个概念只需翻译一次）。
 */
export const keyAliases = {
  control: 'ctrl',
  command: 'cmd',
  windows: 'win',
  delete: 'del',
  escape: 'esc',
} as const satisfies Record<string, KbdKeyName>

/** 内置别名键名（平台别名 + 静态别名） */
export type KbdKeyAliasName = keyof typeof platformKeyAliases | keyof typeof keyAliases

/**
 * 可接受的键值输入形态（keyValue / keyValues 的元素类型）。
 *
 * 规范键名与别名享有 IDE 自动补全，同时接受任意字符串
 * （未知键原样渲染）。`(string & {})` 为保留字面量补全的 TS 惯用法。
 */
export type KbdKeyValue = KbdKeyName | KbdKeyAliasName | (string & {})

const definitions: Record<string, KbdKeyDefinition | undefined> = defaultKeyDefinitions

/**
 * 获取内置按键定义。
 *
 * @param name - 规范键名（别名归一后，小写）
 * @returns 内置定义；未知键名返回 undefined
 * @example
 * getDefaultKeyDefinition('ctrl') // => { glyphs: '⌃', text: 'Ctrl', label: 'Control' }
 */
export function getDefaultKeyDefinition(name: string): KbdKeyDefinition | undefined {
  return definitions[name]
}

const platformAliasLookup: Record<string, Partial<Record<KbdPlatform, KbdKeyName>> | undefined> = platformKeyAliases
const staticAliasLookup: Record<string, KbdKeyName | undefined> = keyAliases

/**
 * 将键名归一为规范键名（两级：平台别名 → 静态别名）。
 *
 * @param name - 原始键名（小写）
 * @param platform - 当前平台类别
 * @returns 归一后的规范键名；未命中别名时原样返回
 * @example
 * resolveKeyName('mod', 'mac') // => 'cmd'
 * resolveKeyName('mod', 'windows') // => 'ctrl'
 * resolveKeyName('control', 'mac') // => 'ctrl'
 */
export function resolveKeyName(name: string, platform: KbdPlatform): string {
  return platformAliasLookup[name]?.[platform] ?? staticAliasLookup[name] ?? name
}
