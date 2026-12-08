import type { Meta, StoryObj } from '@storybook/react-vite'

import { IconAlertCircle, IconX } from '#/components/icons/index.ts'
import { FileUpload, FileUploadContext } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: FileUpload,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof FileUpload>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <FileUpload {...args} maxFiles={5} className="w-96">
      <FileUpload.Label>文件上传</FileUpload.Label>
      <FileUpload.Trigger>选择文件</FileUpload.Trigger>
      <FileUpload.ItemGroup>
        <FileUploadContext>
          {({ acceptedFiles }) =>
            acceptedFiles.map((file) => (
              <FileUpload.Item key={file.name} file={file}>
                <FileUpload.ItemName />
                <FileUpload.ItemDeleteTrigger aria-label={`删除 ${file.name}`}>
                  <IconX />
                </FileUpload.ItemDeleteTrigger>
              </FileUpload.Item>
            ))
          }
        </FileUploadContext>
      </FileUpload.ItemGroup>
    </FileUpload>
  ),
} satisfies Story

export const InitialFiles = {
  name: '初始文件',
  render: (args) => (
    <StorySection description="defaultAcceptedFiles 预置 + ClearTrigger 一键清空（HiddenInput 由 Root 内置）">
      <FileUpload
        {...args}
        maxFiles={5}
        defaultAcceptedFiles={[new File(['欢迎使用 Yaniverse'], 'README.md', { type: 'text/plain' })]}
        className="w-96">
        <FileUpload.Label>文件上传</FileUpload.Label>
        <FileUpload.Trigger>选择文件</FileUpload.Trigger>
        <FileUpload.ClearTrigger>清空文件</FileUpload.ClearTrigger>
        <FileUpload.ItemGroup>
          <FileUploadContext>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item key={file.name} file={file}>
                  <FileUpload.ItemName />
                  <FileUpload.ItemSizeText />
                  <FileUpload.ItemDeleteTrigger aria-label={`删除 ${file.name}`}>
                    <IconX />
                  </FileUpload.ItemDeleteTrigger>
                </FileUpload.Item>
              ))
            }
          </FileUploadContext>
        </FileUpload.ItemGroup>
      </FileUpload>
    </StorySection>
  ),
} satisfies Story

export const Dropzone = {
  name: '拖拽区',
  render: (args) => (
    <StorySection description="Dropzone 拖放（data-dragging 样式钩子待 recipe 填充）+ 图片缩略图预览">
      <FileUpload {...args} maxFiles={5} accept="image/png,image/jpeg" className="w-96">
        <FileUpload.Label>上传图片</FileUpload.Label>
        <FileUpload.Dropzone>
          <span>拖拽文件到此处，或点击浏览</span>
        </FileUpload.Dropzone>
        <FileUpload.ItemGroup>
          <FileUploadContext>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item key={file.name} file={file}>
                  <FileUpload.ItemPreview type="image/*">
                    <FileUpload.ItemPreviewImage />
                  </FileUpload.ItemPreview>
                  <FileUpload.ItemName />
                  <FileUpload.ItemSizeText />
                  <FileUpload.ItemDeleteTrigger aria-label={`删除 ${file.name}`}>
                    <IconX />
                  </FileUpload.ItemDeleteTrigger>
                </FileUpload.Item>
              ))
            }
          </FileUploadContext>
        </FileUpload.ItemGroup>
      </FileUpload>
    </StorySection>
  ),
} satisfies Story

export const Constraints = {
  name: '约束与拒绝',
  render: (args) => (
    <StorySection description="accept + maxFiles + maxFileSize 联合约束，rejectedFiles 另组陈列（手动验收：投喂越界文件）">
      <FileUpload {...args} accept="image/png,image/jpeg" maxFiles={2} maxFileSize={1024 * 1024} className="w-96">
        <FileUpload.Label>上传图片（PNG/JPEG，不超 2 个、单个 1MB）</FileUpload.Label>
        <FileUpload.Trigger>选择文件</FileUpload.Trigger>
        <FileUploadContext>
          {({ acceptedFiles, rejectedFiles }) => (
            <>
              {acceptedFiles.length > 0 ? (
                <FileUpload.ItemGroup>
                  {acceptedFiles.map((file) => (
                    <FileUpload.Item key={file.name} file={file}>
                      <FileUpload.ItemName />
                      <FileUpload.ItemSizeText />
                      <FileUpload.ItemDeleteTrigger aria-label={`删除 ${file.name}`}>
                        <IconX />
                      </FileUpload.ItemDeleteTrigger>
                    </FileUpload.Item>
                  ))}
                </FileUpload.ItemGroup>
              ) : null}
              {rejectedFiles.length > 0 ? (
                <FileUpload.ItemGroup>
                  {rejectedFiles.map(({ file, errors }) => (
                    <FileUpload.Item key={file.name} file={file} data-rejected>
                      <IconAlertCircle />
                      <FileUpload.ItemName />
                      <span className="text-sm text-ink-dim">{errors.join('、')}</span>
                    </FileUpload.Item>
                  ))}
                </FileUpload.ItemGroup>
              ) : null}
            </>
          )}
        </FileUploadContext>
      </FileUpload>
    </StorySection>
  ),
} satisfies Story
