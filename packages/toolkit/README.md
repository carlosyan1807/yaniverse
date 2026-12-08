# @yaniverse/toolkit

面向 Yaniverse 生态的框架无关 TypeScript 工具库。

## 安装

```bash
pnpm add @yaniverse/toolkit
```

## 使用

```ts
import { capitalize, merge } from '@yaniverse/toolkit'
```

仅浏览器可用的工具放在子路径中，根入口保持环境中立：

```ts
import { getCookie } from '@yaniverse/toolkit/browser'
```

## 环境要求

- Node.js >= 20
- ESM

## 许可证

MIT
