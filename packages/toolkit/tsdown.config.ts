import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'browser/index': 'src/browser/index.ts',
    'error/index': 'src/error/index.ts',
    'format/index': 'src/format/index.ts',
    'function/index': 'src/function/index.ts',
    'math/index': 'src/math/index.ts',
    'object/index': 'src/object/index.ts',
    'predicate/index': 'src/predicate/index.ts',
    'random/index': 'src/random/index.ts',
    'string/index': 'src/string/index.ts',
  },
  unbundle: true,
  root: 'src',
  outDir: 'dist',
  clean: true,
  dts: true,
  sourcemap: true,
  format: 'esm',
  target: 'es2022',
  treeshake: true,
  outExtensions: () => ({ js: '.js' }),
  deps: {
    neverBundle: ['cookie-es'],
  },
})
