// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { MediaQueryHelper } from '@yaniverse/toolkit/browser'

import { createUseMediaQuery } from '../factory/create-use-media-query.ts'

const QUERY = '(max-width: 600px)'

/** 只实现 hook 用到的三处：订阅、已注册列表、匹配值。 */
function createHelper(options: { registeredMatches?: boolean } = {}): MediaQueryHelper {
  const registered =
    options.registeredMatches === undefined ? undefined : ({ matches: options.registeredMatches } as MediaQueryList)

  return {
    watch: () => () => undefined,
    getMediaQueryList: () => registered,
    getMatches: () => registered?.matches ?? false,
    getQueries: () => [],
    getCount: () => 0,
    dispose: () => undefined,
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useMediaQuery', () => {
  it('订阅前首帧直接读原生 matchMedia，不等注册回调', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(
        () =>
          ({
            matches: true,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
          }) as unknown as MediaQueryList,
      ),
    )
    const useMediaQuery = createUseMediaQuery(createHelper())

    function Probe() {
      const value = useMediaQuery(QUERY, false)
      const [firstRender] = useState(value)
      return <span>{`${String(firstRender)}|${String(value)}`}</span>
    }

    render(<Probe />)
    expect(screen.getByText('true|true')).toBeTruthy()
  })

  it('已注册的 MediaQueryList 优先于原生查询', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(
        () =>
          ({
            matches: true,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
          }) as unknown as MediaQueryList,
      ),
    )
    const useMediaQuery = createUseMediaQuery(createHelper({ registeredMatches: false }))

    function Probe() {
      const value = useMediaQuery(QUERY, false)
      return <span>{String(value)}</span>
    }

    render(<Probe />)
    expect(screen.getByText('false')).toBeTruthy()
  })

  it('服务端快照只认 serverFallback，不读视口', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(
        () =>
          ({
            matches: false,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
          }) as unknown as MediaQueryList,
      ),
    )
    const useMediaQuery = createUseMediaQuery(createHelper())

    function Probe() {
      return <span>{String(useMediaQuery(QUERY, true))}</span>
    }

    expect(renderToStaticMarkup(<Probe />)).toContain('true')
  })
})
