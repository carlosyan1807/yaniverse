import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '../../..')
const requireFromReact = createRequire(path.join(ROOT, 'packages/react/package.json'))
const arkDist = path.join(path.dirname(requireFromReact.resolve('@ark-ui/react/package.json')), 'dist')
const UI_DIR = path.join(ROOT, 'packages/react/src/components/ui')

export type ComponentForm = 'ark' | 'custom'

/**
 * 组件形态从现有事实派生，不落注册表：
 * - Ark 包无同名组件 → `custom`；
 * - Ark 包有同名组件且尚未生成 primitives.ts → `ark`；
 * - 已有 primitives.ts 时，仅当它由生成器产出（导入 `@ark-ui/react/<name>`）才判 `ark`，
 *   否则保留为手写 custom——Ark 新增同名组件时由 audit 红灯，而不是静默翻转覆盖。
 */
export function componentFormOf(name: string): ComponentForm {
  if (!fs.existsSync(path.join(arkDist, 'components', name, `${name}.d.ts`))) return 'custom'
  const primitivesFile = path.join(UI_DIR, name, 'primitives.ts')
  if (!fs.existsSync(primitivesFile)) return 'ark'
  return fs.readFileSync(primitivesFile, 'utf8').includes(`from '@ark-ui/react/${name}'`) ? 'ark' : 'custom'
}
