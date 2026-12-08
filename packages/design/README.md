# @yaniverse/design

Yaniverse 的设计底座：色板引擎、主题 CSS、Tailwind recipe 与构建插件。

## 安装

```bash
pnpm add @yaniverse/design
```

## 入口

| 入口 | 内容 |
| --- | --- |
| `@yaniverse/design/recipes` | 组件 recipe（`*Recipe`）与变体/部件类型 |
| `@yaniverse/design/styling` | `cn` / `tv` 类名合并与 recipe 工厂 |
| `@yaniverse/design/presets` | 跨 recipe 共享的样式原子（focus / intent / field 等） |
| `@yaniverse/design/colors` | OKLCH 色板计算、主题生成、颜色工具 |
| `@yaniverse/design/colors/scales` | 内置 Radix 色板的 OKLCH 元组 |
| `@yaniverse/design/styles.css` | 全局 token、色板变量、动画、工具类 |
| `@yaniverse/design/plugins/vite` | 把主题 palette 生成到磁盘的 Vite 插件 |
| `@yaniverse/design/plugins/nitro` | Nitro 版本的主题 CSS 插件 |

## 主题插件

```ts
import { createDesignPlugin } from '@yaniverse/design/plugins/vite'
import { designConfig } from './design.config'

export default defineConfig({
  plugins: [
    createDesignPlugin({
      palette: designConfig.palette,
      outputPath: 'src/styles/design-theme.gen.css',
      configFile: 'design.config.ts',
    }),
  ],
})
```

`outputPath` 不传时不落盘；`configFile` 只在 dev 下用于监听配置变化。Nitro 插件
`createDesignNitroPlugin` 接受同样的 `palette` / `selectors` / `outputPath`。

## 开发

```bash
pnpm --filter @yaniverse/design build        # 生成产物 + tsdown
pnpm --filter @yaniverse/design test
pnpm --filter @yaniverse/design typecheck
```

生成文件统一使用 `.gen` 后缀并入库：`src/colors/scales-compact.gen.ts`、
`src/styles/colors.gen.css`、`src/icon-inventory.gen.ts`。`biome.gen.css` 只服务
Biome/IDE 的类排序，不进入发布包。

## License

MIT
