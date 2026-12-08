import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import type { ImageCropperHandlePosition, ImageCropperRootProps } from '#/components/index.ts'
import { Button, ImageCropper } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: ImageCropper,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ImageCropper>

export default meta
type Story = StoryObj<typeof meta>

const demoSrc = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'

const handles: ImageCropperHandlePosition[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']

function Cropper(props: ImageCropperRootProps) {
  return (
    <ImageCropper {...props} className="w-[32rem]">
      <ImageCropper.Viewport className="h-72 w-full">
        <ImageCropper.Image src={demoSrc} alt="示例图片" />
        <ImageCropper.Selection>
          {handles.map((position) => (
            <ImageCropper.Handle key={position} position={position} />
          ))}
          <ImageCropper.Grid axis="horizontal" />
          <ImageCropper.Grid axis="vertical" />
        </ImageCropper.Selection>
      </ImageCropper.Viewport>
    </ImageCropper>
  )
}

export const Default = {
  name: '基础用法',
  render: (args) => <Cropper {...args} />,
} satisfies Story

const aspects = [
  { label: '16:9', value: 16 / 9 },
  { label: '1:1', value: 1 },
  { label: '9:16', value: 9 / 16 },
]

export const AspectRatio = {
  name: '宽高比',
  render: (args) => {
    const [aspectRatio, setAspectRatio] = useState(16 / 9)
    return (
      <StorySection description="aspectRatio 锁定选区比例（自由缩放缺省）">
        <StoryRow>
          {aspects.map((aspect) => (
            <Button
              key={aspect.label}
              variant={aspectRatio === aspect.value ? 'solid' : 'subtle'}
              intent="neutral"
              onClick={() => setAspectRatio(aspect.value)}>
              {aspect.label}
            </Button>
          ))}
        </StoryRow>
        <Cropper {...args} aspectRatio={aspectRatio} />
      </StorySection>
    )
  },
} satisfies Story

export const CircleCrop = {
  name: '圆形选区',
  render: (args) => (
    <StorySection description="cropShape=circle（头像类场景，选区呈圆）">
      <Cropper {...args} cropShape="circle" />
    </StorySection>
  ),
} satisfies Story

export const ControlledZoom = {
  name: '缩放受控',
  render: (args) => {
    const [zoom, setZoom] = useState(1)
    return (
      <StorySection description="zoom + onZoomChange 外部接管（min 0.5 / max 2 钳制）">
        <StoryRow>
          <Button variant="subtle" intent="neutral" onClick={() => setZoom((z) => z - 0.1)}>
            缩小
          </Button>
          <output className="text-sm text-ink-dim">{zoom.toFixed(1)}x</output>
          <Button variant="subtle" intent="neutral" onClick={() => setZoom((z) => z + 0.1)}>
            放大
          </Button>
        </StoryRow>
        <Cropper {...args} zoom={zoom} onZoomChange={(details) => setZoom(details.zoom)} minZoom={0.5} maxZoom={2} />
      </StorySection>
    )
  },
} satisfies Story

export const Transform = {
  name: '旋转翻转',
  render: (args) => {
    const [rotation, setRotation] = useState(0)
    const [flip, setFlip] = useState({ horizontal: false, vertical: false })
    return (
      <StorySection description="rotation ±90° / flip 双轴（受控态，输出当前值）">
        <StoryRow>
          <Button variant="subtle" intent="neutral" onClick={() => setRotation((r) => r - 90)}>
            左转
          </Button>
          <Button variant="subtle" intent="neutral" onClick={() => setRotation((r) => r + 90)}>
            右转
          </Button>
          <Button
            variant={flip.horizontal ? 'solid' : 'subtle'}
            intent="neutral"
            onClick={() => setFlip((f) => ({ ...f, horizontal: !f.horizontal }))}>
            水平翻转
          </Button>
          <Button
            variant={flip.vertical ? 'solid' : 'subtle'}
            intent="neutral"
            onClick={() => setFlip((f) => ({ ...f, vertical: !f.vertical }))}>
            垂直翻转
          </Button>
        </StoryRow>
        <Cropper
          {...args}
          rotation={rotation}
          onRotationChange={(details) => setRotation(details.rotation)}
          flip={flip}
          onFlipChange={(details) => setFlip(details.flip)}
        />
        <output className="text-sm text-ink-dim">
          {rotation}° / {flip.horizontal ? '水平' : ''} {flip.vertical ? '垂直' : ''}
        </output>
      </StorySection>
    )
  },
} satisfies Story

export const Events = {
  name: '事件',
  render: (args) => {
    const [crop, setCrop] = useState({ x: 0, y: 0, width: 0, height: 0 })
    const [zoom, setZoom] = useState(1)
    return (
      <StorySection description="onCropChange / onZoomChange 同步外部态（拖拽选区或滚轮缩放即变）">
        <Cropper
          {...args}
          onCropChange={(details) => setCrop(details.crop)}
          onZoomChange={(details) => setZoom(details.zoom)}
        />
        <output className="text-sm text-ink-dim">
          缩放 {zoom.toFixed(2)}x / 选区 {Math.round(crop.x)},{Math.round(crop.y)} {Math.round(crop.width)}×
          {Math.round(crop.height)}
        </output>
      </StorySection>
    )
  },
} satisfies Story
