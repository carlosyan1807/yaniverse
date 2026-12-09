import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))

const packages = [
  { dir: 'packages/configs', name: '@yaniverse/configs' },
  { dir: 'packages/design', name: '@yaniverse/design' },
  { dir: 'packages/react', name: '@yaniverse/react' },
  { dir: 'packages/toolkit', name: '@yaniverse/toolkit' },
] as const

function exec(command: string, args: string[], stdio: 'inherit' | 'ignore' = 'inherit') {
  execFileSync(command, args, { cwd: root, stdio })
}

function tagExists(tag: string) {
  try {
    exec('git', ['rev-parse', '--verify', `refs/tags/${tag}`], 'ignore')
    return true
  } catch {
    return false
  }
}

function releaseNotes(dir: string, version: string) {
  const changelogPath = join(root, dir, 'CHANGELOG.md')
  if (!existsSync(changelogPath)) return null

  const lines = readFileSync(changelogPath, 'utf8').split(/\r?\n/)
  const start = lines.findIndex((line) => line.trim() === `## ${version}`)
  if (start === -1) return null

  const body: string[] = []
  for (let index = start + 1; index < lines.length; index++) {
    const line = lines[index]
    if (line === undefined) break
    if (/^##\s/.test(line)) break
    body.push(line)
  }

  return body.join('\n').trim() || null
}

const createdTags: string[] = []
const targets: { tag: string; dir: string; version: string }[] = []

for (const pkg of packages) {
  const manifest = JSON.parse(readFileSync(join(root, pkg.dir, 'package.json'), 'utf8')) as {
    name: string
    version: string
    private?: boolean
    publishConfig?: { directory?: string }
  }

  if (manifest.name !== pkg.name) {
    throw new Error(`包名不一致：${pkg.dir} 期望 ${pkg.name}，实际 ${manifest.name}`)
  }
  if (manifest.private) continue

  const tag = `${pkg.name}@${manifest.version}`
  targets.push({ tag, dir: pkg.dir, version: manifest.version })

  if (!tagExists(tag)) {
    exec('git', ['tag', '-a', tag, '-m', tag])
    createdTags.push(tag)
  }
}

if (createdTags.length > 0) {
  exec('git', ['push', 'origin', ...createdTags])
}

if (!process.env.GH_TOKEN && !process.env.GITHUB_TOKEN) {
  console.log('未设置 GH_TOKEN/GITHUB_TOKEN，跳过 GitHub Releases')
  process.exit(0)
}

const notesDir = mkdtempSync(join(tmpdir(), 'yaniverse-release-'))

try {
  for (const { tag, dir, version } of targets) {
    try {
      exec('gh', ['release', 'view', tag, '--json', 'tagName'], 'ignore')
      console.log(`release already exists: ${tag}`)
      continue
    } catch {
      // release 不存在，继续创建
    }

    const notes = releaseNotes(dir, version)
    const args = ['release', 'create', tag, '--title', tag]

    if (notes) {
      const notesPath = join(notesDir, `${tag.replaceAll('/', '-')}.md`)
      writeFileSync(notesPath, notes)
      args.push('--notes-file', notesPath)
    } else {
      args.push('--generate-notes')
    }

    exec('gh', args)
  }
} finally {
  rmSync(notesDir, { recursive: true, force: true })
}
