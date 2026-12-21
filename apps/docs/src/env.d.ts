/// <reference types="astro/client" />
/// <reference types="react" />

// ===== 1. Astro 组件指令（`client:*` / `server:defer`）=====
//
// React 19 的 `@types/react` 不再声明全局 `JSX`——`jsx-runtime.d.ts` 是
// `export { Fragment, JSX } from "./"`，走**模块作用域**。所以 `declare namespace JSX` 空转，
// 要增强的是 `React.JSX`。
//
// 这里用全局 `declare namespace React` 而不是 `declare module 'react'`：本文件必须保持
// 「全局脚本」（无顶层 import），才能容纳下面第 2 节的虚拟模块环境声明。`@types/react` 有
// `export as namespace React`（UMD），全局命名空间与模块命名空间是同一实体，增强同样生效。
//
// 用途：`.mdx` 里的 island 标签（`<BasicDemo client:load />`）此前报
// 「类型 'IntrinsicAttributes' 上不存在属性 'client:load'」。
// 代价：全局放开——`.tsx` 里写 `<Button client:load />` 也不再报错。可接受。
declare namespace React {
  namespace JSX {
    interface IntrinsicAttributes extends astroHTML.JSX.AstroComponentDirectives {}
  }
}

// ===== 2. Starlight 虚拟模块垫片（覆盖件消费面）=====
//
// `virtual:starlight/*` 由 Starlight 的 vite 插件在构建期注入，包 exports 白名单不暴露这些
// 模块的声明，TS 无法自行解析；此垫片只为让 import 落到官方类型上。
//
// **顶层不能出现 import/export**——否则本文件成为模块，`declare module` 降级为模块扩充，
// 环境声明失效。类型引用一律用 inline `import()`，它不产生顶层 import 语句。
//
// `virtual:starlight/project-context` 不在此列：它只暴露 `trailingSlash`，Astro 自带的
// `astro:config/client` 已提供同名字段（且类型随 Astro 版本走），覆盖件直接用后者。
declare module 'virtual:starlight/user-config' {
  const config: import('@astrojs/starlight/types').StarlightConfig
  export default config
}

// ===== 3. routeMiddleware 注入的页面级数据 =====
//
// rendered-markdown 中间件只在命中 markdown collection entry 时写入；没有预渲染
// Markdown 的页面保持 undefined，由读取方决定报错或跳过。
declare namespace App {
  interface Locals {
    /** 当前页面所需字段 key → 预渲染 Markdown HTML（仅服务端） */
    renderedMarkdown?: import('#/lib/collections/markdown/types.ts').MarkdownHtmlMap
  }
}
