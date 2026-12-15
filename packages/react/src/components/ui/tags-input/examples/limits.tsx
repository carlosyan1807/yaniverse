import type { TagsInputProps } from '@yaniverse/react/components'
import { TagsInput, TagsInputContext } from '@yaniverse/react/components'

export default function Example(props: TagsInputProps) {
  return (
    <TagsInput {...props} defaultValue={['React', 'Vue']} max={3}>
      <TagsInput.Label>技术标签（最多 3 个）</TagsInput.Label>
      <TagsInput.Control>
        <TagsInputContext>
          {(api) =>
            api.value.map((tag, index) => (
              <TagsInput.Item key={tag} index={index} value={tag}>
                <TagsInput.ItemPreview>
                  <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                  <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                </TagsInput.ItemPreview>
              </TagsInput.Item>
            ))
          }
        </TagsInputContext>
        <TagsInput.Input placeholder="输入后回车" />
      </TagsInput.Control>
    </TagsInput>
  )
}
