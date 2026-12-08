import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'components/index': 'src/components/index.ts',
    'hooks/index': 'src/hooks/index.ts',
    'hooks/factory/index': 'src/hooks/factory/index.ts',
    'utils/index': 'src/utils/index.ts',
    'providers/index': 'src/providers/index.ts',
    'providers/config/index': 'src/providers/config/index.ts',
  },
  unbundle: true,
  root: 'src',
  outDir: 'dist',
  format: 'esm',
  dts: true,
  sourcemap: true,
  target: 'es2022',
  outExtensions: () => ({ js: '.js' }),
  treeshake: true,
  clean: true,
  deps: {
    neverBundle: ['react', 'react-dom', 'react/jsx-runtime', /^@ark-ui\//, /^@yaniverse\//, /^@tanstack\//],
  },
})
