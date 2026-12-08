// @vitest-environment jsdom
// useTranslations 合并语义：缺省表 → ConfigProvider 分节 → 显式层（由远到近，后者胜）

import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { paginationTranslations } from '#/components/ui/pagination/translations.ts'
import { ConfigProvider } from '#/providers/config/index.ts'
import type { ConfigProviderProps } from '#/providers/config/provider.tsx'

import { useTranslations } from '../translations.tsx'

const wrapperWith = (value: NonNullable<ConfigProviderProps['value']>) =>
  function Wrapper({ children }: { children: ReactNode }) {
    return <ConfigProvider value={value}>{children}</ConfigProvider>
  }

describe('useTranslations 合并链', () => {
  it('无 provider、无显式层时返回缺省表', () => {
    const { result } = renderHook(() => useTranslations('pagination', paginationTranslations))

    expect(result.current.firstTriggerLabel).toBe('第一页')
    expect(result.current.rootLabel).toBe('分页')
  })

  it('provider 分节覆盖缺省表（未覆盖字段保留缺省）', () => {
    const { result } = renderHook(() => useTranslations('pagination', paginationTranslations), {
      wrapper: wrapperWith({ pagination: { translations: { firstTriggerLabel: 'First' } } }),
    })

    expect(result.current.firstTriggerLabel).toBe('First')
    expect(result.current.nextTriggerLabel).toBe('下一页')
  })

  it('显式层由远到近覆盖，后者胜', () => {
    const { result } = renderHook(() =>
      useTranslations(
        'pagination',
        paginationTranslations,
        { firstTriggerLabel: '近端 A', prevTriggerLabel: '近端 A' },
        { firstTriggerLabel: '近端 B' },
      ),
    )

    expect(result.current.firstTriggerLabel).toBe('近端 B')
    expect(result.current.prevTriggerLabel).toBe('近端 A')
    expect(result.current.nextTriggerLabel).toBe('下一页')
  })

  it('显式层最高优先于 provider', () => {
    const { result } = renderHook(
      () => useTranslations('pagination', paginationTranslations, { firstTriggerLabel: '显式' }),
      { wrapper: wrapperWith({ pagination: { translations: { firstTriggerLabel: 'provider' } } }) },
    )

    expect(result.current.firstTriggerLabel).toBe('显式')
  })

  it('undefined 层与 undefined 字段跳过（不覆盖下层）', () => {
    const { result } = renderHook(
      () =>
        useTranslations('pagination', paginationTranslations, undefined, {
          firstTriggerLabel: undefined,
          rootLabel: '翻页',
        }),
      { wrapper: wrapperWith({ pagination: { translations: { firstTriggerLabel: 'provider' } } }) },
    )

    expect(result.current.firstTriggerLabel).toBe('provider')
    expect(result.current.rootLabel).toBe('翻页')
  })
})
