/**
 * primitives 生成器组件注册表 —— 「分界文档」。
 *
 * form 语义：
 * - `ark`    —— Ark 行为组件的薄封装，primitives.ts / index.ts 由 gen-primitives.ts 生成，
 *               禁止手改（生成即覆盖，特殊逻辑一律上移复合子组件层或注册表声明）。
 * - `custom` —— 自创展示型组件（Ark 无对应物），永不生成。Ark 升级若新增同名组件，
 *               gen --audit 会报撞名，人工决策迁移或保持。
 * 口径纪律：re-export 清单由生成器按 Ark d.ts 来源文件机械分类，组件间完全一致；
 * collection 转发符号（createListCollection 等）按 Ark 官方形态随组件桶导出。
 *
 * 约定探测（显式声明一等公民，探测兜底 + 💡 提示）：
 * - `<comp>-<part>.tsx` —— 替换件文件，index 成员面自动换源；探测命中未显式声明时 💡 提示；
 * - `<comp>.tsx` / `<comp>-root.tsx` —— Object.assign 的 target（厚位正名 / 薄封装升格首层）；
 * - customParts 显式声明自定义槽占位元素；`*.legacy.tsx`/stories 静默排除。
 */

export type ComponentForm = 'ark' | 'custom' | 'manual'

export type RecipeCollisionResolution = 'recipe' | 'ark'

export interface RecipeCollision {
  /** 发生冲突的公共 interface，例如 `InputProps` */
  interfaceName: string
  /** Ark props 与 recipe variant 同名的键 */
  keys: string[]
  /**
   * `recipe`：recipe 接管该键，生成器（ark 件）与手写件调用点织 `Omit`/omitKeys 摘宿主声明；
   * `ark`：Ark 接管该键，recipe 必须改名或删轴——纯裁决登记，不参与生成。
   */
  resolution: RecipeCollisionResolution
  reason: string
}

export interface PrimitiveComponent {
  /** ui/ 目录名，同时是 @ark-ui/react/<name> 子路径名 */
  name: string
  form: ComponentForm
  /** design 聚合桶中的 recipe 导出名（ark / custom 形态填；custom 供检查脚本比对） */
  recipe?: string
  /** collection-based 组件：RootProps 走泛型恢复 cast 模板 */
  collection?: boolean
  /** collection 组件的 RootProps<T> 约束类型名（缺省 `CollectionItem`；tree-view 的 ark 签名是 `<T extends TreeNode>`，声明 `'TreeNode'` 对齐官方词汇） */
  collectionItem?: 'TreeNode'
  /** 自定义槽声明（part → 占位元素，缺省 div）：非 Ark part 的槽由 withContext(ark.<element>) 产占位件；替换件 from/name 由 `<comp>-<part>.tsx` 文件约定推导，探测命中未声明时 💡 提示。
   * `{ binding: '<槽名>' }` 形态：槽复用另一槽的绑定件（生成 `export const X = <目标槽绑定>`，无包装、无 recipe 槽要求）——用于「某槽的材料即另一槽」的复合件（如 avatar.groupCount = root）。
   * `{ compositeOnly: true }` 形态：纯复合槽（无 ark part、无样式槽，实现全在复合文件），primitives 值/类型一律不产出，index 经文件探测换源——用于 Node 式装配 helper。 */
  customParts?: Record<string, string | { binding: string } | { compositeOnly: true }>
  /** 无独立 `<comp>-<part>.tsx` 的公共 part 描述；key 为 camelCase part 名，由生成器发射到 primitives.ts。
   * 有独立 `.tsx` 的 part 注释写在 `.tsx`，注册表再登记即硬错。描述可省略，元素必须登记在 `partElements`。 */
  partComments?: Record<string, string>
  /** 无独立 `<comp>-<part>.tsx` 的公共 part 元素；值为裸 HTML 标签名或 `none`（不渲染独立元素）。 */
  partElements?: Record<string, string>
  /** index.ts 别名覆盖（缺省规则：`Part` → `${Comp}${Part}`，`RootProvider` → `${Comp}Provider`） */
  aliases?: Record<string, string>
  /** primitives 模块内短名（Ark 名 → 短名）：re-export 走 `Ark as 短名`，index 反转为 `短名 as Ark`，Props 类型自动跟随 */
  renames?: Record<string, string>
  /** 用 withProvider 渲染的槽（容器型槽，如 checkbox 的 group——位于 Root 之外，需自建样式上下文）；缺省 withContext */
  providerParts?: string[]
  /** 非 Root Provider 件 → 复用的 recipe 槽（part key → slot，如 groupProvider → group）：
   * 生成 `withRootProvider(<Comp>.<Part>, { styledPart: '<slot>' })` 与标准 part 成员面（值 + Props），不新增 recipe 槽；
   * 未声明的 provider 值保留 Ark 原件，产出带 JSDoc 的本地别名（无 DOM 用 `@element none`） */
  providerComponents?: Record<string, string>
  /** index.ts 复合成员排除（缺省：全部 part 成员）；亦压制同名 keep 通道导出（如内部中转的 ark 原件，Hidden* 同理但走正则） */
  omit?: string[]

