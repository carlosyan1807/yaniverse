import { Button } from '@yaniverse/react/components'

import { ConfigProvider } from '#/providers/config/index.ts'

export default function Example() {
  return (
    <ConfigProvider value={{ button: { ripple: false } }}>
      <div className="flex items-start gap-3">
        <Button>Follow global</Button>
        <Button ripple>Explicit on</Button>
      </div>
    </ConfigProvider>
  )
}
