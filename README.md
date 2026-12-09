# Yaniverse

React 组件、design tokens 与工具函数。

[![CI](https://github.com/carlosyan1807/yaniverse/actions/workflows/ci.yml/badge.svg)](https://github.com/carlosyan1807/yaniverse/actions/workflows/ci.yml)
[![docs](https://img.shields.io/badge/docs-docs.yaniverse.workers.dev-blue)](https://docs.yaniverse.workers.dev)

> v0.x 早期开发阶段，API可能变动，不要用于生产。

## 包

| 包 | 说明 | 安装 |
| --- | --- | --- |
| [`@yaniverse/react`](https://www.npmjs.com/package/@yaniverse/react) [![npm](https://img.shields.io/npm/v/@yaniverse/react?logo=npm&label=)](https://www.npmjs.com/package/@yaniverse/react) | React 组件、hooks、providers | `pnpm add @yaniverse/react` |
| [`@yaniverse/design`](https://www.npmjs.com/package/@yaniverse/design) [![npm](https://img.shields.io/npm/v/@yaniverse/design?logo=npm&label=)](https://www.npmjs.com/package/@yaniverse/design) | tokens、recipes、presets、styles | `pnpm add @yaniverse/design` |
| [`@yaniverse/toolkit`](https://www.npmjs.com/package/@yaniverse/toolkit) [![npm](https://img.shields.io/npm/v/@yaniverse/toolkit?logo=npm&label=)](https://www.npmjs.com/package/@yaniverse/toolkit) | 无框架工具函数 | `pnpm add @yaniverse/toolkit` |
| [`@yaniverse/configs`](https://www.npmjs.com/package/@yaniverse/configs) [![npm](https://img.shields.io/npm/v/@yaniverse/configs?logo=npm&label=)](https://www.npmjs.com/package/@yaniverse/configs) | TypeScript / Biome 共享配置 | `pnpm add -D @yaniverse/configs` |

## 快速开始

```bash
pnpm add @yaniverse/react @yaniverse/design
```

```tsx
import { Button } from '@yaniverse/react/components'

export function Example() {
  return <Button>Hello</Button>
}
```

Tailwind v4 下从 CSS 入口导入 design：

```css
@import 'tailwindcss';
@import '@yaniverse/design/styles.css';
```

语义 token 的 Tailwind 生成需要接入 design 的 Vite 插件，完整步骤见[文档](https://docs.yaniverse.workers.dev)。

## 文档

- 使用文档：<https://docs.yaniverse.workers.dev>
- npm：<https://www.npmjs.com/package/@yaniverse/react>
- Issues：<https://github.com/carlosyan1807/yaniverse/issues>

## 开发

```bash
pnpm install
pnpm check
pnpm typecheck
pnpm test
pnpm build
```

组件开发使用 Storybook：

```bash
pnpm --filter @yaniverse/react dev
```

## 许可

MIT
