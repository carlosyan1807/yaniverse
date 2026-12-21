import fs from 'node:fs'
import path from 'node:path'

import { ARK_DIST, UI_DIR } from './shared.ts'

export type ComponentForm = 'ark' | 'custom'

/**
 * 组件形态从现有事实派生，不落注册表：
 * - Ark 包无同名组件 → `custom`；
 * - Ark 包有同名组件且尚未生成 primitives.ts → `ark`；
 * - 已有 primitives.ts 时，仅当它由生成器产出（导入 `@ark-ui/react/<name>`）才判 `ark`，
 *   否则保留为手写 custom——Ark 新增同名组件时由 audit 红灯，而不是静默翻转覆盖。
 */
export function componentFormOf(name: string): ComponentForm {
  if (!fs.existsSync(path.join(ARK_DIST, 'components', name, `${name}.d.ts`))) return 'custom'
  const primitivesFile = path.join(UI_DIR, name, 'primitives.ts')
  if (!fs.existsSync(primitivesFile)) return 'ark'
  return fs.readFileSync(primitivesFile, 'utf8').includes(`from '@ark-ui/react/${name}'`) ? 'ark' : 'custom'
}
