import { useState } from 'react'

import type { TagsInputProps } from '@yaniverse/react/components'
import { TagsInput, TagsInputContext } from '@yaniverse/react/components'

export default function Example(props: TagsInputProps) {
  const [value, setValue] = useState(['React', 'Vue'])
  return (
    <>
      <TagsInput {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <TagsInput.Label>技术标签</TagsInput.Label>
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
      <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
    </>
  )
}
