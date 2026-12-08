/**
 * 长度状态推导（count 装置类共享）：长度 vs 上限的比较单点。
 *
 * 纯计算，无 React 依赖——不叫 `use*`（放 hooks 文件会给读者「有订阅/有状态」的错觉）。
 * 消费者自证 length 语义（字符/码元/条目/日期等），本函数只管「限与超」；
 * `exceeded` 经 `dataAttr` 语义化落位（`data-exceeded` attr，CSS 值匹配消费）。
 */
export function getLimitState(length: number, maxLength?: number | undefined) {
  return { length, exceeded: maxLength != null && length > maxLength }
}
