import type { InputProps } from '@yaniverse/react/components'
import { IconSearch, IconUser, Input, InputGroup } from '@yaniverse/react/components'

import { StorySection } from '#/stories/components/index.ts'

export default function Example(props: InputProps) {
  return (
    <div className="grid grid-cols-2 items-start gap-6">
      <StorySection description="文本 addon 前后缀（域名 / 金额），组内 invalid 染色走 host 反查">
        <InputGroup>
          <InputGroup.Addon>
            <span>https://</span>
          </InputGroup.Addon>
          <Input {...props} placeholder="yoursite" />
          <InputGroup.Addon align="inline-end">
            <span>.com</span>
          </InputGroup.Addon>
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon>
            <span>$</span>
          </InputGroup.Addon>
          <Input {...props} invalid placeholder="0.00" />
          <InputGroup.Addon align="inline-end">
            <span>CNY</span>
          </InputGroup.Addon>
        </InputGroup>
      </StorySection>
      <StorySection description="触发器并组（clear/copy 与 icon addon 同框）+ 禁用组">
        <InputGroup>
          <InputGroup.Addon>
            <IconSearch />
          </InputGroup.Addon>
          <Input {...props} defaultValue="yaniverse" clearable copyable placeholder="搜索内容" />
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon>
            <span>https://</span>
          </InputGroup.Addon>
          <Input {...props} disabled placeholder="已停用域" />
          <InputGroup.Addon align="inline-end">
            <span>.com</span>
          </InputGroup.Addon>
        </InputGroup>
      </StorySection>
      <StorySection description="block-start 说明位（组内上下 append，多轴 addon）">
        <InputGroup>
          <InputGroup.Addon align="block-start">
            <span>账号 ID（系统生成）</span>
          </InputGroup.Addon>
          <Input {...props} readOnly defaultValue="usr_9f27ac41" copyable placeholder="只读回显" />
        </InputGroup>
        <InputGroup>
          <InputGroup.Addon align="block-start">
            <span>访问令牌</span>
          </InputGroup.Addon>
          <Input {...props} copyable placeholder="暂无令牌" />
        </InputGroup>
      </StorySection>
      <StorySection description="组内误传 label 时静默不入渲染树（组内 label 语义归外层）" className="w-64">
        <InputGroup>
          <InputGroup.Addon>
            <IconUser />
          </InputGroup.Addon>
          <Input label="组内让位" placeholder="无标签行" {...props} />
        </InputGroup>
      </StorySection>
    </div>
  )
}
