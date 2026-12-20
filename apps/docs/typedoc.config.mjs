// @ts-check

import { OptionDefaults } from 'typedoc'

/** @type {Partial<import('typedoc').TypeDocOptions>} */
const config = {
  tsconfig: '../../packages/react/tsconfig.json',
  // entryPoints: ['../../packages/react/src/components/ui/*/index.ts'],
  entryPoints: [
    '../../packages/react/src/components/ui/avatar/index.ts',
    '../../packages/react/src/components/ui/button/index.ts',
    '../../packages/react/src/components/ui/chip/index.ts',
    '../../packages/react/src/components/ui/select/index.ts',
    '../../packages/react/src/components/ui/table/index.ts',
    '../../packages/react/src/components/ui/tabs/index.ts',
    '../../packages/react/src/components/ui/menu/index.ts',
    '../../packages/react/src/components/ui/switch/index.ts',
    '../../packages/react/src/components/ui/item-content/index.ts',
  ],
  outputs: [
    {
      name: 'json',
      path: './.cache/typedoc.gen.json',
    },
  ],
  plugin: ['./scripts/plugins/typedoc-plugin-strip-stdlib.mjs'],
  entryPointStrategy: 'resolve',
  // @element 是项目自定义 JSDoc block tag；注册后 TypeDoc 不再把它当未知标签。
  blockTags: [...OptionDefaults.blockTags, '@element'],
  excludePrivate: true,
  excludeProtected: true,
  excludeInternal: true,
  sort: ['source-order'],
  emit: 'docs',
  skipErrorChecking: true,
}

export default config
