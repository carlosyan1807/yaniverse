/**
 * 非组件域（hooks/utils）的公开面提取：TypeDoc 注释/签名 + TS 公开类型源码原文。
 *
 * 域产物是单份 `data.gen.json`（如 `catalog/react/hooks/data.gen.json`）：
 * - `functions`：桶里导出的函数与箭头函数 const；每个函数保留 description 与签名数组
 *   （类型参数/参数/返回值/`@example`），无注释字段留空，缺注释不阻塞生成；
 * - `types`：桶里导出的 interface/type alias/enum 声明源码原文；
 * - 不做白名单/过滤：桶里出现非函数非类型（无法归类的导出）时显式失败，避免静默丢 API。
 */

import type { JSONOutput } from 'typedoc'

import type { ComponentTypeDecl } from '#/lib/loaders/components/types.ts'
import { compareText } from '#/lib/order.ts'

import { extractTypeDeclarations } from './ts-project.ts'
import { typeToString } from './type-to-string.ts'
import type { TypedocRootModule, TypeScriptModuleContext } from './types.ts'

export interface DomainApiTypeParameter {
  name: string
  description: string
}

export interface DomainApiParameter {
  name: string
  /** 展示用类型串（经 `typeToString` 规范化） */
  type: string
  optional: boolean
  description: string
}

export interface DomainApiReturn {
  type: string
  description: string
}

export interface DomainApiSignature {
  typeParameters: DomainApiTypeParameter[]
  parameters: DomainApiParameter[]
  returns: DomainApiReturn
  /** `@example` 的 Markdown 原文（含代码围栏） */
  examples: string[]
}

export interface DomainApiFunction {
  description: string
  deprecated?: string
  since?: string
  signatures: DomainApiSignature[]
}

export interface DomainApi {
  functions: Record<string, DomainApiFunction>
  types: Record<string, ComponentTypeDecl>
}

function commentText(parts: readonly { text?: string }[] | undefined): string {
  return (parts ?? [])
    .map((part) => part.text ?? '')
    .join('')
    .trim()
}

function tagTexts(comment: JSONOutput.Comment | undefined, tag: string): string[] {
  return (comment?.blockTags ?? [])
    .filter((entry) => entry.tag === tag)
    .map((entry) => commentText(entry.content))
    .filter((text) => text !== '')
}

function tagText(comment: JSONOutput.Comment | undefined, tag: string): string | undefined {
  return tagTexts(comment, tag)[0]
}

function signatureOf(
  signature: JSONOutput.SignatureReflection,
  topComment: JSONOutput.Comment | undefined,
  isFirst: boolean,
): DomainApiSignature {
  const examples = isFirst ? tagTexts(topComment, '@example') : []
  const signatureExamples = tagTexts(signature.comment, '@example')
  const returnsDescription =
    tagText(signature.comment, '@returns') ?? (isFirst ? tagText(topComment, '@returns') : undefined) ?? ''

  return {
    typeParameters: (signature.typeParameters ?? []).map((typeParameter) => ({
      name: typeParameter.name,
      description: commentText(typeParameter.comment?.summary),
    })),
    parameters: (signature.parameters ?? []).map((parameter) => ({
      name: parameter.name,
      type: typeToString(parameter.type),
      optional: parameter.flags?.isOptional === true,
      description: commentText(parameter.comment?.summary),
    })),
    returns: {
      type: typeToString(signature.type),
      description: returnsDescription,
    },
    examples: [...examples, ...signatureExamples],
  }
}

function extractFunction(name: string, reflection: JSONOutput.DeclarationReflection): DomainApiFunction {
  const topComment = reflection.comment
  let rawSignatures: JSONOutput.SignatureReflection[] | undefined
  if (reflection.kind === 64) {
    rawSignatures = reflection.signatures
  } else if (reflection.kind === 32 && reflection.type?.type === 'reflection') {
    const declaration = reflection.type.declaration
    if (declaration.kind === 65536) rawSignatures = declaration.signatures
  }
  if (!rawSignatures || rawSignatures.length === 0) {
    throw new Error(`gen:docs ${name} 是函数值导出（kind=${reflection.kind}），但 TypeDoc 没有给出可用签名`)
  }

  const description = commentText(topComment?.summary) || commentText(rawSignatures[0]?.comment?.summary)
  const deprecated = tagText(topComment, '@deprecated') ?? tagText(rawSignatures[0]?.comment, '@deprecated')
  const since = tagText(topComment, '@since') ?? tagText(rawSignatures[0]?.comment, '@since')

  return {
    description,
    ...(deprecated ? { deprecated } : {}),
    ...(since ? { since } : {}),
    signatures: rawSignatures.map((signature, index) => signatureOf(signature, topComment, index === 0)),
  }
}

export function extractDomainApi(module: TypedocRootModule, ctx: TypeScriptModuleContext): DomainApi {
  const functions: [string, DomainApiFunction][] = []
  for (const child of module.reflection.children ?? []) {
    if (child.kind === 64 || child.kind === 32) {
      functions.push([child.name, extractFunction(child.name, child)])
    } else if (child.kind !== 8 && child.kind !== 256 && child.kind !== 2097152 && child.kind !== 4194304) {
      throw new Error(
        `gen:docs ${module.name} 的导出 ${child.name} 形态未支持（TypeDoc kind=${child.kind}），请先扩展域提取器`,
      )
    }
  }
  functions.sort(([left], [right]) => compareText(left, right))

  return {
    functions: Object.fromEntries(functions),
    types: extractTypeDeclarations(ctx, new Set(), () => false),
  }
}
