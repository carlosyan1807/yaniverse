import type { Plugin } from '@commitlint/types'

const EMOJI_BY_TYPE = {
  feat: '✨',
  fix: '🐛',
  docs: '📝',
  style: '💄',
  refactor: '♻️',
  perf: '⚡️',
  test: '✅',
  init: '🎉',
  build: '📦️',
  ci: '👷',
  chore: '🔧',
  wip: '🚧',
  release: '🔖',
  revert: '⏪️',
  merge: '🔀',
}

const SCOPES = ['react', 'design', 'toolkit', 'configs', 'docs', 'storybook', 'root', 'deps', 'release', 'ci']

type CommitType = keyof typeof EMOJI_BY_TYPE

const isCommitType = (value: string): value is CommitType => Object.hasOwn(EMOJI_BY_TYPE, value)

const stripVS16 = (value: string) => value.replace(/\uFE0F/g, '')

const headerPattern = /^(\p{Extended_Pictographic}\uFE0F?)\s+([a-z]+)(?:\(([^()]+)\))?!?:\s+(.+)$/u

const emojiTypePlugin: Plugin = {
  rules: {
    'emoji-type-match': ({ emoji, type }) => {
      if (!emoji || !type) {
        return [false, '提交头必须是「<emoji> <type>[(scope)]: <subject>」']
      }

      if (!isCommitType(type)) {
        return [false, `未知 type「${type}」，可用：${Object.keys(EMOJI_BY_TYPE).join(' / ')}`]
      }

      const expected = EMOJI_BY_TYPE[type]

      if (stripVS16(emoji) !== stripVS16(expected)) {
        return [false, `type「${type}」必须配「${expected}」，当前是「${emoji}」`]
      }

      return [true]
    },
  },
}

export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [emojiTypePlugin],
  parserPreset: {
    parserOpts: {
      headerPattern,
      headerCorrespondence: ['emoji', 'type', 'scope', 'subject'],
      noteKeywords: ['BREAKING CHANGE', 'BREAKING-CHANGE'],
    },
  },
  rules: {
    'type-enum': [2, 'always', Object.keys(EMOJI_BY_TYPE)],
    'scope-enum': [2, 'always', SCOPES],
    'emoji-type-match': [2, 'always'],
    'header-max-length': [2, 'always', 100],
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never'],
  },
}
