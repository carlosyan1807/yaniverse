import { Fragment } from 'react'

import type { InputProps } from '@yaniverse/react/components'
import { Input } from '@yaniverse/react/components'

import { StorySection } from '#/stories/components/index.ts'

import { variantOptions } from './shared.tsx'

export default function Example(props: InputProps) {
  return (
    <div className="grid grid-cols-2 items-start gap-6">
      <StorySection description="disabled / invalid / readOnly / required" className="w-64">
        {variantOptions.map((variant) => (
          <Fragment key={variant}>
            <Input {...props} variant={variant} disabled placeholder={`禁用 variant:${variant}`} />
            <Input {...props} variant={variant} invalid placeholder={`无效 variant:${variant}`} />
            <Input
              {...props}
              variant={variant}
              readOnly
              defaultValue="只读值"
              placeholder={`只读 variant:${variant}`}
            />
            <Input {...props} variant={variant} required label={`必填 variant:${variant}`} />
          </Fragment>
        ))}
      </StorySection>
      <StorySection description="readOnly 禁清空（改值）不禁复制（读行为）" className="w-64">
        <Input {...props} readOnly defaultValue="yaniverse" copyable clearable />
      </StorySection>
    </div>
  )
}
