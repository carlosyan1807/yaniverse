import type { FileUploadProps } from '@yaniverse/react/components'
import { FileUpload, FileUploadContext } from '@yaniverse/react/components'

import { IconAlertCircle, IconX } from '#/components/icons/index.ts'

export default function Example(props: FileUploadProps) {
  return (
    <FileUpload {...props} accept="image/png,image/jpeg" maxFiles={2} maxFileSize={1024 * 1024} className="w-96">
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
  )
}
