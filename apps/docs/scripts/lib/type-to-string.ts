/**
 * typedoc type AST → 展示串。
 *
 * 单独成文件，是因为它是**唯一一处「输入 AST、输出给人看的字符串」**的纯函数族：
 * 不碰文件系统、不读 comment、不依赖任何组件知识，喂 typedoc type AST 就给 `string`。
 * 导航逻辑（找接口、排顺序）留在 `typedoc/reader.ts`，两者互不引用。
 */

import type { JSONOutput } from 'typedoc'

import { sortUnionMembers } from '#/lib/order.ts'

/** reference target → 简名（对象形态取 qualifiedName 尾段；-1 等 builtin fallback） */
function refName(target: JSONOutput.ReferenceType['target'] | undefined): string {
  if (typeof target !== 'object' || target === null || typeof target.qualifiedName !== 'string') return 'unknown'
  return target.qualifiedName.split('.').pop() ?? 'unknown'
}

/**
 * typedoc type AST → 展示串。
 *
 * **不截断**：产出的 `react.gen.json` 是数据源，截断会丢信息且无法复原（比如
 * `Partial<Record<'root' | … , ClassNameValue>>` 被切在半个类型名上）。长类型由渲染层
 * 处理——`props-table` 的 type 列是 shiki 高亮 + `break-all`，会按列宽折行。
 *
 * 未覆盖形态直接抛错，避免产物里的类型被静默降级成 object。
 */
export function typeToString(type: JSONOutput.SomeType | undefined): string {
  if (!type) return 'unknown'
  let str: string
  switch (type.type) {
    case 'intrinsic':
      str = type.name ?? 'unknown'
      break
    case 'literal': {
      const v = type.value
      str = typeof v === 'string' ? `'${v}'` : String(v)
      break
    }
    case 'union':
      str = sortUnionMembers((type.types ?? []).map((t) => typeToString(t))).join(' | ')
      break
    case 'intersection':
      str = (type.types ?? []).map((t) => typeToString(t)).join(' & ')
      break
    case 'array':
      str = type.elementType ? `${typeToString(type.elementType)}[]` : 'unknown[]'
      break
    case 'tuple':
      str = `[${(type.elements ?? []).map((t) => typeToString(t)).join(', ')}]`
      break
    case 'namedTupleMember':
      str = `${type.name}${type.isOptional ? '?' : ''}: ${typeToString(type.element)}`
      break
    case 'rest':
      str = `...${typeToString(type.elementType)}`
      break
    case 'templateLiteral':
      str = type.head + (type.tail ?? []).map(([member, text]) => `\${${typeToString(member)}}${text}`).join('')
      break
    case 'indexedAccess':
      str = `${typeToString(type.objectType)}[${typeToString(type.indexType)}]`
      break
    case 'query':
      str = `typeof ${typeToString(type.queryType)}`
      break
    case 'mapped': {
      const readonly = type.readonlyModifier === '+' ? 'readonly ' : ''
      const optional = type.optionalModifier === '+' ? '?' : ''
      const nameType = type.nameType ? ` as ${typeToString(type.nameType)}` : ''
      str = `{ ${readonly}[${type.parameter} in ${typeToString(type.parameterType)}${nameType}]${optional}: ${typeToString(type.templateType)} }`
      break
    }
    case 'reference': {
      // 优先用引用节点自带的 name：外部包（@zag-js / @ark-ui）的 target 是数字 id，
      // 只有 qualifiedName 才带得动名字，而它常是 `import("…").X` 形态
      const name = type.name ?? refName(type.target)
      const args = type.typeArguments ?? []
      // 实参全是未解析的类型参数（zag 的 `ValueChangeDetails<T>`）时省略尖括号：
      // 展示 `ValueChangeDetails<T>` 对读者没有信息量，而 `T` 也无法推断
      const resolved = args.filter((arg) => !(arg.type === 'reference' && arg.refersToTypeParameter))
      str =
        args.length === 0 || resolved.length === 0
          ? name
          : `${name}<${args.map((arg) => typeToString(arg)).join(', ')}>`
      break
    }
    case 'typeOperator':
      // 形如 readonly T[] / keyof T——保留 operator 前缀
      str = `${type.operator ?? ''} ${type.target ? typeToString(type.target) : 'unknown'}`.trim()
      break
    case 'reflection': {
      // 函数形态优先：zag 的 onStatusChange / onValueChange 等事件回调整段都在 signatures 里，
      // 只认 children 会全部塌成 'object'（曾经 13 行如此）
      const signature = type.declaration?.signatures?.[0]
      if (signature) {
        const params = (signature.parameters ?? [])
          .map((param) => `${param.name}: ${typeToString(param.type)}`)
          .join(', ')
        str = `(${params}) => ${typeToString(signature.type)}`
        break
      }
      // 内联对象：只拼属性名轮廓（值类型递归会无限膨胀，P0 语料够用）
      const keys = (type.declaration?.children ?? []).map((c) => c.name)
      str = keys.length > 0 ? `{ ${keys.join('; ')} }` : 'object'
      break
    }
    default:
      throw new Error(`gen:docs 未覆盖的 typedoc type 形态：${type.type}`)
  }
  return str
}
