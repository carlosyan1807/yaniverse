import type { BreadcrumbTranslations } from '#/components/ui/breadcrumb/index.ts'
import type { CarouselTranslations } from '#/components/ui/carousel/index.ts'
import type { ChipTranslations } from '#/components/ui/chip/index.ts'
import type { ClipboardTranslations } from '#/components/ui/clipboard/index.ts'
import type { ComboboxTranslations } from '#/components/ui/combobox/index.ts'
import type { DateInputTranslations } from '#/components/ui/date-input/index.ts'
import type { DatePickerTranslations } from '#/components/ui/date-picker/index.ts'
import type { EditableTranslations } from '#/components/ui/editable/index.ts'
import type { FileUploadTranslations } from '#/components/ui/file-upload/index.ts'
import type { FloatingPanelTranslations } from '#/components/ui/floating-panel/index.ts'
import type { ImageCropperTranslations } from '#/components/ui/image-cropper/index.ts'
import type { InputTranslations } from '#/components/ui/input/index.ts'
import type { MarqueeTranslations } from '#/components/ui/marquee/index.ts'
import type { NavigationMenuTranslations } from '#/components/ui/navigation-menu/index.ts'
import type { NumberInputTranslations } from '#/components/ui/number-input/index.ts'
import type { PaginationTranslations } from '#/components/ui/pagination/index.ts'
import type { PasswordInputTranslations } from '#/components/ui/password-input/index.ts'
import type { PinInputTranslations } from '#/components/ui/pin-input/index.ts'
import type { PopoverTranslations } from '#/components/ui/popover/index.ts'
import type { ProgressTranslations } from '#/components/ui/progress/index.ts'
import type { RatingGroupTranslations } from '#/components/ui/rating-group/index.ts'
import type { SelectTranslations } from '#/components/ui/select/index.ts'
import type { SignaturePadTranslations } from '#/components/ui/signature-pad/index.ts'
import type { TableTranslations } from '#/components/ui/table/index.ts'
import type { TabsTranslations } from '#/components/ui/tabs/index.ts'
import type { TagsInputTranslations } from '#/components/ui/tags-input/index.ts'
import type { TextareaTranslations } from '#/components/ui/textarea/index.ts'
import type { TimerTranslations } from '#/components/ui/timer/index.ts'
import type { TreeViewTranslations } from '#/components/ui/tree-view/index.ts'
import { createContext } from '#/utils/create-context.ts'

export const defaultConfig = {
  locale: 'zh-CN',
  menu: { showArrow: true },
  tour: { showArrow: true },
  popover: { showArrow: true },
  tooltip: { showArrow: true },
  hoverCard: { showArrow: true },
  button: {},
  carousel: {},
  clipboard: {},
  combobox: {},
  dateInput: {},
  datePicker: {},
  editable: {},
  fileUpload: {},
  floatingPanel: {},
  imageCropper: {},
  marquee: {},
  navigationMenu: {},
  numberInput: {},
  pagination: {},
  passwordInput: {},
  pinInput: {},
  progress: {},
  ratingGroup: {},
  select: {},
  signaturePad: {},
  tabs: {},
  tagsInput: {},
  timer: {},
  treeView: {},
  breadcrumb: {},
  chip: {},
  input: {},
  textarea: {},
  table: {},
} as const satisfies ComponentConfigContextValue

export interface ComponentConfigContextValue {
  /**
   * BCP47 locale，直通 ark LocaleProvider（日期/数字格式化与日历）。
   * 缺省 'zh-CN'（与组件内中文缺省文案一致，避免「中文 placeholder + 英文月份名」的混合态）；
   * 应用层填 `getLocale()` 即可切换。
   */
  locale: string
  menu: { showArrow: boolean }
  tour: { showArrow: boolean }
  /** 弹层箭头开关 + 关闭按钮文案（文案通道与行为开关同分节） */
  popover: { showArrow: boolean; translations?: PopoverTranslations | undefined }
  tooltip: { showArrow: boolean }
  hoverCard: { showArrow: boolean }
  /**
   * 按钮涟漪全局开关（Button / IconButton 及后续经 `useButtonState` 接线的触发器）。
   * 四级优先：显式 `ripple` prop > 本节 > variant 缺省（`raised` 关，其余开）> 启用（`true`）。
   */
  button: { ripple?: boolean | undefined }
  /**
   * ark translations 通道（逐组件，全部可选；缺省走 zag 英文默认，即开箱英文）。
   * 三级优先：显式 prop > 本节 > zag 默认。库不依赖 i18n 包，值由应用层填 `m.*()`。
   */
  carousel: { translations?: CarouselTranslations | undefined }
  clipboard: { translations?: ClipboardTranslations | undefined }
  combobox: { translations?: ComboboxTranslations | undefined }
  dateInput: { translations?: DateInputTranslations | undefined }
  datePicker: { translations?: DatePickerTranslations | undefined }
  editable: { translations?: EditableTranslations | undefined }
  fileUpload: { translations?: FileUploadTranslations | undefined }
  floatingPanel: { translations?: FloatingPanelTranslations | undefined }
  imageCropper: { translations?: ImageCropperTranslations | undefined }
  marquee: { translations?: MarqueeTranslations | undefined }
  navigationMenu: { translations?: NavigationMenuTranslations | undefined }
  numberInput: { translations?: NumberInputTranslations | undefined }
  pagination: { translations?: PaginationTranslations | undefined }
  passwordInput: { translations?: PasswordInputTranslations | undefined }
  pinInput: { translations?: PinInputTranslations | undefined }
  progress: { translations?: ProgressTranslations | undefined }
  ratingGroup: { translations?: RatingGroupTranslations | undefined }
  select: { translations?: SelectTranslations | undefined }
  signaturePad: { translations?: SignaturePadTranslations | undefined }
  tabs: { translations?: TabsTranslations | undefined }
  tagsInput: { translations?: TagsInputTranslations | undefined }
  timer: { translations?: TimerTranslations | undefined }
  treeView: { translations?: TreeViewTranslations | undefined }
  /** 面包屑文案（rootLabel 等；缺省走组件内中文表） */
  breadcrumb: { translations?: BreadcrumbTranslations | undefined }
  /** Input 文案（clearTrigger / copyTrigger；i18n 入口，缺省走组件内中文表） */
  input: { translations?: InputTranslations | undefined }
  /** Textarea 文案（copyTrigger / count 函数：当前数 + 上限；缺省走组件内中文表） */
  textarea: { translations?: TextareaTranslations | undefined }
  /** Table 文案（empty / loading / expand；缺省走组件内中文表；data-table 将来继承扩展） */
  table: { translations?: TableTranslations | undefined }
  chip: { translations?: ChipTranslations | undefined }
}

export const [ConfigContext, useConfig] = createContext<ComponentConfigContextValue>({
  name: 'ComponentConfigContext',
  strict: false,
  defaultValue: defaultConfig,
})
