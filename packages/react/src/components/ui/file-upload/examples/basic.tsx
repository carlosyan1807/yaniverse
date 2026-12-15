import type { FileUploadProps } from '@yaniverse/react/components'
import { FileUpload, FileUploadContext } from '@yaniverse/react/components'

import { IconX } from '#/components/icons/index.ts'

export default function Example(props: FileUploadProps) {
  return (
    <FileUpload {...props} maxFiles={5} className="w-96">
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
  )
}
