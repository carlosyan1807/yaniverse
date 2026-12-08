import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { treeViewRecipe } from '@yaniverse/design/recipes'

import { IconFile, IconFolder, IconFolderOpen } from '#/components/icons/index.ts'
import type { TreeViewNodeProps } from '#/components/index.ts'
import { Badge, createTreeCollection, ItemContent, SegmentGroup, TreeView } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(treeViewRecipe.variants.intent)
const variantOptions = getKeys(treeViewRecipe.variants.variant)
const indicatorFitOptions = getKeys(treeViewRecipe.variants.indicatorFit)
const roundedOptions = getKeys(treeViewRecipe.variants.rounded)

interface TreeNode {
  id: string
  name: string
  disabled?: boolean
  children?: TreeNode[]
}

const collection = createTreeCollection<TreeNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'node_modules',
        name: 'node_modules',
        children: [
          { id: 'node_modules/storybook', name: 'storybook' },
          { id: 'node_modules/tailwindcss', name: 'tailwindcss' },
          {
            id: 'node_modules/@types',
            name: '@types',
            children: [
              { id: 'node_modules/@types/react', name: 'react' },
              { id: 'node_modules/@types/react-dom', name: 'react-dom' },
            ],
          },
        ],
      },
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'src/app.tsx', name: 'app.tsx' },
          { id: 'src/index.ts', name: 'index.ts' },
        ],
      },
      { id: '.gitignore', name: '.gitignore', disabled: true },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
      { id: 'tsconfig.json', name: 'tsconfig.json' },
    ],
  },
})

const meta = {
  component: TreeView,
  parameters: { layout: 'centered' },
  args: { collection: collection },
} satisfies Meta<typeof TreeView<TreeNode>>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 标准行装配（ItemContent 范式）：branch = Trigger（开合）+ IC（内容）+ Indicator
 * （选中底）；leaf = IC + Indicator。IC 前区统一：checkbox 进 `before` 道（定宽列，
 * 缺道行自动补偿对齐），图标进 `leading` 饰件槽。
 */
function fileRow(
  { node, nodeState }: Parameters<TreeViewNodeProps<TreeNode>['render']>[0],
  opts?: { checkbox?: boolean; description?: boolean },
) {
  const icon = nodeState.expanded ? <IconFolderOpen /> : <IconFolder />
  const before = opts?.checkbox ? <TreeView.NodeCheckbox aria-label={`选择 ${node.name}`} /> : undefined
  const leading = nodeState.isBranch ? icon : <IconFile />
  const description = opts?.description ? node.id : undefined
  return nodeState.isBranch ? (
    <TreeView.BranchControl>
      <TreeView.NodeIndicator />
      <TreeView.BranchTrigger />
      <ItemContent before={before} leading={leading} description={description}>
        {node.name}
      </ItemContent>
    </TreeView.BranchControl>
  ) : (
    <TreeView.Item>
      <TreeView.NodeIndicator />
      <ItemContent before={before} leading={leading} description={description}>
        {node.name}
      </ItemContent>
    </TreeView.Item>
  )
}

/**
 * 异构行装配（裸 div 自理范式）：行内 badge + 行尾操作区。裸行不参与边道对齐——
 * 本故事全行同构故无错位；与 IC 行混排时错位是调用方责任（见 ItemContent 混排契约）。
 */
function actionRow({ node, nodeState }: Parameters<TreeViewNodeProps<TreeNode>['render']>[0]) {
  const icon = nodeState.isBranch ? nodeState.expanded ? <IconFolderOpen /> : <IconFolder /> : <IconFile />
  const body = (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{node.name}</span>
      {nodeState.isBranch && <Badge size="sm">dir</Badge>}
      <button type="button" aria-label={`更多操作 ${node.name}`} className="shrink-0 opacity-60 hover:opacity-100">
        …
      </button>
    </div>
  )
  return nodeState.isBranch ? (
    <TreeView.BranchControl>
      <TreeView.NodeIndicator />
      <TreeView.BranchTrigger />
      {body}
    </TreeView.BranchControl>
  ) : (
    <TreeView.Item>
      <TreeView.NodeIndicator />
      {body}
    </TreeView.Item>
  )
}

export const Default = {
  name: '基础用法',
  render: (args) => (
    <StorySection description="Trigger 行首开合 + Indicator 选中底（点选看底色）">
      <TreeView {...args} className="w-64 text-sm">
        <TreeView.Label>文件树</TreeView.Label>
        <TreeView.Tree>
          <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
        </TreeView.Tree>
      </TreeView>
    </StorySection>
  ),
} satisfies Story

