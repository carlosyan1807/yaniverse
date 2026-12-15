import { Button } from '@yaniverse/react/components'

import { ConfigProvider } from '#/providers/config/index.ts'

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="raised">Silent by default</Button>
      <Button variant="raised" ripple>
        Explicit on
      </Button>
      <ConfigProvider value={{ button: { ripple: true } }}>
        <Button variant="raised">Global on</Button>
      </ConfigProvider>
    </div>
  )
}
