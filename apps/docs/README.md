# Yaniverse 文档站

Yaniverse UI 的组件文档站：每个组件的交互示例、Props/variants/data 属性/CSS 变量参考。

技术栈：[Astro](https://astro.build) + [Starlight](https://starlight.astro.build) + React islands + Tailwind CSS。

## 常用命令

```sh
pnpm dev            # 开发服务器（localhost:4321）
pnpm build          # 生产构建（dist/）
pnpm test           # scripts 单元测试（node:test）
pnpm gen            # 重新生成 docs 数据（typedoc → 数据生成 → 只格式化生成的 JSON）
pnpm gen --check    # 校验生成物是否与当前源码一致（不写文件）
pnpm gen --prune    # gen + 清理仅含生成物的孤儿目录
pnpm gen --local    # gen + 刷新 timestamps（本地提交前用，CI 不跑时间）
pnpm gen timestamps # 单独更新页面 lastUpdated 清单（需要完整 git 历史）
pnpm gen icons      # 重新生成 docs 站图标（docs 面全名清单）
pnpm gen examples   # 重新生成示例清单
pnpm check          # 构建前检查：Sätteri 版本 / i18n / examples manifest / example texts
pnpm exec astro check  # Astro 文件类型检查
```

`pnpm check` 无参数跑默认门禁集；`pnpm check --list` 查看检查 id 与说明，`pnpm check <id>` 只跑单项检查。
`pnpm gen` 无参数生成全部已配置框架；`pnpm gen react` 可显式指定框架，`pnpm gen --help` 查看全部用法。

## 前置构建

docs 的类型检查与构建消费 workspace 包的**构建产物**（`@yaniverse/toolkit` / `@yaniverse/design` / `@yaniverse/react`）。干净 clone 首次跑 `pnpm dev` / `pnpm build` / `pnpm typecheck` 前先构建它们：

```sh
pnpm --filter @yaniverse/toolkit build
pnpm --filter @yaniverse/design build
pnpm --filter @yaniverse/react build
```

CI 已按此顺序构建。`pnpm gen` 同样依赖 toolkit 与 design 的构建产物（提取时读取 recipe 与类型），跑它之前要先完成上面的构建。

`gen` 主控先通过 TypeDoc API 产出中间产物（`apps/docs/.cache/typedoc/react.gen.json`，按框架一份，不进 git），再从 `@yaniverse/react` 源码提取每个组件的 props 与 variants（recipe 运行时），产出 `src/catalog/react/components/<name>/react.gen.json`；同一份 typedoc raw 还产出 `src/catalog/react/hooks/data.gen.json` 与 `src/catalog/react/utils/data.gen.json`（桶导出的函数/签名参数/@example/公开类型源码）。同目录下的 `overrides.<lang>.yaml` 是组件级人工覆盖层：来自 ark 的英文注释、data 属性清单按 part 写在里面，以及 `examples.<示例>.<键>` 的示例注解文案（源码注释里写 `{{键}}`）；`src/catalog/react/overrides.<lang>.yaml` 是框架级共享覆盖层，`componentProps.<prop>.description` 一处维护跨组件的通用 prop 文案（如 `asChild` / `classNames` / `styles`），优先级为组件级 > 框架级 > 源码提取描述。运行时与 `react.gen.json` 合并——数据文件不被改写。YAML 头部的 `# yaml-language-server: $schema=` 让编辑器分别按 `src/catalog/schema/components.gen.json` 与 `src/catalog/schema/framework.gen.json` 补全和查错。改了组件源码或新增组件后跑一次。

`gen --check` 只做语义比较（忽略 JSON 排版差异），有差异时列出过期文件和 schema 并退出 1，不写工作区；CI 在 docs build 前会重新跑 `gen`，可用该命令本地核对仓库 catalog 是否与源码同步。`gen --prune` 会清理仅含 `react.gen.json`（或空子目录）的孤儿组件目录；含手写 `overrides`/`examples` 等文件的目录只警告、不删除。

`gen` 结束时输出一行提取统计（components/parts/props/types、TypeDoc→TS fallback 次数、空 props part、缺 `@element`、缺 part/prop 描述；utility prop 的说明来自框架级 overrides，不计入缺描述，另含 hooks/utils 的函数与类型数），仅作提示，不阻断生成。

`gen timestamps` 只在本地产出 `src/catalog/timestamps.gen.json`：按页面取 mdx、`react.gen.json`、对应语言的组件级/框架级 `overrides.<lang>.yaml` 与 `examples/*.tsx` 的 git 最后时间（工作区有改动按当前时间），构建期只读清单，不在 CI/CF 的浅 clone 里算历史。CI 继续只跑 `gen`；提交前用 `gen --local` 或只跑 `gen timestamps`。

`gen icons` 调 design 的 `extractIconRecords`（从 `@iconify/json` 取数据），传入本站清单 `DOCS_ICON_NAMES`（`scripts/generate-icons.ts` 内全名字面量，IntelliSense 可直接预览），生成 `src/components/icons/icon-set.gen.ts`（进 git），由 `src/components/icons/icon.astro` 构建期内联渲染。文档站要新图标时：在本脚本清单加一条 `'tabler:<name>'` 再跑本命令。

## 目录结构

```bash
apps/docs/
├── astro.config.ts            # Starlight + React island + 主题插件 + API 段锚点插件
├── ec.config.mjs              # Expressive Code：codeblocks 插件 + 配色对齐
├── scripts/
│   ├── check.ts               # 检查主控入口（lib/checks/ 下逐项登记）
│   ├── generate.ts            # 生成主控入口（docs / icons / examples / timestamps）
│   ├── generate-docs-data.ts  # typedoc JSON → catalog/react/{components/*/react.gen.json,hooks/utils/data.gen.json}
│   ├── generate-icons.ts      # docs 清单 → design extractIconRecords → 纯数据产物
│   ├── lib/                   # 生成器实现段（导航 / 类型串 / recipe 轴 / props / part / 覆盖层校验）
│   │   ├── checks/            # 构建前检查实现（satteri-version / i18n / example manifest / example texts）
│   │   ├── frameworks/        # 框架适配器（react）
│   │   └── typedoc/           # TypeDoc：options / run / reader / strip-stdlib 插件
├── src/
│   ├── catalog/               # 一个组件在文档站的全部素材
│   │   ├── react/
│   │   │   ├── overrides.<lang>.yaml    # 框架级共享覆盖层（进 git）
│   │   │   └── components/<name>/
│   │   │       ├── react.gen.json       # gen 产物（进 git）
│   │   │       ├── overrides.<lang>.yaml # 组件级人工覆盖层（进 git）
│   │   │       └── examples/*.tsx       # docs 自己的可交互示例（Storybook 示例在 packages/react）
│   │   ├── schema/
│   │   │   ├── components.gen.json      # 组件级 overrides schema（生成物）
│   │   │   └── framework.gen.json       # 框架级 overrides schema（生成物）
│   │   ├── timestamps.gen.json          # 全站页面 lastUpdated 清单（本地生成）
│   │   └── ...
│   ├── components/
│   │   ├── api/               # component-api / part-api / part-element / props-table / data-attrs-table / cells
│   │   ├── playground/        # stage / example / variant-controls / variant-bridge
│   │   ├── ui/                # code / prose / table / table-row / segment-group / splitter
│   │   ├── icons/             # 图标数据 + icon.astro 渲染器
│   │   └── starlight/         # Starlight 覆盖件
│   ├── content/docs/          # <locale>/react/components/…；getting-started 在根层
│   ├── lib/                   # uid / api-sections / page-route / timestamps / locales / shiki
│   ├── middlewares/           # component-api / heading-ids / last-updated
│   ├── plugins/               # Sätteri hast 插件（api-section-id / link-safety）与共享类型
│   └── styles/global.css      # 官方 Tailwind 桥 + yaniverse 注入层
```
