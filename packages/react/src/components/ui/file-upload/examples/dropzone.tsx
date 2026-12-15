import type { FileUploadProps } from '@yaniverse/react/components'
import { FileUpload, FileUploadContext } from '@yaniverse/react/components'

import { IconX } from '#/components/icons/index.ts'

export default function Example(props: FileUploadProps) {
  return (
    <FileUpload {...props} maxFiles={5} accept="image/png,image/jpeg" className="w-96">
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
  )
}