  /** 逐字压制公共面导出的 Ark 原名（不影响 primitives.ts）——与 `omit` 的区别：不 Pascal 化、不连带 `<Ark>Props`。
   * 用于「ark 原件留给内部导入、公共面改出同名收窄版」的场景（如 toast 的 createToaster / ToastOptions / CreateToasterReturn） */
  omitExport?: string[]
  /** Ark 分类器豁免保留（verbatim）：part 文件形态的 infra 符号（如 createToaster），`type ` 前缀标类型；
   * 进 primitives keep 链（index 经同一 keep 列表自动跟随）；声明名不在当期 Ark 导出即硬错。 */
  keepExtra?: string[]
  /** 本地手写件直挂进 index（toaster.tsx/复合装配附加物）：成员面/别名面/Props 面一律不进。`names` 支持 `type X` 前缀。 */
  indexExtra?: { from: string; names: string[] }[]
  /** custom 形态专用：已按 KB `components/_format` 规范改造，纳入自创件检查脚本校验范围 */
  conformed?: true
  /** custom 形态专用：含文案通道，校验 `<comp>/translations.ts` 存在与导出形态 */
  translations?: true
  /** ark 形态补丁：Root 把全部 props 直通 `useXxx`（无 splitProps 白名单）时，自动探测读不到
   * `"translations"` 字面量（如 popover），在此显式声明文案通道存在。类型仍经 `RootProps['translations']` 反查。 */
  rootTranslations?: true
  /** custom 形态专用：root part 的公共面语义键名（缺省 `root`）——装配式公共面须含此键或对应长名具名件 */
  rootKey?: string
  /** recipe 轴与 Ark props 同名键的冲突裁决登记：`resolution: 'recipe'` 生成器织 Omit 摘宿主声明；
   * custom 件（手写 primitives.ts）不经生成器，登记供 `check:collisions` 对账手写形态。
   * 未登记的冲突由 `check:collisions` 报错。 */
  collisions?: RecipeCollision[]
}

