import { Textarea } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Textarea.Root className="w-72" size="md" maxLength={200}>
      <Textarea.Label>备注</Textarea.Label>
      <Textarea.Control>
        <Textarea.Textarea rows={4} maxLength={200} defaultValue="组合形态" />
        <Textarea.CopyTrigger />
        <Textarea.Count />
      </Textarea.Control>
    </Textarea.Root>
  )
}
