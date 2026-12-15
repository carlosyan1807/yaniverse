import type { FileUploadProps } from '@yaniverse/react/components'
import { FileUpload, FileUploadContext } from '@yaniverse/react/components'

import { IconX } from '#/components/icons/index.ts'

export default function Example(props: FileUploadProps) {
  return (
    <FileUpload
      {...props}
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
  )
}
