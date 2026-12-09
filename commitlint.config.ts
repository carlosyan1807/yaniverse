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

const SCOPES = ['react', 'design', 'toolkit', 'configs', 'docs']

type CommitType = keyof typeof EMOJI_BY_TYPE

const isCommitType = (value: string): value is CommitType => Object.hasOwn(EMOJI_BY_TYPE, value)

const stripVS16 = (value: string) => value.replace(/\uFE0F/g, '')

const headerPattern = /^(\p{Extended_Pictographic}\uFE0F?)\s+([a-z]+)(?:\(([^()]+)\))?!?:\s+(.+)$/u

// subject 里出现这些符号，基本就是在列举或补充说明——要么拆提交，要么下沉 body。
// 只收强信号：顿号、分号、句末感叹/问号、全角括号。
// 逗号、冒号、半角括号不收——中文正文用全角，半角括号多出现在代码标识里（如 `useMemo()`）。
const ENUMERATION_CHARS = /[（）、；;！!？?]/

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
    'subject-no-enumeration': ({ subject }) => {
      if (!subject) {
        return [true]
      }

      const matched = subject.match(ENUMERATION_CHARS)

      if (!matched) {
        return [true]
      }

      return [false, `subject 里不要列举或补充说明（发现「${matched[0]}」）：要么拆提交，要么写进 body`]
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
    'subject-no-enumeration': [2, 'always'],
    'header-max-length': [2, 'always', 120],
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never'],
  },
}
