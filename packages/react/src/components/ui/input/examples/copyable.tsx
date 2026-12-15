import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

export default function Example(props: InputProps) {
  return (
    <>
      <Input {...props} />
      <Input.Root className="w-64">
        <Input.Control>
          <Input.Input defaultValue="yaniverse" />
          <Input.CopyTrigger>{(isCopied) => <span>{isCopied ? '✔️' : '📄'}</span>}</Input.CopyTrigger>
        </Input.Control>
      </Input.Root>
    </>
  )
}
