import assert from 'node:assert/strict'
import test from 'node:test'

import type { JSONOutput } from 'typedoc'

import { normalizeDefaultValue, readComment } from './comment.ts'

function reflection(comment?: unknown, signatures?: unknown[]): JSONOutput.DeclarationReflection {
  return {
    id: 1,
    name: 'Alpha',
    variant: 'declaration',
    kind: 256,
    ...(comment !== undefined ? { comment } : {}),
    ...(signatures !== undefined ? { signatures } : {}),
  } as unknown as JSONOutput.DeclarationReflection
}

test('normalizeDefaultValue strips fences and equal-length backtick runs', () => {
  assert.equal(normalizeDefaultValue('```ts\nconst x = 1\n```'), 'const x = 1')
  assert.equal(normalizeDefaultValue('`sm`'), 'sm')
  const open = '$' + '{'
  const expected = `(p) => ${open}p.value} ${open}p.unit}`
  assert.equal(normalizeDefaultValue(`\`\` ${expected} \`\``), expected)
  assert.equal(normalizeDefaultValue('`a``'), '`a``')
  assert.equal(normalizeDefaultValue('  '), undefined)
  assert.equal(normalizeDefaultValue('`   `'), undefined)
})

test('readComment decodes summary, block tags and function signature fallback', () => {
  const full = readComment(
    reflection({
      summary: [{ kind: 'text', text: ' 主要说明 ' }],
      blockTags: [
        { tag: '@deprecated', content: [{ kind: 'text', text: ' 不再推荐 ' }] },
        { tag: '@since', content: [{ kind: 'text', text: '1.2.0' }] },
        { tag: '@defaultValue', content: [{ kind: 'text', text: '`sm`' }] },
        { tag: '@element', content: [{ kind: 'text', text: 'div' }] },
      ],
    }),
  )
  assert.deepEqual(full, {
    description: '主要说明',
    deprecated: '不再推荐',
    since: '1.2.0',
    default: 'sm',
    element: 'div',
  })

  const fromSignature = readComment(
    reflection({}, [
      {
        comment: {
          summary: [{ kind: 'text', text: '签名说明' }],
          blockTags: [{ tag: '@element', content: [{ kind: 'text', text: 'span' }] }],
        },
      },
    ]),
  )
  assert.equal(fromSignature.description, '签名说明')
  assert.equal(fromSignature.element, 'span')

  const empty = readComment(reflection())
  assert.deepEqual(empty, {
    description: '',
    deprecated: undefined,
    since: undefined,
    default: undefined,
    element: undefined,
  })
})
