import assert from 'node:assert/strict'
import test from 'node:test'

import { reactFramework } from './react.ts'

test('react framework recognizes component values and public export names', () => {
  const isComponent = reactFramework.isComponentValue
  assert.equal(
    isComponent(() => null),
    true,
  )
  assert.equal(isComponent({ $$typeof: Symbol.for('react.forward_ref') }), true)
  assert.equal(isComponent({ $$typeof: Symbol.for('react.memo') }), true)
  assert.equal(isComponent({ $$typeof: Symbol.for('react.context') }), false)
  assert.equal(isComponent({ $$typeof: Symbol.for('react.provider') }), false)
  assert.equal(isComponent({ $$typeof: Symbol.for('react.consumer') }), false)
  assert.equal(isComponent({}), false)

  const isPublic = reactFramework.isPublicExportName
  const component = () => null
  assert.equal(isPublic('Button', component), true)
  assert.equal(isPublic('button', component), false)
  assert.equal(isPublic('useButton', component), false)
  assert.equal(isPublic('ButtonContext', component), false)
  assert.equal(isPublic('ButtonContext', { $$typeof: Symbol.for('react.context') }), false)
  assert.equal(isPublic('Helper', { not: 'a component' }), false)
})

test('react framework classifies declaration sources and deferred type names', () => {
  const classify = reactFramework.classifySource
  assert.equal(classify('/repo/packages/react/src/components/ui/button/button.tsx'), 'own')
  assert.equal(classify('/repo/node_modules/@ark-ui/react/dist/components/x.d.ts'), 'ark')
  assert.equal(classify('/repo/node_modules/@zag-js/button/dist/index.d.ts'), 'zag')
  assert.equal(classify('/repo/node_modules/react/index.d.ts'), undefined)

  const deferred = reactFramework.isDeferredTypeName
  assert.equal(deferred('UseButtonState'), true)
  assert.equal(deferred('ButtonContextProps'), true)
  assert.equal(deferred('ButtonContextTriggerProps'), false)
  assert.equal(deferred('ButtonProps'), false)
})
