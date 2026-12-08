/**
 * 脚本输出前缀统一层 —— 退出码约定（各脚本自行 process.exit）：
 * `0` 通过 / `1` 检查失败或 errorCount / `2` 配置或用法错误。
 * 普通进度输出（生成总结、表格报告）不收口，仅统一 ❌/⚠️/💡/✅ 四前缀。
 * 字符约束：不用 U+2139（形似 i 触发 VSCode 混淆提示）；⚠️ 的 U+FE0F 虽触发
 * 「不可见字符」提示，但单字符 ⚠ 在部分终端字体缺字形——显示实测优先，保留 ⚠️。
 */

export const fail = (msg: string) => {
  console.error(`❌ ${msg}`)
}
export const warn = (msg: string) => {
  console.warn(`⚠️ ${msg}`)
}
export const info = (msg: string) => {
  console.log(`💡 ${msg}`)
}
export const ok = (msg: string) => {
  console.log(`✅ ${msg}`)
}
