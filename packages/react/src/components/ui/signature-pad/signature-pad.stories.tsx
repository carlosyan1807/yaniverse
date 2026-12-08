import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { IconX } from '#/components/icons/index.ts'
import { Button, SignaturePad } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: SignaturePad,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof SignaturePad>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <SignaturePad {...args}>
      <SignaturePad.Label>请签名</SignaturePad.Label>
      <SignaturePad.Control className="h-48 w-96">
        <SignaturePad.Segment />
        <SignaturePad.ClearTrigger aria-label="清除">
          <IconX />
        </SignaturePad.ClearTrigger>
        <SignaturePad.Guide />
      </SignaturePad.Control>
    </SignaturePad>
  ),
} satisfies Story

/**
 * value（paths）需应用层受控接线：机器内 HiddenInput 特例未做，表单提交走受控 paths。
 */
export const Controlled = {
  name: '受控',
  render: (args) => {
    const [paths, setPaths] = useState<string[]>([])
    return (
      <StorySection description="paths + onDraw 外部持有笔迹（清空走外部按钮同链路）">
        <SignaturePad {...args} paths={paths} onDraw={(details) => setPaths(details.paths)}>
          <SignaturePad.Label>请签名</SignaturePad.Label>
          <SignaturePad.Control className="h-48 w-96">
            <SignaturePad.Segment />
            <SignaturePad.ClearTrigger aria-label="清除">
              <IconX />
            </SignaturePad.ClearTrigger>
            <SignaturePad.Guide />
          </SignaturePad.Control>
        </SignaturePad>
        <Button variant="subtle" intent="neutral" onClick={() => setPaths([])}>
          清空（{paths.length} 笔）
        </Button>
      </StorySection>
    )
  },
} satisfies Story

export const ImagePreview = {
  name: '落图预览',
  render: (args) => {
    const [imageUrl, setImageUrl] = useState('')
    return (
      <StorySection description="onDrawEnd 取 dataUrl 落图（提交前预览链路）">
        <SignaturePad
          {...args}
          onDrawEnd={(details) => {
            details.getDataUrl('image/png').then((url) => setImageUrl(url))
          }}>
          <SignaturePad.Label>请签名</SignaturePad.Label>
          <SignaturePad.Control className="h-48 w-96">
            <SignaturePad.Segment />
            <SignaturePad.ClearTrigger aria-label="清除">
              <IconX />
            </SignaturePad.ClearTrigger>
            <SignaturePad.Guide />
          </SignaturePad.Control>
        </SignaturePad>
        {imageUrl ? <img src={imageUrl} alt="签名落图" className="h-24 border border-seam" /> : null}
      </StorySection>
    )
  },
} satisfies Story
