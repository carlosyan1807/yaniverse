// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'

import { Badge, Divider, Menu } from '@yaniverse/react/components'

/**
 * 公共入口冒烟（消费者路径）：
 *
 * 包内 story 统一走别名根桶 `#/components/index.ts`（biome 已禁包名自我引用），
 * 本用例负责钉住「包外消费者真正的入口」——根桶可解析且导出关键组件。
 */
describe('公共入口（消费者路径）', () => {
  it('根桶导出可解析', () => {
    expect(Badge).toBeTypeOf('function')
    expect(Divider).toBeTypeOf('function')
    expect(Menu.Trigger).toBeTypeOf('function')
  })
})
