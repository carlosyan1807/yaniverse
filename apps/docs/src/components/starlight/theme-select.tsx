'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { Menu } from '@yaniverse/react/components'
import { useViewTransition } from '@yaniverse/react/hooks'

import { Icon } from '#/components/icons/icon.tsx'

/** 主题档位：auto 跟随系统，dark/light 为显式档（与 Starlight 官方语义一致） */
type Theme = 'auto' | 'dark' | 'light'

/** localStorage 键（与官方 ThemeProvider/ThemeSelect 共用同一份） */
const STORAGE_KEY = 'starlight-theme'

/** 任意值安全归一到三档（未知值归 auto，与官方 parseTheme 同构） */
const parseTheme = (value: unknown): Theme => (value === 'dark' || value === 'light' ? value : 'auto')

/** 从 localStorage 读偏好 */
const loadTheme = (): Theme =>
  parseTheme(typeof localStorage === 'undefined' ? undefined : localStorage.getItem(STORAGE_KEY))

/** auto 档解析为系统当前色 */
const resolveSystemTheme = (): 'dark' | 'light' =>
  matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

interface ThemeSelectProps {
  /** 无障碍名称，跟随站点 UI 词条语言 */
  accessibleLabel: string
  /** 三档展示名，由覆盖壳传官方 i18n 词条 */
  darkLabel: string
  lightLabel: string
  autoLabel: string
}

/** 触发器图标：当前档位对应（auto 显 laptop） */
const THEME_ICONS = {
  auto: 'tabler:device-laptop',
  dark: 'tabler:moon',
  light: 'tabler:sun',
} as const

/**
 * ThemeSelect 的 React 芯：yaniverse Menu 单选三档主题切换。
 *
 * 切换走 View Transition API 画扩散圆（点击坐标为圆心，软边 mask 渐变）；
 * 不支持/降级环境由 useViewTransition 静默同步执行 mutate，等同官方直切。
 *
 * 桥同步必须在 mutate 内同步完成（data-theme + data-appearance + color-scheme）：
 * new 快照在 mutate 返回后立即拍摄，若依赖 astro.config 全局桥的
 * MutationObserver 异步跟进，快照里的预览区会停留在旧主题。
 */
export function ThemeSelect({ accessibleLabel, darkLabel, lightLabel, autoLabel }: ThemeSelectProps) {
  const [theme, setTheme] = useState<Theme>('auto')
  const themeRef = useRef<Theme>('auto')
  /** 最近一次交互坐标（扩散圆圆心）；auto 档系统变化时用视口中心 */
  const originRef = useRef({ x: 0, y: 0 })
  const { start } = useViewTransition()

  const options: { value: Theme; label: string }[] = [
    { value: 'dark', label: darkLabel },
    { value: 'light', label: lightLabel },
    { value: 'auto', label: autoLabel },
  ]

  const applyTheme = useCallback(
    (next: Theme) => {
      const resolved = next === 'auto' ? resolveSystemTheme() : next
      // 快照已拍定，React rerender（触发器档位图标）发生在伪元素之下，
      themeRef.current = next
      start(
        () => {
          const root = document.documentElement
          root.dataset.theme = resolved
          root.dataset.appearance = resolved
          root.style.colorScheme = resolved
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, next === 'auto' ? '' : next)
          }
          setTheme(next)
        },
        {
          styleVars: {
            '--vt-x': `${originRef.current.x}px`,
            '--vt-y': `${originRef.current.y}px`,
          },
        },
      )
    },
    [start],
  )

  // 首挂载同步档位（SSR 快照恒为 auto，hydrate 后修正为本地偏好）
  useEffect(() => {
    const stored = loadTheme()
    setTheme(stored)
    themeRef.current = stored
  }, [])

  // auto 档跟随系统色变化（显式档不受影响），从视口中心扩散
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: light)')
    const onChange = () => {
      if (themeRef.current === 'auto') {
        originRef.current = {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2,
        }
        applyTheme('auto')
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [applyTheme])

  return (
    <Menu>
      <Menu.Trigger
        className="rounded-md"
        aria-label={accessibleLabel}
        onClick={(event) => {
          originRef.current = { x: event.clientX, y: event.clientY }
        }}>
        <Icon name={THEME_ICONS[theme]} />
        <Menu.Indicator className="*:data-icon-root:size-[0.875em]" />
      </Menu.Trigger>
      <Menu.Content>
        <Menu.RadioItemGroup
          value={theme}
          onValueChange={({ value }) => {
            const next = parseTheme(value)
            if (next !== themeRef.current) applyTheme(next)
          }}>
          {options.map((option) => (
            <Menu.RadioItem
              key={option.value}
              value={option.value}
              onClick={(event) => {
                // RadioItem 点击坐标即扩散圆圆心（onValueChange 不携带事件）
                originRef.current = { x: event.clientX, y: event.clientY }
              }}>
              {option.label}
            </Menu.RadioItem>
          ))}
        </Menu.RadioItemGroup>
      </Menu.Content>
    </Menu>
  )
}
