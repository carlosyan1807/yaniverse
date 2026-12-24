import assert from 'node:assert/strict'
import test from 'node:test'

import { compareText, sortUnionMembers } from '#/lib/order.ts'

test('compareText compares code points without locale', () => {
  assert.equal(compareText('A', 'a'), -1)
  assert.equal(compareText('a', 'b'), -1)
  assert.equal(compareText('same', 'same'), 0)
})

test('sortUnionMembers sorts literals, numeric literals and tail values deterministically', () => {
  assert.deepEqual(sortUnionMembers(["'sm'", "'md'", "'lg'"]), ["'lg'", "'md'", "'sm'"])
  assert.deepEqual(sortUnionMembers(['10', '2', '1']), ['1', '2', '10'])
  assert.deepEqual(sortUnionMembers(['undefined', 'string', 'null']), ['string', 'null', 'undefined'])
  assert.deepEqual(sortUnionMembers(['true', 'boolean', 'false', 'string']), ['boolean', 'false', 'string', 'true'])
})
