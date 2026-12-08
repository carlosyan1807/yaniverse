# @yaniverse/configs

Yaniverse 各包共用的 TypeScript 与 Biome 配置。

## 安装

```bash
pnpm add -D @yaniverse/configs
```

## 使用

`tsconfig.json`：

```json
{
  "extends": "@yaniverse/configs/tsconfig.lib.json"
}
```

`biome.json`：

```json
{
  "extends": ["@yaniverse/configs/biome"]
}
```

提供三份 tsconfig 基座：

- `tsconfig.base.json`
- `tsconfig.lib.json`
- `tsconfig.react.json`