export const REGISTRY: PrimitiveComponent[] = [
  {
    name: 'accordion',
    form: 'ark',
    recipe: 'accordionRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      item: 'div',
      itemContent: 'div',
      itemIndicator: 'div',
      itemTrigger: 'button',
    },
  },
  {
    name: 'angle-slider',
    form: 'ark',
    recipe: 'angleSliderRecipe',
    partElements: {
      rootProvider: 'none',
      control: 'div',
      label: 'label',
      marker: 'span',
      markerGroup: 'div',
      thumb: 'div',
      valueText: 'span',
    },
  },
  {
    name: 'avatar',
    form: 'ark',
    recipe: 'avatarRecipe',
    customParts: { group: 'div', groupCount: { binding: 'root' } },
    providerParts: ['group'],
    partElements: {
      rootProvider: 'div',
    },
  },
  {
    name: 'carousel',
    form: 'ark',
    recipe: 'carouselRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      autoplayIndicator: 'span',
      autoplayTrigger: 'button',
      control: 'div',
      indicator: 'button',
      indicatorGroup: 'div',
      item: 'div',
      itemGroup: 'div',
      nextTrigger: 'button',
      prevTrigger: 'button',
      progressText: 'span',
    },
  },
  {
    name: 'clipboard',
    form: 'ark',
    recipe: 'clipboardRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      control: 'div',
      indicator: 'div',
      input: 'input',
      label: 'label',
      trigger: 'button',
      valueText: 'span',
    },
  },
  {
    name: 'checkbox',
    form: 'ark',
    recipe: 'checkboxRecipe',
    providerParts: ['group'],
    providerComponents: { groupProvider: 'group' },
    partElements: {
      rootProvider: 'none',
      control: 'div',
      label: 'span',
    },
  },
  {
    name: 'collapsible',
    form: 'ark',
    recipe: 'collapsibleRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      content: 'div',
      indicator: 'div',
      trigger: 'button',
    },
  },
  {
    name: 'color-picker',
    form: 'ark',
    recipe: 'colorPickerRecipe',
    omit: ['positioner'],
    partElements: {
      rootProvider: 'none',
      area: 'div',
      areaBackground: 'div',
      areaThumb: 'div',
      channelInput: 'input',
      channelSlider: 'div',
      channelSliderLabel: 'label',
      channelSliderThumb: 'div',
      channelSliderTrack: 'div',
      channelSliderValueText: 'span',
      control: 'div',
      eyeDropperTrigger: 'button',
      formatSelect: 'select',
      formatTrigger: 'button',
      label: 'label',
      swatch: 'div',
      swatchGroup: 'div',
      swatchIndicator: 'div',
      swatchTrigger: 'button',
      transparencyGrid: 'div',
      trigger: 'button',
      valueSwatch: 'div',
      valueText: 'span',
      view: 'div',
    },
  },
  {
    name: 'combobox',
    form: 'ark',
    recipe: 'comboboxRecipe',
    collection: true,
    customParts: { empty: 'div', indicatorGroup: 'div', leading: 'div', trailing: 'div' },
    omit: ['positioner'],
    collisions: [
      {
        interfaceName: 'InputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: 'HTML input size 是表现层属性（number），宽度由 width 控制， machine 不消费',
      },
    ],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      control: 'div',
      empty: 'div',
      input: 'input',
      itemGroup: 'div',
      itemGroupLabel: 'div',
      itemIndicator: 'div',
      itemText: 'span',
      label: 'label',
      list: 'div',
    },
  },
  {
    name: 'date-input',
    form: 'ark',
    recipe: 'dateInputRecipe',
    partElements: {
      rootProvider: 'none',
      control: 'div',
      label: 'label',
      segment: 'span',
      segmentGroup: 'div',
    },
  },
  {
    name: 'date-picker',
    form: 'ark',
    recipe: 'datePickerRecipe',
    omit: ['positioner'],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      clearTrigger: 'button',
      control: 'div',
      input: 'input',
      label: 'label',
      monthSelect: 'select',
      nextTrigger: 'button',
      presetTrigger: 'button',
      prevTrigger: 'button',
      rangeText: 'div',
      table: 'table',
      tableBody: 'tbody',
      tableCell: 'td',
      tableCellTrigger: 'div',
      tableHead: 'thead',
      tableHeader: 'th',
      tableRow: 'tr',
      trigger: 'button',
      valueText: 'span',
      view: 'div',
      viewControl: 'div',
      viewTrigger: 'button',
      weekNumberCell: 'td',
      weekNumberHeaderCell: 'th',
      yearSelect: 'select',
    },
  },
  {
    name: 'dialog',
    form: 'ark',
    recipe: 'dialogRecipe',
    omit: ['positioner', 'backdrop'],
    partComments: {
      root: '提供受控状态与上下文。',
      rootProvider: '由外部 root 状态驱动。',
    },
    partElements: {
      root: 'none',
      rootProvider: 'none',
      closeTrigger: 'button',
      description: 'div',
      title: 'h2',
      trigger: 'button',
    },
  },
  {
    name: 'drawer',
    form: 'ark',
    recipe: 'drawerRecipe',
    omit: ['positioner', 'backdrop'],
    partComments: {
      root: '提供受控状态与上下文。',
      rootProvider: '由外部 root 状态驱动。',
      stack: '用于包裹多个抽屉根。',
    },
    partElements: {
      root: 'none',
      rootProvider: 'none',
      closeTrigger: 'button',
      description: 'div',
      grabber: 'div',
      grabberIndicator: 'div',
      indent: 'div',
      indentBackground: 'div',
      stack: 'none',
      swipeArea: 'div',
      title: 'h2',
      trigger: 'button',
    },
  },
  {
    name: 'editable',
    form: 'ark',
    recipe: 'editableRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      area: 'div',
      cancelTrigger: 'button',
      control: 'div',
      editTrigger: 'button',
      input: 'input',
      label: 'label',
      preview: 'span',
      submitTrigger: 'button',
    },
  },
  {
    name: 'field',
    form: 'ark',
    recipe: 'fieldRecipe',
    aliases: { helperText: 'HintText' },
    partElements: {
      root: 'div',
      rootProvider: 'none',
      errorText: 'span',
      helperText: 'span',
      item: 'none',
      label: 'label',
      requiredIndicator: 'span',
      select: 'select',
    },
  },
  {
    name: 'fieldset',
    form: 'ark',
    recipe: 'fieldsetRecipe',
    partElements: {
      root: 'fieldset',
      rootProvider: 'none',
      errorText: 'span',
      helperText: 'span',
      legend: 'legend',
    },
  },
  {
    name: 'file-upload',
    form: 'ark',
    recipe: 'fileUploadRecipe',
    partElements: {
      rootProvider: 'none',
      clearTrigger: 'button',
      dropzone: 'div',
      item: 'li',
      itemDeleteTrigger: 'button',
      itemGroup: 'ul',
      itemName: 'div',
      itemPreview: 'div',
      itemPreviewImage: 'img',
      itemSizeText: 'div',
      label: 'label',
      trigger: 'button',
    },
  },
  {
    name: 'floating-panel',
    form: 'ark',
    recipe: 'floatingPanelRecipe',
    omit: ['positioner'],
    partComments: {
      root: '提供受控状态与上下文。',
      rootProvider: '由外部 root 状态驱动。',
    },
    partElements: {
      root: 'none',
      rootProvider: 'none',
      body: 'div',
      control: 'div',
      dragTrigger: 'div',
      header: 'div',
      resizeTrigger: 'div',
      stageTrigger: 'button',
      title: 'h2',
      trigger: 'button',
    },
  },
  {
    name: 'hover-card',
    form: 'ark',
    recipe: 'hoverCardRecipe',
    omit: ['positioner'],
    partComments: {
      root: '提供受控状态与上下文。',
      rootProvider: '由外部 root 状态驱动。',
    },
    partElements: {
      root: 'none',
      rootProvider: 'none',
      arrow: 'div',
      arrowTip: 'div',
      trigger: 'button',
    },
  },
  {
    name: 'image-cropper',
    form: 'ark',
    recipe: 'imageCropperRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      grid: 'div',
      handle: 'div',
      image: 'img',
      selection: 'div',
      viewport: 'div',
    },
  },
  {
    name: 'json-tree-view',
    form: 'ark',
    recipe: 'jsonTreeViewRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      tree: 'div',
    },
  },
  {
    name: 'listbox',
    form: 'ark',
    recipe: 'listboxRecipe',
    collection: true,
    collisions: [
      {
        interfaceName: 'InputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: 'HTML input size 是表现层属性（number），宽度由 width 控制， machine 不消费',
      },
    ],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      content: 'div',
      empty: 'div',
      input: 'input',
      itemGroup: 'div',
      itemGroupLabel: 'div',
      itemIndicator: 'div',
      itemText: 'span',
      label: 'span',
      valueText: 'span',
    },
  },
  {
    name: 'marquee',
    form: 'ark',
    recipe: 'marqueeRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      content: 'div',
      edge: 'div',
      item: 'div',
      viewport: 'div',
    },
  },
  {
    name: 'menu',
    form: 'ark',
    recipe: 'menuRecipe',
    customParts: { triggerItemIndicator: 'span' },
    omit: ['positioner', 'triggerItemIndicator'],
    partElements: {
      rootProvider: 'none',
      arrow: 'div',
      arrowTip: 'div',
      contextTrigger: 'button',
      itemGroup: 'div',
      itemGroupLabel: 'div',
      itemIndicator: 'div',
      itemText: 'div',
      radioItemGroup: 'div',
      separator: 'hr',
      trigger: 'button',
    },
  },
  {
    name: 'navigation-menu',
    form: 'ark',
    recipe: 'navigationMenuRecipe',
    omit: ['viewportPositioner', 'viewport'],
    partElements: {
      rootProvider: 'none',
      arrow: 'div',
      content: 'div',
      indicator: 'div',
      item: 'div',
      itemIndicator: 'div',
      link: 'a',
      list: 'div',
      trigger: 'button',
    },
  },
  {
    name: 'number-input',
    form: 'ark',
    recipe: 'numberInputRecipe',
    customParts: { leading: 'div', trailing: 'div', stepperGroup: 'div' },
    collisions: [
      {
        interfaceName: 'InputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: 'HTML input size 是表现层属性（number），宽度由 width 控制， machine 不消费',
      },
    ],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      control: 'div',
      input: 'input',
      label: 'label',
      scrubber: 'div',
      valueText: 'span',
    },
  },
  {
    name: 'pagination',
    form: 'ark',
    recipe: 'paginationRecipe',
    partElements: {
      rootProvider: 'none',
      ellipsis: 'div',
    },
  },
  {
    name: 'password-input',
    form: 'ark',
    recipe: 'passwordInputRecipe',
    customParts: { leading: 'div', trailing: 'div' },
    collisions: [
      {
        interfaceName: 'InputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: 'HTML input size 是表现层属性（number），宽度由 width 控制， machine 不消费',
      },
    ],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      control: 'div',
      input: 'input',
      label: 'label',
    },
  },
  {
    name: 'pin-input',
    form: 'ark',
    recipe: 'pinInputRecipe',
    partElements: {
      rootProvider: 'none',
      control: 'div',
      input: 'input',
      label: 'label',
    },
  },
  {
    name: 'popover',
    form: 'ark',
    recipe: 'popoverRecipe',
    omit: ['positioner'],
    // Root 直通形态：`usePopover(localProps)` 全量吃 props，machine 可达；源码无 "translations" 字面量
    rootTranslations: true,
    partComments: {
      root: '提供受控状态与上下文。',
      rootProvider: '由外部 root 状态驱动。',
    },
    partElements: {
      root: 'none',
      rootProvider: 'none',
      anchor: 'div',
      arrow: 'div',
      arrowTip: 'div',
      closeTrigger: 'button',
      description: 'div',
      indicator: 'div',
      title: 'h2',
      trigger: 'button',
    },
  },
  {
    name: 'progress',
    form: 'ark',
    recipe: 'progressRecipe',
    customParts: { circleContainer: 'div' },
    partElements: {
      root: 'div',
      rootProvider: 'none',
      circle: 'svg',
      circleRange: 'circle',
      circleTrack: 'circle',
      label: 'span',
      range: 'div',
      track: 'div',
      valueText: 'span',
      view: 'span',
    },
  },
  {
    name: 'qr-code',
    form: 'ark',
    recipe: 'qrCodeRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      downloadTrigger: 'button',
      frame: 'svg',
      overlay: 'div',
      pattern: 'none',
    },
  },
  {
    name: 'rating-group',
    form: 'ark',
    recipe: 'ratingGroupRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      item: 'span',
      label: 'label',
    },
  },
  {
    name: 'radio-group',
    form: 'ark',
    recipe: 'radioGroupRecipe',
    omit: ['indicator'],
    partElements: {
      rootProvider: 'none',
      itemText: 'span',
      label: 'span',
    },
  },
  {
    name: 'scroll-area',
    form: 'ark',
    recipe: 'scrollAreaRecipe',
    omit: ['thumb'],
    partElements: {
      rootProvider: 'none',
      content: 'div',
      corner: 'div',
      viewport: 'div',
    },
  },
  {
    name: 'segment-group',
    form: 'ark',
    recipe: 'segmentGroupRecipe',
    // list 是自创 part（zag 无该件）：凹槽容器 + 读 machine context 盖 data-orientation，
    // 实现全在复合文件；indicator 由 List 内置输出（对齐 Tabs.List 装配），同时保留公共面
    // 供 `indicator={false}` 后自拼（asChild 换元素）；itemControl 属 radio 形态词汇、
    // segment 侧不消费，退出公共面
    customParts: { list: 'div' },
    omit: ['itemControl'],
    partElements: {
      rootProvider: 'none',
      indicator: 'div',
      itemText: 'span',
      label: 'span',
    },
  },
  {
    name: 'select',
    form: 'ark',
    recipe: 'selectRecipe',
    collection: true,
    customParts: { empty: 'div', indicatorGroup: 'div' },
    omit: ['positioner', 'hiddenSelect', 'empty'],
    partElements: {
      rootProvider: 'none',
      control: 'div',
      itemGroup: 'div',
      itemGroupLabel: 'div',
      itemIndicator: 'div',
      itemText: 'span',
      label: 'div',
      list: 'div',
      trigger: 'button',
      valueText: 'span',
    },
  },
  {
    name: 'signature-pad',
    form: 'ark',
    recipe: 'signaturePadRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      clearTrigger: 'button',
      control: 'div',
      guide: 'div',
      label: 'label',
      segment: 'svg',
    },
  },
  {
    name: 'slider',
    form: 'ark',
    recipe: 'sliderRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      control: 'div',
      draggingIndicator: 'span',
      label: 'label',
      marker: 'span',
      markerGroup: 'div',
      range: 'div',
      track: 'div',
      valueText: 'span',
    },
  },
  {
    name: 'splitter',
    form: 'ark',
    recipe: 'splitterRecipe',
    customParts: { resizeTriggerSeparator: 'div' },
    partElements: {
      root: 'div',
      rootProvider: 'none',
      panel: 'div',
      resizeTriggerIndicator: 'div',
    },
  },
  {
    name: 'steps',
    form: 'ark',
    recipe: 'stepsRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      completedContent: 'div',
      content: 'div',
      indicator: 'div',
      item: 'div',
      list: 'div',
      nextTrigger: 'button',
      prevTrigger: 'button',
      progress: 'div',
      separator: 'div',
      trigger: 'button',
    },
  },
  {
    name: 'swap',
    form: 'ark',
    recipe: 'swapRecipe',
    partElements: {
      root: 'span',
      rootProvider: 'none',
      indicator: 'span',
    },
  },
  {
    name: 'switch',
    form: 'ark',
    recipe: 'switchRecipe',
    partElements: {
      rootProvider: 'label',
      control: 'span',
      label: 'span',
      thumb: 'span',
    },
  },
  {
    name: 'tabs',
    form: 'ark',
    recipe: 'tabsRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      content: 'div',
      indicator: 'div',
      trigger: 'button',
    },
  },
  {
    name: 'tags-input',
    form: 'ark',
    recipe: 'tagsInputRecipe',
    partElements: {
      rootProvider: 'none',
      clearTrigger: 'button',
      control: 'div',
      input: 'input',
      item: 'div',
      itemDeleteTrigger: 'button',
      itemInput: 'input',
      itemPreview: 'div',
      itemText: 'span',
      label: 'label',
    },
  },
  {
    name: 'timer',
    form: 'ark',
    recipe: 'timerRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      actionTrigger: 'button',
      area: 'div',
      control: 'div',
      item: 'div',
      separator: 'div',
    },
  },
  {
    name: 'toc',
    form: 'ark',
    recipe: 'tocRecipe',
    omit: ['indicator'],
    partElements: {
      root: 'div',
      rootProvider: 'none',
      content: 'article',
      item: 'li',
      link: 'a',
      nav: 'nav',
      title: 'h2',
    },
  },
  {
    name: 'toast',
    form: 'ark',
    recipe: 'toastRecipe',
    renames: { Toaster: 'ToasterPrimitive' },
    keepExtra: ['createToaster', 'type CreateToasterProps', 'type CreateToasterReturn', 'type ToastOptions'],
    // createToaster / CreateToasterReturn / ToastOptions 由 toaster.tsx 出「同名收窄版」：
    // keepExtra 留 ark 原件给内部导入，omitExport 逐字压制公共面的同名项，避免重复导出
    omit: ['toaster'],
    omitExport: ['createToaster', 'CreateToasterReturn', 'ToastOptions'],
    customParts: { indicator: 'span', progress: 'div' },
    indexExtra: [
      {
        from: './toaster.tsx',
        names: ['Toaster', 'type ToasterProps', 'createToaster', 'type CreateToasterReturn', 'type ToastOptions'],
      },
      { from: './toast.tsx', names: ['type ToastMeta'] },
    ],
    partElements: {
      root: 'div',
      actionTrigger: 'button',
      closeTrigger: 'button',
      description: 'div',
      title: 'div',
    },
  },
  {
    name: 'toggle',
    form: 'ark',
    recipe: 'toggleRecipe',
    partElements: {
      root: 'button',
      indicator: 'span',
    },
  },
  {
    name: 'toggle-group',
    form: 'ark',
    recipe: 'toggleGroupRecipe',
    partElements: {
      root: 'div',
      rootProvider: 'none',
      item: 'button',
    },
  },
  {
    name: 'tooltip',
    form: 'ark',
    recipe: 'tooltipRecipe',
    customParts: { triggerWrapper: 'span' },
    omit: ['positioner', 'triggerWrapper'],
    partComments: {
      rootProvider: '由外部 root 状态驱动。',
    },
    partElements: {
      rootProvider: 'none',
      arrow: 'div',
      arrowTip: 'div',
    },
  },
  {
    name: 'tour',
    form: 'ark',
    recipe: 'tourRecipe',
    omit: ['positioner', 'backdrop', 'spotlight'],
    partElements: {
      actionTrigger: 'button',
      actions: 'none',
      arrow: 'div',
      arrowTip: 'div',
      closeTrigger: 'button',
      control: 'div',
      description: 'div',
      progressText: 'div',
      title: 'h2',
    },
  },
  {
    name: 'tree-view',
    form: 'ark',
    recipe: 'treeViewRecipe',
    collection: true,
    collectionItem: 'TreeNode',
    // TreeViewNodeProps 双重身份：ark 侧是 zag NodeProps 别名（NodeProvider 参数），我方是 Node 复合件 Props——ark 侧让路短名，公共面保持 ark 原名
    renames: { TreeViewNodeProps: 'TreeViewRawNodeProps' },
    // node 纯复合槽：无 ark part、无 recipe 槽，实现全在 tree-view-node.tsx
    // group/groupLabel/groupContent：静态分区壳（零 machine 绑定）——recipe 有空槽
    // 皮肤锚点（group/groupContent 空、groupLabel=labelBase），槽位由生成器接 ark 占位件
    // node：纯复合槽；nodeIndicator：伪 v6 NodeIndicator（v5 无该 ark part，div 占位绑定，
    // 实现由 tree-view-node-indicator.tsx 文件探测换源；v6 升级后删该项，ark 原生 part 接管）
    customParts: { node: { compositeOnly: true }, nodeIndicator: 'div' },
    // v5 的 ItemIndicator/BranchIndicator 语义分叉（ark 是 item 选中/开合指示器）：公共面移除，
    // 统一走伪 v6 NodeIndicator；recipe 空槽仅满足生成器对 Ark 视觉 part 的覆盖要求，v6 升级后连槽删除
    omit: ['itemIndicator', 'branchIndicator'],
    collisions: [
      {
        interfaceName: 'NodeRenameInputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: '重命名输入框沿用原生 input 的 size 表现属性，宽度由 width 控制， machine 不消费',
      },
    ],
    partComments: {
      nodeProvider: '为节点子树提供节点上下文。',
    },
    partElements: {
      root: 'div',
      rootProvider: 'none',
      branch: 'div',
      branchContent: 'div',
      branchControl: 'div',
      branchText: 'span',
      item: 'div',
      itemText: 'span',
      label: 'h3',
      nodeProvider: 'none',
      nodeRenameInput: 'input',
      tree: 'div',
    },
  },

  // ── custom（自创组件，永不生成）：逐批按 KB components/_format 改造，conformed 标记完成（未改造存量 14 − n 个）──
  { name: 'badge', form: 'custom', recipe: 'badgeRecipe', conformed: true, rootKey: 'anchor' },
  { name: 'breadcrumb', form: 'custom', recipe: 'breadcrumbRecipe', conformed: true, translations: true },
  { name: 'button', form: 'custom', recipe: 'buttonRecipe', conformed: true },
  { name: 'callout', form: 'custom', recipe: 'calloutRecipe', conformed: true },
  { name: 'card', form: 'custom', recipe: 'cardRecipe', conformed: true },
  { name: 'chip', form: 'custom', recipe: 'chipRecipe', conformed: true, translations: true },
  { name: 'divider', form: 'custom', recipe: 'dividerRecipe', conformed: true },
  {
    name: 'input',
    form: 'custom',
    recipe: 'inputRecipe',
    conformed: true,
    translations: true,
    collisions: [
      {
        interfaceName: 'InputProps',
        keys: ['size'],
        resolution: 'recipe',
        reason: 'HTML input size 是表现层属性（number），宽度由 width 控制， machine 不消费',
      },
    ],
  },
  { name: 'input-group', form: 'custom', recipe: 'inputGroupRecipe', conformed: true },
  { name: 'item-content', form: 'custom', recipe: 'itemContentRecipe', conformed: true },
  { name: 'kbd', form: 'custom', recipe: 'kbdRecipe', conformed: true },
  { name: 'link', form: 'custom', recipe: 'linkRecipe', conformed: true },
  { name: 'press-effect', form: 'custom', recipe: 'pressEffectRecipe', conformed: true },
  { name: 'skeleton', form: 'custom', recipe: 'skeletonRecipe', conformed: true },
  { name: 'table', form: 'custom', recipe: 'tableRecipe', conformed: true, translations: true },
  { name: 'textarea', form: 'custom', recipe: 'textareaRecipe', conformed: true, translations: true },
]

/** custom 形态参考（--scaffold 输出）: alert, badge, breadcrumb, button, card, chip, divider, icon, input, item-content, json-tree-view, kbd, link, press-effect, ripple, skeleton */
/** Ark 未封装（--audit 候选）: angle-slider, clipboard, file-upload, floating-panel, image-cropper, marquee, qr-code, signature-pad, swap, timer, toc, toggle-group */
