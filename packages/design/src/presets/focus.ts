/**
 * 键盘焦点环单一来源（intent 无关——intent 由 bg/border/text 三通道表达，焦点环只表达
 * 「键盘现在在哪」；accent role 的色名在此统一切换，全员跟随；any-focus 需求
 * （直焦元素的 `:focus:` / hidden-input 家族的 `data-focus:`，鼠标点击也亮环）
 * 不并入本层——与原生语义相悖。
 *
 * 机制 × 密度 2×2：pseudo（直焦元素——真 button / tabIndex 柄，走 CSS :focus-visible）、
 * data（hidden-input 家族——焦点在隐藏 input，环靠 zag 的 `data-focus-visible` 落
 * control/item；`data-focus` 鼠标点也亮，模态错误，不用）。
 * wrapper（包裹层委派——焦点在 wrapper 自身（tabIndex 柄），环落直接子元素
 * （子元素自带自身圆角，wrapper 按构造规避半径问题）；判据走 `:focus-visible`
 * （在持焦的 wrapper 上求值），只键盘亮、点击静默；tooltip 的 triggerWrapper 首例消费）。
 * within（容器委派·内件持焦——焦点落在后代可聚焦元素（如 select Control 内的
 * Trigger），环落容器；判据走 `:has(:focus-visible)`（容器自身不可聚焦，`:focus-visible`
 * 直接求值无锚），同样只键盘亮、点击静默；裸 `:focus-within` 会在鼠标点击
 * 也亮环，与「环只表达键盘在哪」相悖，不用）。
 *
 * v4 坑：`outline-2` 只设宽度、style 全靠 `--tw-outline-style`
 * 变量，`outline-none` 会毒化该变量致环恒隐形——所以每个分支自带 `outline-solid`
 * 把变量修回；`outline-none` 本身保留（杀 UA 默认 + 外来 outline 宽度）。
 *
 * tight 复用 default 并覆盖 offset-1（twMerge 同组后者胜）：不用模板拼接——引用 const
 * 不藏字面量（扫描照到），拼出新字面量才破扫描；数组引用在 tv 消费侧拍平。
 * base 为三元组唯一来源：三分支数组组合于此，不各写一份。
 */
const base = 'outline-2 outline-transparent outline-offset-2'
const pseudoDefault = 'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-edge-hover'
const dataDefault =
  'data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:outline-edge-hover'
// 容器委派·内件持焦：与 pseudoDefault 同组语义，把 `:focus-visible` 换成
// `:has(:focus-visible)`（Tailwind has-×focus-visible 复合变体）。v4 outline
// 变量坑同上，active 态自带 outline-solid 修回。
const withinDefault = 'has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-edge-hover'

export const focusRing = {
  /** 环基底（宽 + 透明色 + 偏移，隐形；三分支数组组合于此，样板唯一来源） */
  base,
  pseudo: {
    /** 常规触发器（含 xs 按钮，与 buttonRecipe 先例一致） */
    default: [base, pseudoDefault],
    /** 紧凑版：图标小按钮（≤ size-7）/ 密集网格，不要逐个手写 outline-offset-1 覆盖 */
    tight: [base, pseudoDefault, 'outline-offset-1'],
  },
  data: {
    /** checkbox/switch 的 control、radio classic 的 itemControl、segment 的 item */
    default: [base, dataDefault],
    tight: [base, dataDefault, 'outline-offset-1'],
  },
  wrapper: {
    /** 包裹层委派（tooltip triggerWrapper）：焦点在 wrapper 自身，环画在直接子元素上（`focus-visible` 在持焦的 wrapper 上求值，只键盘亮、点击静默） */
    default: [
      'outline-none',
      'focus-visible:*:outline-2 focus-visible:*:outline-solid focus-visible:*:outline-edge-hover focus-visible:*:outline-offset-2',
    ],
  },
  within: {
    /** 容器委派·内件持焦（任一后代键盘持焦即亮环，与 input/textarea 一族一致） */
    default: [base, withinDefault],
  },
} as const
