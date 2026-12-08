import { Menu } from '@yaniverse/react/components'

import { Icon } from '#/components/icons/icon.tsx'

interface LanguageOption {
  /** locale 代码（'root' 为默认语言，与 Starlight 配置键一致） */
  code: string
  /** 展示名，如「简体中文」 */
  label: string
  /** 该语言下当前页面的路径，选中即跳转 */
  pathname: string
  /** 是否为当前页面语言 */
  selected: boolean
}

interface LanguageSelectProps {
  /** 无障碍名称，跟随站点 UI 词条语言 */
  accessibleLabel: string
  /** 语言列表，由覆盖壳在构建期算好传入 */
  languages: LanguageOption[]
}

/**
 * LanguageSelect 的 React 芯：yaniverse Menu 单选实现语言切换。
 * 受控 RadioItemGroup 的值是 locale 身份码；onValueChange 换算成构建期
 * 算好的本地化路径后跳页，state 无需维护（页面跳转即重挂）。
 */
export function LanguageSelect({ accessibleLabel, languages }: LanguageSelectProps) {
  const current = languages.find((language) => language.selected)

  return (
    <Menu>
      <Menu.Trigger className="rounded-md" aria-label={accessibleLabel}>
        <Icon name="tabler:language" />
        {current?.label ?? accessibleLabel}
        <Menu.Indicator className="*:data-icon-root:size-[0.875em]" />
      </Menu.Trigger>
      <Menu.Content>
        <Menu.RadioItemGroup
          value={current?.code}
          onValueChange={({ value }) => {
            const target = languages.find((language) => language.code === value)
            // 同语言点击不跳转（zag 选中即关菜单，交互自然收口）
            if (target && !target.selected) window.location.pathname = target.pathname
          }}>
          {languages.map((language) => (
            <Menu.RadioItem key={language.code} value={language.code}>
              {language.label}
            </Menu.RadioItem>
          ))}
        </Menu.RadioItemGroup>
      </Menu.Content>
    </Menu>
  )
}
