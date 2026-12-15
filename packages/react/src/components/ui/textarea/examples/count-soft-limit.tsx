import { Textarea } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Textarea.Root className="w-72">
      <Textarea.Control>
        <Textarea.Textarea defaultValue="hello" />
        <Textarea.Count maxLength={4} />
      </Textarea.Control>
    </Textarea.Root>
  )
}
