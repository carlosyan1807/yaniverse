import type { TagsInputProps } from '@yaniverse/react/components'
import { TagsInput, TagsInputContext } from '@yaniverse/react/components'

export default function Example(props: TagsInputProps) {
  return (
    <>
      <TagsInput {...props} defaultValue={['React', 'Vue']} disabled>
        <TagsInput.Label>技术标签（禁用）</TagsInput.Label>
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
      <TagsInput {...props} defaultValue={['React', 'Vue']} invalid>
        <TagsInput.Label>技术标签（无效）</TagsInput.Label>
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
    </>
  )
}
