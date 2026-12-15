import { breadcrumbRecipe } from '@yaniverse/design/recipes'
import type { BreadcrumbProps } from '@yaniverse/react/components'
import { Breadcrumb } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(breadcrumbRecipe.variants.variant)

export default function Example(props: BreadcrumbProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Breadcrumb key={variant} {...props} variant={variant}>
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
