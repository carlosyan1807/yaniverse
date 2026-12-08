import { describe, expect, expectTypeOf, it } from 'vitest'

import type { CreateToasterReturn, ToastMeta } from '#/components/ui/toast/index.ts'
import { createToaster } from '#/components/ui/toast/index.ts'

describe('createToaster', () => {
  it('meta 收窄为 ToastMeta：合法键通过、未知键与错类型在类型层报错', () => {
    const toaster = createToaster({ placement: 'bottom-end' })

    // 合法：三个约定键都可写，且不必写 satisfies
    toaster.success({ title: '带进度条', meta: { showProgress: true } })
    toaster.info({ title: '自定义标记位', meta: { indicator: '🚀', showClose: false } })

    // @ts-expect-error `icon` 已更名为 `indicator`，不在 ToastMeta 内
    toaster.success({ title: '错键', meta: { icon: '🚀' } })
    // @ts-expect-error showProgress 必须是布尔
    toaster.success({ title: '错类型', meta: { showProgress: 'yes' } })

    expect(typeof toaster.success).toBe('function')
  })

  it('返回类型即 ark store（可传给 Toaster），且 meta 类型为 ToastMeta', () => {
    const toaster = createToaster()

    expectTypeOf(toaster).toMatchTypeOf<CreateToasterReturn>()
    expectTypeOf<NonNullable<Parameters<typeof toaster.success>[0]['meta']>>().toEqualTypeOf<ToastMeta>()
  })

  it('promise 继承 ark 原签名（meta 在该处仍是宽松类型）', () => {
    const toaster = createToaster()
    const pending = toaster.promise(Promise.resolve('done'), { loading: { title: '提交中' } })

    expect(pending === undefined || typeof pending.unwrap === 'function').toBe(true)
  })
})
