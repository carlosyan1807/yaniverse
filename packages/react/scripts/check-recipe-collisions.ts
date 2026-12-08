import path from 'node:path'
import process from 'node:process'

import ts from 'typescript'

import { fail, info, ok, warn } from './lib/report.ts'
import { REGISTRY } from './primitives-registry.ts'

// 冲突登记的唯一数据源是注册表条目的 collisions 字段；此处展平还原旧配置的
// { component, interfaceName, keys, resolution, reason } 视图供本脚本对账使用
const recipeCollisions = REGISTRY.flatMap((comp) =>
  (comp.collisions ?? []).map((entry) => ({ component: comp.name, ...entry })),
)

type Collision = {
  file: string
  component: string
  interfaceName: string
  key: string
  variantBase: string
  arkBase: string
}

const root = process.cwd()
const configPath = ts.findConfigFile(root, ts.sys.fileExists, 'tsconfig.json')
if (!configPath) {
  fail('check-recipe-collisions: 未找到 tsconfig.json')
  process.exit(2)
}

const configFile = ts.readConfigFile(configPath, ts.sys.readFile)
if (configFile.error) {
  fail(ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n'))
  process.exit(2)
}

const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, path.dirname(configPath))
const program = ts.createProgram({ rootNames: parsed.fileNames, options: { ...parsed.options, noEmit: true } })
const checker = program.getTypeChecker()

const filters = parseFilters(process.argv.slice(2))
const collisions: Collision[] = []
const interfacesSeen = new Set<string>()

for (const sourceFile of program.getSourceFiles()) {
  if (sourceFile.isDeclarationFile) continue
  const normalized = sourceFile.fileName.replaceAll('\\', '/')
  if (!normalized.includes('/src/components/ui/')) continue
  visit(sourceFile)
}

function visit(node: ts.Node): void {
  if (ts.isInterfaceDeclaration(node)) {
    inspectInterface(node)
  }
  ts.forEachChild(node, visit)
}

function inspectInterface(node: ts.InterfaceDeclaration): void {
  const sourceFile = node.getSourceFile()
  const file = path.relative(root, sourceFile.fileName).replaceAll('\\', '/')
  const component = path.basename(path.dirname(file))
  const interfaceName = node.name.text

  if (filters.component && !filters.component.includes(component)) return
  if (filters.part && !filters.part.includes(interfaceName)) return

  const variantBases: ts.Type[] = []
  const variantBaseNames: string[] = []
  const arkProps = new Map<string, string>()

  for (const clause of node.heritageClauses ?? []) {
    for (const heritageType of clause.types) {
      const text = heritageType.expression.getText(sourceFile)
      if (/VariantProps\b/.test(text)) {
        variantBases.push(checker.getTypeAtLocation(heritageType))
        variantBaseNames.push(text)
        continue
      }
      if (/^With(PartChannels|ClassNames|Styles)$/.test(text)) continue
      // Omit/Pick 是组件层对自身 props 的再裁剪，不是 Ark props 来源；
      // 把它们计入会把「自身 variant 键」误报成冲突。
      if (/^(?:Omit|Pick)\b/.test(text)) continue
      const type = checker.getTypeAtLocation(heritageType)
      for (const property of type.getProperties()) {
        arkProps.set(property.getName(), heritageType.getText(sourceFile))
      }
    }
  }

  if (variantBases.length === 0) return

  const variantKeys = new Set<string>()
  for (const variantBase of variantBases) {
    for (const property of variantBase.getProperties()) {
      variantKeys.add(property.getName())
    }
  }

  for (const key of variantKeys) {
    const arkBase = arkProps.get(key)
    if (!arkBase) continue
    const id = `${file}:${interfaceName}:${key}`
    if (interfacesSeen.has(id)) continue
    interfacesSeen.add(id)
    collisions.push({
      file,
      component,
      interfaceName,
      key,
      variantBase: variantBaseNames.join(' | '),
      arkBase,
    })
  }
}

collisions.sort(
  (a, b) =>
    a.component.localeCompare(b.component) ||
    a.interfaceName.localeCompare(b.interfaceName) ||
    a.key.localeCompare(b.key),
)

const policyByKey = new Map(
  recipeCollisions.map((entry) => [`${entry.component}:${entry.interfaceName}:${entry.keys.join(',')}`, entry]),
)
const accepted = collisions.filter((collision) => {
  const entry = policyByKey.get(`${collision.component}:${collision.interfaceName}:${collision.key}`)
  return entry?.resolution === 'recipe'
})
const blocked = collisions.filter((collision) => {
  const entry = policyByKey.get(`${collision.component}:${collision.interfaceName}:${collision.key}`)
  return entry?.resolution === 'ark'
})
const unregistered = collisions.filter((collision) => {
  const entry = policyByKey.get(`${collision.component}:${collision.interfaceName}:${collision.key}`)
  return !entry
})
const failures = unregistered.length + blocked.length

if (process.argv.includes('--json')) {
  console.log(
    JSON.stringify({ collisions, accepted, blocked, unregistered, total: collisions.length, failures }, null, 2),
  )
} else if (collisions.length === 0) {
  ok('check-recipe-collisions: 无冲突')
} else {
  info(`check-recipe-collisions: 共 ${collisions.length} 处冲突`)
  const rows = collisions.map((c) => ({
    组件: c.component,
    interface: c.interfaceName,
    键: c.key,
    'Ark 来源基': c.arkBase,
    'variant 来源基': c.variantBase,
  }))
  console.table(rows)
  if (accepted.length > 0) info(`已按登记裁决（recipe 胜出）：${accepted.length} 处`)
  if (blocked.length > 0) warn(`已按登记驳回（须改 recipe 键名）：${blocked.length} 处`)
  if (unregistered.length > 0) warn(`未登记冲突：${unregistered.length} 处`)
  info('涉及文件：')
  for (const c of collisions) console.log(`  ${c.file}`)
}

function parseFilters(args: string[]): { component?: string[]; part?: string[] } {
  const result: { component?: string[]; part?: string[] } = {}
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]
    if (arg === '--component' || arg === '--part') {
      const value = args[i + 1]
      if (!value || value.startsWith('--')) {
        fail(`check-recipe-collisions: ${arg} 需要逗号分隔的值`)
        process.exit(2)
      }
      const key = arg === '--component' ? 'component' : 'part'
      result[key] = value
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
      i += 1
    }
  }
  return result
}

process.exitCode = failures > 0 ? 1 : 0
