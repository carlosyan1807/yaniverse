import { describe, expect, it } from 'vitest'

import { splitProps } from './split-props.ts'

describe('splitProps', () => {
  it('单组：命中的键归组，其余归 rest', () => {
    const onClick = () => {}
    const [styles, rest] = splitProps({ className: 'btn', id: 'my-id', onClick }, ['className'])

    expect(styles).toStrictEqual({ className: 'btn' })
    expect(rest).toStrictEqual({ id: 'my-id', onClick })
  })

  it('多组：按声明顺序返回分组元组，rest 恒在末位', () => {
    const [variants, classNames, rest] = splitProps(
      { variant: 'primary', className: 'btn', id: 'x' },
      ['variant'],
      ['className'],
    )

    expect(variants).toStrictEqual({ variant: 'primary' })
    expect(classNames).toStrictEqual({ className: 'btn' })
    expect(rest).toStrictEqual({ id: 'x' })
  })

  it('重叠键：归最先声明的组，后续组与 rest 都不再包含', () => {
    const [first, second, rest] = splitProps({ value: 1 }, ['value'], ['value'])

    expect(first).toStrictEqual({ value: 1 })
    expect(second).toStrictEqual({})
    expect(rest).toStrictEqual({})
  })

  it('键在 props 中缺席：分组中不产生该键（下游展开不会被 undefined 覆盖）', () => {
    // 宽类型入口才是「键可能缺席」的真实场景：窄类型下 keyof T 已约束键存在，
    // 组件侧（recipe.variantKeys 断言为 keyof CompProps）运行时仍可能缺席
    const props: Record<string, unknown> = { id: 'x' }
    const [variants, rest] = splitProps(props, ['variant'])

    expect(Object.hasOwn(variants, 'variant')).toBe(false)
    expect(variants).toStrictEqual({})
    expect(rest).toStrictEqual({ id: 'x' })
  })

  it('显式 undefined 值：键存在即参与分组（与键缺席区分）', () => {
    const [group, rest] = splitProps({ a: undefined, b: 1 }, ['a'])

    expect(Object.hasOwn(group, 'a')).toBe(true)
    expect(rest).toStrictEqual({ b: 1 })
  })

  it('空键组：产出空对象占位，不影响后续组与 rest', () => {
    const [empty, picked, rest] = splitProps({ a: 1, b: 2 }, [], ['a'])

    expect(empty).toStrictEqual({})
    expect(picked).toStrictEqual({ a: 1 })
    expect(rest).toStrictEqual({ b: 2 })
  })

  it('不修改入参对象', () => {
    const props = { a: 1, b: 2 }
    splitProps(props, ['a'])

    expect(props).toStrictEqual({ a: 1, b: 2 })
  })
})
