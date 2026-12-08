import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const releaseDir = join(root, '.release')
const packages = ['design', 'react', 'toolkit'] as const

const snapshots = new Map<string, string>()

try {
  for (const name of packages) {
    const manifestPath = join(root, 'packages', name, 'package.json')
    const distManifestPath = join(root, 'packages', name, 'dist', 'package.json')
    if (!existsSync(distManifestPath)) {
      throw new Error(`dist/package.json 不存在，请先执行 pnpm build：${distManifestPath}`)
    }

    const source = readFileSync(manifestPath, 'utf8')
    snapshots.set(manifestPath, source)

    const manifest = JSON.parse(source) as {
      publishConfig?: Record<string, unknown>
    }
    manifest.publishConfig = { ...(manifest.publishConfig ?? {}), directory: 'dist' }
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
  }

  rmSync(releaseDir, { recursive: true, force: true })
  execFileSync('pnpm', ['exec', 'changeset', 'pack', '--out-dir', '.release'], {
    cwd: root,
    stdio: 'inherit',
  })
} finally {
  for (const [manifestPath, source] of snapshots) {
    writeFileSync(manifestPath, source)
  }
}
