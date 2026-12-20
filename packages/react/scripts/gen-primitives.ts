/**
 * primitives.ts / index.ts 生成器 —— 基于 @ark-ui/react d.ts 来源文件分类 + design recipe slots。
 *
 * 模板渲染与 Ark d.ts 解析在 scripts/lib/（render-primitives / render-index / ark-dts），
 * 本文件是入口：CLI 解析、design 桶加载、全景/卫生检查（--scaffold/--audit/--audit-exports）
 * 与逐组件主循环（校验 → 渲染 → biome 格式化 → 写盘）。
 *
 * 数据源三通道：
 * 1. Ark 子路径 index.d.ts —— 导出符号按来源文件机械分类（@zag-js/* 事件类型、use-* hooks、
 *    *-context 上下文、../collection 转发全部收；part 组件、anatomy、namespace 排除）
 * 2. design recipe 的 tv slots —— withContext/withProvider 映射与 Props 类型清单
 * 3. Ark anatomy d.ts —— parts 与 recipe slots 漂移校验
 *
 * 用法：tsx scripts/gen-primitives.ts [--check] [--scaffold] [--audit] [--audit-exports] [name...]
 *   --check    只对比不写入（产出基线审查用）
 *   --scaffold 全景清单：ark 交集注册表行 / custom 建议 / 未封装接入候选
 *   --audit    卫生检查：Ark 与 custom 撞名、ark 条目 recipe 缺失
 *   --audit-exports 未收编符号清单：part 形态之外的 ark 导出（升级后看 delta，不看文档）
 *   name...    指定组件；缺省全量处理注册表 form=ark 条目
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import {
  classifyExports,
  hasDomRootProvider,
  hasRootTranslations,
  isNonRootProviderExport,
  moduleExportOf,
  parseArkExports,
  providerPartKey,
} from './lib/ark-dts.ts'
import { checkPartElements } from './lib/part-elements.ts'
import { detectComposites, renderIndex } from './lib/render-index.ts'
import type { TranslationsModule } from './lib/render-primitives.ts'
import { renderPrimitives } from './lib/render-primitives.ts'
import { fail, info, ok, warn } from './lib/report.ts'
import { kebabToCamel, kebabToPascal } from './lib/strings.ts'
import { REGISTRY } from './primitives-registry.ts'

const ROOT = path.resolve(import.meta.dirname, '../../..')
const args = process.argv.slice(2)
const checkMode = args.includes('--check')
const targets = args.filter((a) => !a.startsWith('--'))

const requireFromReact = createRequire(path.join(ROOT, 'packages/react/package.json'))
const arkPkgPath = requireFromReact.resolve('@ark-ui/react/package.json')
const arkDist = path.join(path.dirname(arkPkgPath), 'dist')

const designUrl = pathToFileURL(path.join(ROOT, 'packages/design/src/recipes/index.ts')).href
const design = (await import(designUrl)) as Record<string, unknown>

// --scaffold / --audit / --audit-exports：全景清单与卫生检查（不生成，处理后退出）
if (args.includes('--scaffold') || args.includes('--audit') || args.includes('--audit-exports')) {
  const uiDir = path.join(ROOT, 'packages/react/src/components/ui')
  const mine = fs.readdirSync(uiDir).filter((d) => fs.statSync(path.join(uiDir, d)).isDirectory())
  const arkComponentsDir = path.join(arkDist, 'components')
  const ark = fs
    .readdirSync(arkComponentsDir)
    .filter((d) => fs.existsSync(path.join(arkComponentsDir, d, `${d}.anatomy.js`)))
  const intersection = mine.filter((x) => ark.includes(x)).sort()
  const unimplemented = ark.filter((x) => !mine.includes(x)).sort()
  const custom = mine.filter((x) => !ark.includes(x)).sort()
  if (args.includes('--scaffold')) {
    console.log(`// Ark 行为组件 ${ark.length} 个；双方交集（ark 形态）注册表行如下`)
    for (const name of intersection) {
      const entry = REGISTRY.find((c) => c.name === name)
      const recipeName = entry?.recipe ?? `${kebabToPascal(name)}Recipe`
      const flags = [
        entry?.form === 'ark' ? '' : ' // ⚠️ 非 ark 形态或未注册',
        entry?.recipe && typeof design[entry.recipe] === 'function' ? '' : ' // ⚠️ design 无 recipe',
      ]
        .filter(Boolean)
        .join('')
      console.log(`  { name: '${name}', form: 'ark', recipe: '${recipeName}' },${flags}`)
    }
    console.log(`// 仅我们有（custom 建议）: ${custom.join(', ')}`)
    console.log(`// 仅 Ark 有（未封装，接入候选）: ${unimplemented.join(', ')}`)
  }
  if (args.includes('--audit')) {
    const clashes = intersection.filter((n) => REGISTRY.find((c) => c.name === n)?.form !== 'ark')
    if (clashes.length > 0) {
      warn(`撞名：Ark 组件与我们的非 ark 条目同名，需决策迁移或保持: ${clashes.join(', ')}`)
    } else {
      console.log('// 撞名检查：无')
    }
    const missingRecipes = REGISTRY.filter(
      (c) => c.form === 'ark' && (!c.recipe || typeof design[c.recipe] !== 'function'),
    )
    if (missingRecipes.length > 0) {
      warn(`ark 条目 recipe 缺失: ${missingRecipes.map((c) => `${c.name}(${c.recipe ?? '未声明'})`).join(', ')}`)
    } else {
      console.log('// recipe 检查：无缺失')
    }
    console.log(`// 未封装（接入候选）: ${unimplemented.join(', ')}`)
    console.log(
      `--audit 完成: Ark ${ark.length} / 交集 ${intersection.length} / custom ${custom.length} / 未封装 ${unimplemented.length}`,
    )
  }
  // --audit-exports：ark 侧机械权威对账（设计见 toast 收编讨论：文档/changelog 不可信，d.ts + runtime 才是）。
  // 逐 ark 条目列出未被收编的非部件符号：part *Props/*BaseProps 与 Hidden* 视为已解释（自派生/父封装）；
  // 命中项 = 待决策（收编进 keepExtra/customParts/omit，或确认忽略）。只读不写。
  if (args.includes('--audit-exports')) {
    let gapCount = 0
    for (const comp of REGISTRY.filter((c) => c.form === 'ark')) {
      const arkExports = parseArkExports(arkDist, comp.name)
      const { keep, partValueNames } = classifyExports(comp, arkExports)
      for (const raw of comp.keepExtra ?? []) {
        const mm = raw.match(/^(type )?([\w$]+)$/)
        if (mm?.[2] && !keep.some((e) => e.name === mm[2])) {
          keep.push({ name: mm[2], isType: Boolean(mm[1]), from: `@ark-ui/react/${comp.name}` })
        }
      }
      const PascalName = kebabToPascal(comp.name)
      const arkModule = createRequire(arkPkgPath)(`@ark-ui/react/${comp.name}`) as Record<string, unknown>
      const arkNamespace = arkModule[PascalName] as Record<string, unknown> | undefined
      const shortParts = arkNamespace
        ? Object.keys(arkNamespace).filter(
            (k) =>
              k[0] === k.charAt(0).toUpperCase() &&
              k !== 'Context' &&
              !k.endsWith('Context') &&
              k !== 'RootProvider' &&
              !k.endsWith('Provider') &&
              k !== PascalName,
          )
        : []
      const partTypes = new Set(shortParts.flatMap((p) => [`${PascalName}${p}Props`, `${PascalName}${p}BaseProps`]))
      // tabs 特例：anatomy 用单数前缀（TabTriggerProps 而非 TabsTriggerProps），双拼写都认
      const singularTypes = new Set(
        shortParts.flatMap((p) => [
          `${PascalName.replace(/s$/, '')}${p}Props`,
          `${PascalName.replace(/s$/, '')}${p}BaseProps`,
        ]),
      )
      // provider 结构件（withRootProvider 通道，RootProvider 另有结构性排除）：永不进公共面，无需决策
      const isProviderType = (n: string) => /Provider(Base)?Props$/.test(n)
      const keptNames = new Set(keep.map((e) => e.name))
      const unexplainedTypes = arkExports
        .filter(
          (e) =>
            e.isType &&
            !keptNames.has(e.name) &&
            !partTypes.has(e.name) &&
            !singularTypes.has(e.name) &&
            // collection 内部件（RootComponent 由泛型恢复模板消化，不进公共面）
            !/Root(Provider)?Component$/.test(e.name) &&
            !isProviderType(e.name) &&
            !/Hidden(?:Input|Select)/i.test(e.name) &&
            !e.name.endsWith('RootComponentProps'),
        )
        .map((e) => `${e.name} (${e.from})`)
      const runtimeKeys = Object.keys(arkModule)
      const unaccounted = runtimeKeys.filter(
        (k) =>
          !keep.some((e) => !e.isType && e.name === k) &&
          k !== PascalName &&
          k !== `${PascalName.charAt(0).toLowerCase() + PascalName.slice(1)}Anatomy` &&
          !partValueNames.includes(k),
      )
      if (unexplainedTypes.length > 0 || unaccounted.length > 0) {
        gapCount++
        console.log(`△ ${comp.name}:`)
        for (const t of unexplainedTypes) console.log(`    type ${t}`)
        for (const v of unaccounted) console.log(`    value ${v}`)
      }
    }
    console.log(
      gapCount === 0 ? '--audit-exports 完成：零未收编符号' : `--audit-exports 完成：${gapCount} 个组件有待决策项`,
    )
  }
  process.exit(0)
}
const queue = targets.length > 0 ? targets : REGISTRY.filter((c) => c.form === 'ark').map((c) => c.name)
let diffCount = 0
let errorCount = 0
for (const name of queue) {
  const comp = REGISTRY.find((c) => c.name === name)
  if (!comp) {
    fail(`${name}: 注册表无此组件`)
    continue
  }
  if (comp.form !== 'ark') {
    console.log(`- ${name}: form=${comp.form}，跳过生成`)
    continue
  }
  if (!comp.recipe || typeof design[comp.recipe] !== 'function') {
    fail(`${name}: recipe ${comp.recipe} 在 design 桶中不存在`)
    continue
  }

  // as 类型描述 recipe 对象运行时形状：slots 是 tv 挂在 recipe 上的字段（外部事实，沿用 tv 名词）；
  // 局部变量 parts 取仓库语义，即 slots 键过滤 tv 注入 base 后的 part 名
  const recipe = design[comp.recipe] as { slots?: Record<string, unknown>; variantKeys?: readonly unknown[] }
  const parts = Object.keys(recipe.slots ?? {}).filter((s) => s !== 'base')
  // interface 发射门（0044）：无 variants 的 recipe 其 VariantProps 退化为 Record<string, unknown>，
  // styled 件 props 带索引签名，interface extends 报 TS2312——这类暂留 type，variants 补齐后自动转正
  const hasVariants = (recipe.variantKeys ?? []).length > 0
  const arkExports = parseArkExports(arkDist, comp.name)
  const { keep, contextMembers, hasRootProvider, rootComponentProps, partValueNames, warnings } = classifyExports(
    comp,
    arkExports,
  )
  // keepExtra：verbatim 打捞（与 audit-exports 内 twin 保持同步，改一处改两处）
  for (const raw of comp.keepExtra ?? []) {
    const m = raw.match(/^(type )?([\w$]+)$/)
    const isType = Boolean(m?.[1])
    const extraName = m?.[2] ?? raw
    const hit = arkExports.find((e) => e.name === extraName)
    if (!hit) {
      errorCount++
      fail(`${name}: keepExtra ${extraName} 在 Ark 导出中不存在（改名/删除即硬错）`)
      continue
    }
    if (hit.isType !== isType) {
      errorCount++
      fail(`${name}: keepExtra ${extraName} 的 type 前缀与 Ark 不符`)
      continue
    }
    if (!keep.some((e) => e.name === extraName)) {
      keep.push({ name: extraName, isType, from: `@ark-ui/react/${comp.name}` })
    }
  }
  for (const w of warnings) warn(`${name} ${w}`)
  if (rootComponentProps.length > 0 && !comp.collection) {
    warn(`${name} 存在 ${rootComponentProps.join(', ')} 但注册表未标 collection`)
  }
  // Ark 运行时事实：顶层导出（keep 对齐校验用）+ 命名空间 keys（part 包装权威源，与 d.ts 同一构建管线）。
  // part 集排除 Context/*Context（keep re-export 通道）、RootProvider/*Provider（withRootProvider 通道）、小写非组件键。
  const PascalName = kebabToPascal(comp.name)
  const arkModule = createRequire(arkPkgPath)(`@ark-ui/react/${comp.name}`) as Record<string, unknown>
  const arkNamespace = arkModule[PascalName] as Record<string, unknown> | undefined
  if (!arkNamespace) {
    fail(`${name}: Ark 命名空间 ${PascalName} 不存在`)
    continue
  }
  const runtimeKeys = Object.keys(arkModule)
  const unaccounted = runtimeKeys.filter(
    (k) =>
      !keep.some((e) => !e.isType && e.name === k) &&
      k !== PascalName &&
      k !== `${PascalName.charAt(0).toLowerCase() + PascalName.slice(1)}Anatomy` &&
      !partValueNames.includes(k),
  )
  if (unaccounted.length > 0) {
    warn(`${name}: 运行时值导出未被分类器覆盖: ${unaccounted.join(', ')}（正则解析可能遗漏）`)
  }
  const allParts = Object.keys(arkNamespace)
    .filter(
      (k) =>
        k[0] === k.charAt(0).toUpperCase() &&
        k !== 'Context' &&
        !k.endsWith('Context') &&
        k !== 'RootProvider' &&
        !k.endsWith('Provider') &&
        k !== PascalName,
    )
    .map((k) => k.charAt(0).toLowerCase() + k.slice(1))
  // 非视觉 part（Hidden* 类）：无样式需求，keep 纯转发 + renames 改名，不要求 recipe 槽
  // 视觉 part：recipe 槽必须全覆盖，缺失 = recipe 缺陷（空壳补键后重生成），错误阻断
  const visualParts = allParts.filter((p) => !/hidden(?:Input|Select)$/i.test(p))
  const missing = visualParts.filter((p) => !parts.includes(p))
  if (missing.length > 0) {
    errorCount++
    fail(`${name}: recipe 缺失槽（以 Ark 为准，空壳补键后重生成）: ${missing.join(', ')}`)
    continue
  }
  const dir = path.join(ROOT, 'packages/react/src/components/ui', name)
  const memberParts = [
    'root',
    ...(hasRootProvider ? ['rootProvider'] : []),
    ...visualParts.filter((s) => s !== 'root' && s !== 'rootProvider'),
  ]
  memberParts.push(...Object.keys(comp.customParts ?? {}).filter((s) => !memberParts.includes(s)))
  memberParts.push(...Object.keys(comp.providerComponents ?? {}).filter((s) => !memberParts.includes(s)))
  // 非普通成员面的公共 provider 额外件：providerComponents 复用的槽件 + 未声明映射的 raw provider 别名件
  const providerExtraParts = [
    ...new Set([
      ...Object.keys(comp.providerComponents ?? {}),
      ...keep
        .filter((e) => !e.isType && isNonRootProviderExport(e))
        .map((e) => providerPartKey(comp, e.name))
        .filter((part): part is string => part !== undefined),
    ]),
  ]
  for (const [part, slot] of Object.entries(comp.providerComponents ?? {})) {
    if (!parts.includes(slot)) {
      errorCount++
      fail(`${name}: providerComponents.${part} 指向不存在的 recipe 槽 ${slot}`)
    }
    if (!(kebabToPascal(part) in arkNamespace)) {
      errorCount++
      fail(`${name}: providerComponents.${part} 目标 ${PascalName}.${kebabToPascal(part)} 不在 Ark 命名空间`)
    }
  }
  for (const part of providerExtraParts) {
    if (!(kebabToPascal(part) in arkNamespace)) {
      errorCount++
      fail(`${name}: provider 额外件 ${part} 目标 ${PascalName}.${kebabToPascal(part)} 不在 Ark 命名空间`)
    }
  }
  for (const part of Object.keys(comp.customParts ?? {})) {
    const decl = comp.customParts?.[part]
    // binding/compositeOnly 形态无独立样式（前者走绑定目标槽，后者无样式槽），豁免 recipe 槽检查
    if (decl !== undefined && typeof decl === 'object') continue
    if (!parts.includes(part)) {
      warn(`${name}: customParts 声明的 ${part} 不在 recipe 槽中（占位件将无样式基类）`)
    }
  }
  const detected = detectComposites(comp, memberParts, dir)
  const partElementViolations = checkPartElements({
    component: comp,
    dir,
    memberParts,
    extraParts: providerExtraParts,
    tsxParts: new Set(Object.keys(detected.customParts)),
    requireRegistryElements: true,
  })
  for (const violation of partElementViolations) {
    errorCount++
    fail(`${name}/${violation.file}: [${violation.rule}] ${violation.detail}`)
  }
  // compositeOnly 悬空校验：无对应复合文件即硬错（index 换源引用悬空）
  for (const [part, decl] of Object.entries(comp.customParts ?? {})) {
    if (decl !== undefined && typeof decl === 'object' && !('binding' in decl) && !detected.customParts[part]) {
      errorCount++
      fail(`${name}: compositeOnly 槽 ${part} 无对应复合文件 ${name}-${part}.tsx`)
    }
  }
  // 复合封装输出扫描：JSX 标签引用的本组件材料 ↔ omit 声明双向对照 + Hidden* 待封装信号。
  // 扫描只校验不决策——公共面的单一数据源是注册表声明，实现源码漂移由报警暴露。
  const compositeRefs = [
    ...Object.values(detected.customParts),
    ...(detected.assignTarget ? [detected.assignTarget] : []),
  ]
  const compositeOutputs = new Set<string>()
  for (const ref of compositeRefs) {
    const file = path.join(dir, ref.from.replace('./', ''))
    if (!fs.existsSync(file)) continue
    const src = fs.readFileSync(file, 'utf8')
    for (const m of src.matchAll(/<([A-Z][\w$]*)/g)) compositeOutputs.add(m[1] ?? '')
  }
  const omittedPascal = new Set((comp.omit ?? []).map((s) => kebabToPascal(s)))
  const materialNames = new Set<string>(visualParts.map((s) => kebabToPascal(s)))
  const keepNames = new Set<string>()
  for (const e of keep) {
    if (!e.isType) {
      materialNames.add(moduleExportOf(comp, e.name) ?? e.name)
      keepNames.add(moduleExportOf(comp, e.name) ?? e.name)
    }
  }
  const memberPascal = new Set(memberParts.map((s) => kebabToPascal(s)))
  for (const out of compositeOutputs) {
    // Hidden* 家族由 keyPattern 无条件排除，无需 omit；keep 材料（Provider/Context 类 infra）非视觉封装目标，
    // 其余材料输出未声明才报警
    if (
      !materialNames.has(out) ||
      memberPascal.has(out) ||
      keepNames.has(out) ||
      omittedPascal.has(out) ||
      /Hidden(?:Input|Select)/.test(out)
    )
      continue
    warn(`${name}: 复合封装输出 ${out} 但未排除公共面（建议注册表 omit）`)
  }
  // recipe 空槽 = 纯占位（只为满足「视觉 part 必须有槽」的覆盖要求），无样式即无「过度排除」可言
  const isBlankSlot = (pascal: string) => {
    const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1)
    const slot = (recipe.slots as Record<string, unknown> | undefined)?.[camel]
    const text = Array.isArray(slot) ? slot.join(' ') : typeof slot === 'string' ? slot : ''
    return text.trim() === ''
  }
  for (const o of omittedPascal) {
    // RootProvider 属结构性排除（withRootProvider 通道，非复合输出），豁免输出对照
    if (o === 'RootProvider') continue
    if (!materialNames.has(o) || compositeOutputs.has(o) || isBlankSlot(o)) continue
    warn(`${name}: omit 声明的 ${o} 无任何复合封装输出（疑似过度排除）`)
  }
  const hiddenPart = ['hiddenInput', 'hiddenSelect'].find((p) => allParts.includes(p))
  if (hiddenPart && ![...compositeOutputs].some((n) => /Hidden(?:Input|Select)$/.test(n))) {
    info(`${name}: ${hiddenPart} 已从公共面排除，但尚无父封装内置输出（待父封装落地）`)
  }
  fs.mkdirSync(dir, { recursive: true })
  // 自动探测（root.js splitProps 白名单）|| 注册表补丁（直通型 Root 的源码无字面量）
  const hasTranslations = comp.rootTranslations === true || hasRootTranslations(arkDist, name)
  const pascalName = kebabToPascal(name)
  // 类型源双轨：ark 前缀化 re-export 了 IntlTranslations 就直取（不依赖 RootProps 形状）
  const intlTypeName = arkExports.some((e) => e.isType && e.name === `${pascalName}IntlTranslations`)
    ? `${pascalName}IntlTranslations`
    : undefined
  // translations.ts 存在即接入：约定文件（手写）+ 约定导出名（`<comp>Translations`），生成即覆盖引用
  const hasTranslationsFile = fs.existsSync(path.join(dir, 'translations.ts'))
  if (hasTranslationsFile && !hasTranslations) {
    errorCount++
    fail(`${name}: translations.ts 存在但 Ark Root 无 translations 通道（HOC 无注入点）`)
    continue
  }
  const translationsModule: TranslationsModule | undefined = hasTranslationsFile
    ? { section: kebabToCamel(name), fallback: `${kebabToCamel(name)}Translations` }
    : undefined
  // 命名自持：ark 前缀化的 `XxxIntlTranslations` 不进公共面（文案类型唯一出口是 `Translations`）。
  // 有 translations.ts 的组件仍在本模块局部 import 它作基类型（见 renderPrimitives）；
  // 未建表的组件（如 tour）同样退出 keep 面——需要时经 `RootProps['translations']` 取型。
  const publicKeep = keep.filter((e) => !(e.isType && e.name.endsWith('IntlTranslations')))
  const files = {
    'primitives.ts': renderPrimitives(
      comp,
      publicKeep,
      memberParts,
      hasRootProvider,
      hasDomRootProvider(arkDist, comp.name),
      new Set(visualParts),
      hasTranslations,
      hasVariants,
      intlTypeName,
      translationsModule,
    ),
    'index.ts': renderIndex(
      comp,
      publicKeep,
      visualParts,
      hasRootProvider,
      detected.customParts,
      detected.assignTarget,
      hasTranslations,
      contextMembers,
      translationsModule,
    ),
  }
  for (const [file, rawContent] of Object.entries(files)) {
    const target = path.join(dir, file)
    // biome check（含 assist/source/organizeImports 导出排序）而非仅 format——format 不执行 assist，IDE 会报 sort 提示
    const formatted = spawnSync('node_modules/.bin/biome', ['check', '--stdin-file-path', target, '--write'], {
      cwd: ROOT,
      encoding: 'utf8',
      input: rawContent,
    })
    // 格式化失败即硬停：曾以「回退原文」兜底，结果 biome 配置失效时把工具故障伪装成全量漂移
    // （未折行 import / 未排序导出与基线逐字节不等），并会把未格式化文本写回仓库。
    if (formatted.status !== 0) {
      const reason = (formatted.stderr ?? '').trim().split('\n').slice(0, 3).join(' / ')
      fail(`${name}/${file} biome 格式化失败（exit ${String(formatted.status)}）: ${reason}`)
      errorCount++
      continue
    }
    const content = formatted.stdout
    const existing = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : ''
    if (existing === content) {
      // 无变化一致确认（幂等噪音，有差异/错误自会报）
      // console.log(`  = ${name}/${file} 无变化`)
      continue
    }
    diffCount++
    if (checkMode) {
      console.log(`  Δ ${name}/${file} 有差异 (--check 未写入)`)
    } else {
      fs.writeFileSync(target, content)
      ok(`${name}/${file} 已生成`)
    }
  }
}
console.log(checkMode ? `\n--check 完成，${diffCount} 个文件有差异` : `\n生成完成，${diffCount} 个文件更新`)
if (errorCount > 0) process.exit(1)
