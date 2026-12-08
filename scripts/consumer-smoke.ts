/**
 * 消费者契约 smoke：从各包 `exports` 自动生成入口 import，不依赖具体组件/API。
 * 仅保留 `bg-primary` / `h-9` 作为 design token canary，其余只验证安装、类型、
 * SSR 模块加载、Vite 构建、React 单实例、use client 与 publint/attw。
 */

import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const keep = process.argv.includes('--keep')
const workDir = mkdtempSync(join(tmpdir(), 'yaniverse-consumer-'))
const appDir = join(workDir, 'app')
const packagesDir = join(workDir, 'packages')
const packageNames = ['toolkit', 'design', 'react'] as const

const run = (command: string, args: string[], cwd: string): string =>
  execFileSync(command, args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  })

const log = (message: string): void => {
  process.stdout.write(`[consumer-smoke] ${message}\n`)
}

const writeAppFile = (path: string, content: string): void => {
  const target = join(appDir, path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content)
}

try {
  mkdirSync(packagesDir, { recursive: true })
  mkdirSync(appDir, { recursive: true })

  for (const name of packageNames) {
    log(`build @yaniverse/${name}`)
    run('pnpm', ['--filter', `@yaniverse/${name}`, 'build'], root)
  }

  const tarballs = new Map<string, string>()
  const entryImports: string[] = []
  const browserEntryImports: string[] = []

  for (const name of packageNames) {
    const packageDir = join(root, 'packages', name)
    const distDir = join(packageDir, 'dist')
    if (!existsSync(distDir)) throw new Error(`dist 不存在：${distDir}`)

    run('pnpm', ['pack', '--pack-destination', packagesDir], distDir)

    const sourceManifest = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8')) as {
      name: string
      version: string
      exports?: Record<string, unknown>
    }
    const tarball = join(packagesDir, `yaniverse-${name}-${sourceManifest.version}.tgz`)
    if (!existsSync(tarball)) throw new Error(`tarball 不存在：${tarball}`)

    const listing = run('tar', ['-tzf', tarball], workDir)
    if (listing.split('\n').some((line) => line.startsWith('package/src/'))) {
      throw new Error(`tarball 包含 src/：${tarball}`)
    }

    const manifestText = run('tar', ['-xOzf', tarball, 'package/package.json'], workDir)
    if (manifestText.includes('workspace:') || manifestText.includes('"yaniverse": "./src')) {
      throw new Error(`tarball 含 workspace 协议或 yaniverse 源条件：${tarball}`)
    }
    tarballs.set(name, tarball)

    for (const key of Object.keys(sourceManifest.exports ?? {})) {
      if (key.endsWith('.css')) continue
      const suffix = key === '.' ? '' : key.slice(1)
      entryImports.push(`import '${sourceManifest.name}${suffix}'`)
      if (!key.startsWith('./plugins/')) {
        browserEntryImports.push(`import '${sourceManifest.name}${suffix}'`)
      }
    }
  }

  const appManifest = {
    name: 'yaniverse-consumer-free',
    private: true,
    type: 'module',
    scripts: {
      build: 'vite build',
      ssr: 'tsx src/ssr.tsx',
      typecheck: 'tsc --noEmit',
    },
    dependencies: {
      '@yaniverse/design': `file:${tarballs.get('design')}`,
      '@yaniverse/react': `file:${tarballs.get('react')}`,
      '@yaniverse/toolkit': `file:${tarballs.get('toolkit')}`,
      react: '19.3.1',
      'react-dom': '19.3.1',
    },
    devDependencies: {
      '@tailwindcss/vite': '^4.3.5',
      '@types/react': '^19.3.0',
      '@types/react-dom': '^19.3.0',
      '@vitejs/plugin-react': '^5.2.0',
      tailwindcss: '^4.3.5',
      tsx: '^4.23.15',
      typescript: '6.0.3',
      vite: '^8.4.1',
    },
  }

  writeAppFile('package.json', `${JSON.stringify(appManifest, null, 2)}\n`)
  writeAppFile(
    'tsconfig.json',
    `${JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['ES2022', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          moduleResolution: 'Bundler',
          allowImportingTsExtensions: true,
          jsx: 'react-jsx',
          strict: true,
          skipLibCheck: true,
          noEmit: true,
          types: ['vite/client'],
        },
        include: ['src'],
      },
      null,
      2,
    )}\n`,
  )
  writeAppFile(
    'vite.config.ts',
    `import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createDesignPlugin } from '@yaniverse/design/plugins/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    createDesignPlugin({ outputPath: 'src/design-theme.gen.css' }),
  ],
})
`,
  )
  writeAppFile(
    'index.html',
    `<!doctype html>
<html lang="zh-CN">
  <body>
    <div class="bg-primary h-9" data-consumer-smoke></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
`,
  )
  writeAppFile(
    'src/styles.css',
    `@import "tailwindcss";
@import "@yaniverse/design/styles.css";
@import "./design-theme.gen.css";
`,
  )
  writeAppFile('src/entries.ts', `${entryImports.join('\n')}\n`)
  writeAppFile('src/entries.browser.ts', `${browserEntryImports.join('\n')}\n`)
  writeAppFile('src/main.ts', `import './styles.css'\nimport './entries.browser.ts'\n`)
  writeAppFile(
    'src/ssr.tsx',
    `import './entries.ts'

import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const html = renderToString(createElement('div', { 'data-consumer-smoke': true }))

// biome-ignore lint/suspicious/noConsole: smoke test output
console.log('SSR_OK', html.length)
`,
  )

  writeFileSync(
    join(appDir, 'pnpm-workspace.yaml'),
    [
      'packages: []',
      'overrides:',
      ...packageNames.map((name) => `  '@yaniverse/${name}': 'file:${tarballs.get(name)}'`),
      '',
    ].join('\n'),
  )

  log('install tarballs')
  run('pnpm', ['install', '--ignore-scripts'], appDir)

  log('typecheck')
  run('pnpm', ['run', 'typecheck'], appDir)

  log('ssr')
  const ssrOutput = run('pnpm', ['run', 'ssr'], appDir)
  if (!ssrOutput.includes('SSR_OK')) throw new Error('SSR 输出缺少 SSR_OK')

  log('vite build')
  run('pnpm', ['run', 'build'], appDir)

  const assetsDir = join(appDir, 'dist/assets')
  const cssFile = readdirSync(assetsDir).find((file) => file.endsWith('.css'))
  if (!cssFile) throw new Error('构建产物缺少 CSS')
  const css = readFileSync(join(assetsDir, cssFile), 'utf8')
  if (!css.includes('.bg-primary') || !css.includes('.h-9')) {
    throw new Error('Tailwind 未产出 design recipe 类；检查 design plugin 与 @source')
  }

  const reactWhy = run('pnpm', ['why', 'react'], appDir)
  if (!reactWhy.includes('Found 1 version of react')) throw new Error('检测到多份 React')

  const reactDir = realpathSync(join(appDir, 'node_modules/@yaniverse/react'))
  const clientFiles = run('grep', ['-rl', '^"use client"', reactDir], workDir)
  if (clientFiles.trim() === '') throw new Error('tarball 未保留 use client')

  log('publint / attw')
  for (const name of packageNames) {
    const tarball = tarballs.get(name)
    if (!tarball) throw new Error(`缺少 tarball：${name}`)
    const extracted = join(workDir, 'extracted', name)
    mkdirSync(extracted, { recursive: true })
    run('tar', ['-xzf', tarball, '-C', extracted], workDir)
    const packageDir = join(extracted, 'package')
    run('pnpm', ['dlx', 'publint@0.3.25', '.'], packageDir)

    const attwArgs = ['dlx', '@arethetypeswrong/cli@0.18.5', '--profile', 'esm-only', '--pack', '.']
    if (name === 'design') attwArgs.push('--exclude-entrypoints', './styles.css')
    run('pnpm', attwArgs, packageDir)
  }

  log('PASS')
} catch (error) {
  const detail = error as { stdout?: string | Buffer; stderr?: string | Buffer }
  if (detail.stdout) process.stderr.write(String(detail.stdout))
  if (detail.stderr) process.stderr.write(String(detail.stderr))
  process.stderr.write(`[consumer-smoke] FAIL: ${String(error)}\n`)
  process.exitCode = 1
} finally {
  if (keep) {
    log(`workdir kept: ${workDir}`)
  } else {
    rmSync(workDir, { recursive: true, force: true })
  }
}
