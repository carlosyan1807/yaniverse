/** docs 站 Astro 组件共用的 part 级 className 通道（形状对齐 React 侧 `classNames`）。 */
export interface WithPartClassNames<Parts extends PropertyKey> {
  /** 以 recipe part 名为键覆盖对应部件的 className；根节点额外覆盖也可走 `class`，后者最后合并。 */
  classNames?: Partial<Record<Parts, string>> | undefined
}
