# @yaniverse/react

Yaniverse 的 React 组件、hooks 与工具集：Ark UI 底座 + Tailwind 变体，面向应用层直接消费。

## 安装

```bash
pnpm add @yaniverse/react react react-dom
```

## 入口

| 入口 | 内容 |
| --- | --- |
| `@yaniverse/react` | 组件、hooks、工具的总入口 |
| `@yaniverse/react/components` | 仅组件 |
| `@yaniverse/react/hooks` | 通用 hooks |
| `@yaniverse/react/hooks/factory` | hook 工厂 |
| `@yaniverse/react/utils` | 工具函数 |
| `@yaniverse/react/providers` | 配置 Provider 与选择器 |

## 开发

```bash
pnpm --filter @yaniverse/react dev
pnpm --filter @yaniverse/react test
pnpm --filter @yaniverse/react typecheck
pnpm --filter @yaniverse/react build
```
