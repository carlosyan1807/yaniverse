import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    'colors/index': 'src/colors/index.ts',
    'colors/scales': 'src/colors/scales-compact.gen.ts',
    'plugins/vite': 'src/plugins/vite.ts',
    'plugins/nitro': 'src/plugins/nitro.ts',
    'presets/index': 'src/presets/index.ts',
    'recipes/index': 'src/recipes/index.ts',
    styling: 'src/styling.ts',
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
  outExtensions: () => ({
    js: '.js',
  }),
  copy: [
    {
      from: 'src/styles/*.css',
      to: 'dist/styles',
    },
  ],
  deps: {
    neverBundle: ['vite', 'colorjs.io', 'bezier-easing', 'tailwind-variants', /^@yaniverse\//],
  },
})
