import { breadcrumbRecipe } from '@yaniverse/design/recipes'
import type { BreadcrumbProps } from '@yaniverse/react/components'
import { Breadcrumb } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const appearanceOptions = getKeys(breadcrumbRecipe.variants.appearance)

export default function Example(props: BreadcrumbProps) {
  return (
    <>
      {appearanceOptions.map((appearance) => (
        <Breadcrumb key={appearance} {...props} appearance={appearance} variant="subtle">
          <Breadcrumb.Item>首页</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>分类</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
        </Breadcrumb>
      ))}
    </>
  )
}
