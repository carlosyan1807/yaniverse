import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Button, QrCode } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: QrCode,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof QrCode>

export default meta
type Story = StoryObj<typeof meta>

const firstUrl = 'https://yaniverse.dev'
const secondUrl = 'https://ark-ui.com'

export const Default = {
  name: '基础用法',
  render: (args) => (
    <QrCode {...args} defaultValue={firstUrl}>
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
    </QrCode>
  ),
} satisfies Story

export const Overlay = {
  name: '品牌叠加',
  render: (args) => (
    <StorySection description="Overlay 品牌位 + ecc=H（遮挡超 15% 时须提纠错等级）">
      <QrCode {...args} defaultValue={firstUrl} encoding={{ ecc: 'H' }}>
        <QrCode.Frame>
          <QrCode.Pattern />
        </QrCode.Frame>
        <QrCode.Overlay>
          <span className="flex size-8 items-center justify-center rounded bg-primary font-bold text-white">Y</span>
        </QrCode.Overlay>
      </QrCode>
    </StorySection>
  ),
} satisfies Story

export const Download = {
  name: '下载',
  render: (args) => (
    <StorySection description="DownloadTrigger 导出 png（含叠加层）">
      <QrCode {...args} defaultValue={firstUrl}>
        <QrCode.Frame>
          <QrCode.Pattern />
        </QrCode.Frame>
        <QrCode.DownloadTrigger fileName="qr-code.png" mimeType="image/png">
          下载二维码
        </QrCode.DownloadTrigger>
      </QrCode>
    </StorySection>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(firstUrl)
    return (
      <StorySection description="value + onValueChange 外部持有编码内容">
        <QrCode {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <QrCode.Frame>
            <QrCode.Pattern />
          </QrCode.Frame>
        </QrCode>
        <StoryRow>
          <Button variant="subtle" intent="neutral" onClick={() => setValue(firstUrl)}>
            地址一
          </Button>
          <Button variant="subtle" intent="neutral" onClick={() => setValue(secondUrl)}>
            地址二
          </Button>
        </StoryRow>
        <output className="text-sm text-ink-dim">当前值：{value}</output>
      </StorySection>
    )
  },
} satisfies Story