export const Variant = {
  name: '变体',
  render: (args) => {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>('subtle')
    const [intent, setIntent] = useState<(typeof intentOptions)[number]>('neutral')
    const [indicatorFit, setIndicatorFit] = useState<(typeof indicatorFitOptions)[number]>('flush')
    const [rounded, setRounded] = useState<(typeof roundedOptions)[number]>('md')

    return (
      <StorySection description="variant/intent（点选看 Indicator 底色）">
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
          {...args}
          variant={variant}
          intent={intent}
          rounded={rounded}
          indicatorFit={indicatorFit}
          className="w-56">
          <TreeView.Tree>
            <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </TreeView.Tree>
        </TreeView>
      </StorySection>
    )
  },
} satisfies Story

export const Sizes = {
  name: '尺寸',
  render: (args) => (
    <div className="flex items-start gap-8">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <TreeView key={size} {...args} size={size} className="w-56">
          <TreeView.Label>{size}</TreeView.Label>
          <TreeView.Tree>
            <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </TreeView.Tree>
        </TreeView>
      ))}
    </div>
  ),
} satisfies Story

export const WithDescription = {
  name: '标题+描述',
  render: (args) => (
    <StorySection description="Title/Description 双行（描述 = 节点 id）">
      <TreeView {...args} className="w-72 text-sm">
        <TreeView.Label>文件树</TreeView.Label>
        <TreeView.Tree>
          <TreeView.Node
            indentGuide={<TreeView.BranchIndentGuide />}
            render={(p) => fileRow(p, { description: true })}
          />
        </TreeView.Tree>
      </TreeView>
    </StorySection>
  ),
} satisfies Story

export const CheckboxTree = {
  name: 'Checkbox树',
  render: (args) => (
    <TreeView {...args} className="w-64 text-sm" defaultCheckedValue={[]}>
      <TreeView.Label>文件树</TreeView.Label>
      <TreeView.Tree>
        <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={(p) => fileRow(p, { checkbox: true })} />
      </TreeView.Tree>
    </TreeView>
  ),
} satisfies Story

export const CustomRows = {
  name: '异构行（裸 div 自理）',
  render: (args) => (
    <StorySection description="行内 badge + 行尾操作区：裸 div 全自理，不参与边道对齐">
      <TreeView {...args} className="w-72 text-sm">
        <TreeView.Label>文件树</TreeView.Label>
        <TreeView.Tree>
          <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={actionRow} />
        </TreeView.Tree>
      </TreeView>
    </StorySection>
  ),
} satisfies Story

/**
 * 分区壳（div 三元组）+ `Node` 多节点入口（`nodeIds`）：静态 div 包住 collection 的任意
 * 子树集合——分区是渲染层组合（collection 无 group 概念），壳内放哪些子树由 nodeIds
 * 逐个提名，tree-view 永不「识别」分区。Group 三件已删（纯装饰，machine 零引用），
 * 故事用裸 div 示范（壳挂 role=group = role=tree 合法子级）。
 *
 * 验证点：
 * - div 壳零 machine 绑定（DOM 常驻、无开合态），aria-hidden
 *   引导线由替换件补齐（原 machine part 无 aria-hidden，a11y tree 露 generic）
 * - **每组多节点的路线 = `nodeIds` 数组一次提名 + render 只写一份**（N 棵子树共用
 *   递归分派；单成员仍可用 `nodeId` 单值语法糖）
 * - DOM 序 = 提名序（非 collection 序）；各区成员不重不漏 = DOM↔collection 1:1
 */
export const GroupedZones = {
  name: '分区壳（div + nodeIds）',
  render: () => (
    <TreeView collection={collection} className="w-64 text-sm">
      <TreeView.Label>文件树</TreeView.Label>
      <TreeView.Tree>
        {/* biome-ignore lint/a11y/useSemanticElements: role=tree 只认 treeitem/group 子级，fieldset 非法 */}
        <div role="group">
          <span>依赖目录</span>
          <div>
            <TreeView.Node nodeIds={['node_modules']} indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </div>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: 同上 */}
        <div role="group">
          <span>源码</span>
          <div>
            <TreeView.Node nodeId="src" indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </div>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: 同上 */}
        <div role="group">
          <span>根目录散件</span>
          <div>
            {/* 多节点：nodeIds 一次提名四棵叶子子树，render 只写一份 */}
            <TreeView.Node
              nodeIds={['.gitignore', 'package.json', 'readme.md', 'tsconfig.json']}
              indentGuide={<TreeView.BranchIndentGuide />}
              render={fileRow}
            />
          </div>
        </div>
      </TreeView.Tree>
    </TreeView>
  ),
} satisfies Story
