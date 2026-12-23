/**
 * docs 脚本共享类型。
 *
 * 只放跨模块共享、需要导出的类型；私有类型留在各自模块且不导出。
 * 本文件只含 type-only import 与类型声明，不依赖任何提取器/适配器实现，
 * 组件公开面、TS 解析、props 解码与框架适配器都从这里取共享契约，避免反向依赖成环。
 */

import type { JSONOutput } from 'typedoc'
import type { Symbol as TypeScriptSymbol, TypeChecker as TypeScriptTypeChecker } from 'typescript'

import type { ComponentPropOrigin, ComponentTypeDecl } from '#/lib/loaders/components/types.ts'

/** 声明来源分类器：框架适配器按文件路径判定 own/ark/zag。 */
export type ComponentPropOriginClassifier = (fileName: string) => ComponentPropOrigin | undefined

/** 运行时 import 得到的组件值（函数，或带可渲染 $$typeof 的对象）。 */
export type RuntimeComponentValue = Record<string, unknown>

/** 组件公开面（index.ts）中的一个 part；propsNames 对齐 TypeScript 导出的 props 类型名。 */
export interface ComponentSurfacePart {
  /** part 键：主组件为 PascalCase(目录名)、成员为装配键、独立组件为导出名 */
  name: string
  /** 对齐到 TypeScript 符号的运行时导出名（inline props 的 typedoc 回退查找用） */
  exportName: string
  /** typedoc JSON 中 props 类型可能使用的公开导出名（按 TS 声明序；inline 组件为空） */
  propsNames: string[]
  description: string
  element?: string
  standalone?: boolean
}

export interface ComponentSurface {
  parts: ComponentSurfacePart[]
  types: Record<string, ComponentTypeDecl>
}

/** 提取器需要的框架配置（不含 catalog 输出路径）。 */
export interface ComponentFramework {
  /** UI 组件源码根目录（TS checker 与运行时 import 共用） */
  componentDir: string
  /** TypeDoc 根模块来源目录（仓库相对 POSIX）；undefined 表示只取所有非域根模块 */
  componentSourceDir?: string
  /** 组件域的 TypeDoc 入口（当前收录的组件）；域入口由 `domainApis[].tsEntry` 补充 */
  componentEntryPoints?: readonly string[]
  tsconfigPath: string
  typedocJson: string
  loadRuntimeModule(component: string): Promise<Record<string, unknown>>
  isComponentValue(value: unknown): value is RuntimeComponentValue
  isPublicExportName(name: string, value: unknown): boolean
  isDeferredTypeName(name: string): boolean
  classifySource: ComponentPropOriginClassifier
}

/** catalog 输出/校验配置：目录、文件名、schema 指令与报错根路径。 */
export interface CatalogOutputConfig {
  /** 框架标识，与示例扫描根对齐 */
  framework: string
  /** 该框架的组件 catalog 目录（每个组件一个子目录） */
  catalogDir: string
  /** 组件数据文件名（如 react.gen.json） */
  catalogFile: string
  /** 生成的 zod schema JSON 输出路径 */
  schemaPath: string
  /** 覆盖层 YAML 首行的 schema 编辑器提示指令 */
  schemaDirective: string
  /** 校验报错中的仓库根相对前缀 */
  reportRoot: string
  /** 框架级共享覆盖层 YAML 所在目录（`overrides.<lang>.yaml`） */
  frameworkOverridesDir: string
  /** 生成的框架级 overrides schema JSON 输出路径 */
  frameworkSchemaPath: string
  /** 框架级共享覆盖层 YAML 首行的 schema 编辑器提示指令 */
  frameworkSchemaDirective: string
  /** 框架级共享覆盖层校验报错中的仓库根相对前缀 */
  frameworkReportRoot: string
  /** 该框架的示例扫描根，供 example texts 校验按配置扫描 */
  exampleRoots: readonly { directory: string; framework: string }[]
  /** 非组件域的公开面输出（hooks/utils 等）：按域聚合单 JSON */
  domainApis?: readonly DomainApiConfig[]
}

/** 非组件域（hooks/utils）的数据输出配置。 */
export interface DomainApiConfig {
  /** 域名（产物子目录名，如 hooks / utils） */
  name: string
  /** TypeDoc 根模块入口源文件（仓库相对 POSIX） */
  sourceFile: string
  /** TS 模块入口绝对路径（公开类型源码提取用） */
  tsEntry: string
  /** 产物 JSON 绝对路径 */
  outputPath: string
}

/** 解析组件 props 类型的结果：TS 类型符号 + 可对齐 typedoc 的公开导出名。 */
export interface ComponentPropsTypeRef {
  sym: TypeScriptSymbol
  names: string[]
}

/** 组件目录的 TypeScript 模块上下文（导出表、props 类型名、heritage 映射与 props 解析缓存）。 */
export interface TypeScriptModuleContext {
  checker: TypeScriptTypeChecker
  exports: TypeScriptSymbol[]
  byName: Map<string, TypeScriptSymbol>
  typeNamesBySym: Map<TypeScriptSymbol, string[]>
  heritageProps: Map<TypeScriptSymbol, TypeScriptSymbol>
}

/** TypeDoc 根模块：entryPoints 公共根变化时 name 可能含路径，sourceFile 用于按来源识别域/组件。 */
export interface TypedocRootModule {
  name: string
  sourceFile: string
  reflection: JSONOutput.DeclarationReflection
}

/** typedoc JSON 读取器的只读接口（具体 JSON 解析与缓存由 `typedoc/reader.ts` 的工厂实现）。 */
export interface TypedocReader {
  getRoot(): JSONOutput.ProjectReflection
  getModules(): TypedocRootModule[]
  resolveReflectionById(id: number): JSONOutput.SomeReflection | undefined
  findPropsReflection(modName: string, names: readonly string[]): JSONOutput.DeclarationReflection
  findComponentReflection(modName: string, exportName: string): JSONOutput.DeclarationReflection
}
