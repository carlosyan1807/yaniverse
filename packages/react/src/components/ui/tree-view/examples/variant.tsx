import { useState } from 'react'

import { treeViewRecipe } from '@yaniverse/design/recipes'
import type { TreeViewProps } from '@yaniverse/react/components'
import { SegmentGroup, TreeView } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

import type { TreeNode } from './shared.tsx'
import { fileRow } from './shared.tsx'

const intentOptions = getKeys(treeViewRecipe.variants.intent)
const variantOptions = getKeys(treeViewRecipe.variants.variant)
const indicatorFitOptions = getKeys(treeViewRecipe.variants.indicatorFit)
const roundedOptions = getKeys(treeViewRecipe.variants.rounded)

export default function Example(props: TreeViewProps<TreeNode>) {
  const [variant, setVariant] = useState<(typeof variantOptions)[number]>('subtle')
  const [intent, setIntent] = useState<(typeof intentOptions)[number]>('neutral')
  const [indicatorFit, setIndicatorFit] = useState<(typeof indicatorFitOptions)[number]>('flush')
  const [rounded, setRounded] = useState<(typeof roundedOptions)[number]>('md')

  return (
    <>
      <SegmentGroup
        value={variant}
        onValueChange={(e) => setVariant((e.value ?? 'subtle') as (typeof variantOptions)[number])}>
        <SegmentGroup.Label>variant</SegmentGroup.Label>
        <SegmentGroup.List>
          {variantOptions.map((option) => (
            <SegmentGroup.Item key={option} value={option}>
              <SegmentGroup.ItemText>{option}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>
      <SegmentGroup
        value={intent}
        onValueChange={(e) => setIntent((e.value ?? 'neutral') as (typeof intentOptions)[number])}>
        <SegmentGroup.Label>intent</SegmentGroup.Label>
        <SegmentGroup.List>
          {intentOptions.map((intent) => (
            <SegmentGroup.Item key={intent} value={intent}>
              <SegmentGroup.ItemText>{intent}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>
      <SegmentGroup
        value={rounded}
        onValueChange={(e) => setRounded((e.value ?? 'md') as (typeof roundedOptions)[number])}>
        <SegmentGroup.Label>rounded</SegmentGroup.Label>
        <SegmentGroup.List>
          {roundedOptions.map((option) => (
            <SegmentGroup.Item key={option} value={option}>
              <SegmentGroup.ItemText>{option}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>
      <SegmentGroup
        value={indicatorFit}
        onValueChange={(e) => setIndicatorFit((e.value ?? 'flush') as (typeof indicatorFitOptions)[number])}>
        <SegmentGroup.Label>indicatorFit</SegmentGroup.Label>
        <SegmentGroup.List>
          {indicatorFitOptions.map((option) => (
            <SegmentGroup.Item key={option} value={option}>
              <SegmentGroup.ItemText>{option}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>
      变体预览：
      <TreeView
        {...props}
        variant={variant}
        intent={intent}
        rounded={rounded}
        indicatorFit={indicatorFit}
        className="w-56">
        <TreeView.Tree>
          <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
        </TreeView.Tree>
      </TreeView>
    </>
  )
}
