# ruodaoUI

[简体中文](README.md) · [English](README.en.md)

面向 AI 编程的 React 双端 UI 框架、组件库、模板和可视化搭建台。

**在线地址：<https://ruodaoui.ruodao.com/>** · GitHub：<https://github.com/ruodaoai/ruodao-ui>

## 这是什么

ruodaoUI 把「给 AI 一份可执行的界面规范」做成可复用资产：

- 46 套带编号的双端模板（`PC-001` ~ `PC-023` 与同号 `M` 版），覆盖企业官网、管理后台、电商零售、内容门户、CMS、AI 应用、BI、CRM、B2B2C 多商户商城、系统管理后台和独立博客。
- 14 个 React 基础组件和 25 个页面区块，可在浏览器里体验真实交互、复制代码或拖入画布。
- 在线可视化编辑器：拖拽排序、属性编辑、主题色、PC / 手机切换、本地草稿、撤销重做，支持导出 TSX / JSON / AI 提示词。
- 中英文国际化（`zh-CN` / `en`）。
- uni-app x 蒸汽模式专区（`.uvue` / `uts`，8 个 easycom 组件与 4 个演示案例）和微信原生小程序示例。
- 面向代码 AI 的文档与清单：`AI.md` / `AI.en.md`、`registry.json` / `registry.en.json`，可直接交给 AI 按编号选型或根据场景推荐。

## 在线体验

打开 <https://ruodaoui.ruodao.com/>：

- 模板广场：`#gallery`
- 基础组件：`#components`
- uni-app x 专区：`#uni`
- AI 开发文档：`#docs`
- 在线搭建：`#edit/PC-001`、`#edit/M-003`、`#edit/blank/PC-002`
- 固定预览：`#preview/PC-019`

## 模板目录

| 编号 | 场景 |
| --- | --- |
| PC-001 ~ PC-018 / M-001 ~ M-018 | 科技官网、数据工作台、家居商城、内容门户、AI 对话、作品集、CMS、咖啡点单、运营后台、项目协作、在线课程、运动产品、社交内容、房产预订、集团官网、健身预约、账号登录、开发者平台 |
| PC-019 / M-019 | BI 数据分析中心（Prism） |
| PC-020 / M-020 | CRM 客户与销售管道（Relay） |
| PC-021 / M-021 | B2B2C 多商户商城（Market） |
| PC-022 / M-022 | 系统管理后台（Atlas，Vben 风格） |
| PC-023 / M-023 | 独立博客（Tide） |

每个 PC 编号都有同号 M 手机版。有明确需求时可以直接指定编号，例如 `PC-022`；不确定时把场景和风格告诉 AI，让它从目录里选。

## 快速开始

需要 Node.js 22.12+ 和 npm。

```sh
npm ci
npm run dev
```

浏览器打开 <http://127.0.0.1:5183/>。

```sh
npm run build      # 生成 dist/ 静态站
npm run lib        # 编译 lib/ 并生成 AI.md、registry.json、public/ruodao-ui.tgz
npm test           # 单测：编号、选型、SSR、素材与中英文一致性
npm run check:ui   # 开发站或预览站启动后运行浏览器全量测试
```

## 给 AI 使用

1. 把 `AI.md`（英文用 `AI.en.md`）和 `registry.json`（英文用 `registry.en.json`）交给代码 AI。
2. 在 React 19 项目中安装组件包：`npm install ./ruodao-ui.tgz`，并引入 `ruodao-ui/style.css`。
3. 指定编号或让 AI 根据场景选型；AI 通过 `getTemplate(id, locale)` 获取可编辑布局，再用 `<Page layout={layout} />` 渲染。

```tsx
import { getTemplate, Page } from 'ruodao-ui'
import 'ruodao-ui/style.css'

const layout = getTemplate('PC-022', 'zh-CN')

export default function App() {
  return <Page layout={layout} />
}
```

`AI.md` 包含组件接口、编号目录、选型规则、扩展约定和验收要求；`registry.json` 是结构化清单。在线站点还可以直接下载 `ruodao-ui.tgz`、`AI.md` 和 `registry.json`。

## 项目结构

- `ui/`：可复用组件库（注册表、基础组件、页面区块、渲染器、设计变量与素材）
- `app/`：模板站与可视化编辑器
- `scripts/`：组件库打包、文档生成与 AI 使用说明源文件
- `tests/`：单测与 Playwright 浏览器测试
- `uniappx/`：uni-app x 蒸汽模式工程；`public/uni-x/` 为已编译 H5
- `miniprogram/`：微信原生小程序点单示例
- `public/`：站点静态文件与下载包

## 部署

`npm run build` 生成静态 `dist/`，采用 hash 路由与相对路径（`base: './'`），可部署在域名根路径或任意子路径。线上站点部署在 <https://ruodaoui.ruodao.com/>。

## 说明

- 模板与示例交互使用本地演示数据，不含真实服务端、支付、鉴权、云同步或模型请求。
- M 系列为移动 Web；原生微信小程序见 `miniprogram/`；uni-app x 请使用 HBuilderX 打开 `uniappx/`，组件与工程下载包在 `public/`。
- 图片与设计参考来源见 [CREDITS.md](CREDITS.md)。
