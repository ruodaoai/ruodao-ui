# ruodaoUI · 给代码 AI 的使用说明

在线站点：https://ruodaoui.ruodao.com/

## 任务约定

先识别用户要做的端型、行业、主操作、内容密度和视觉气质。从下表选择一个主模板，说明所选编号和原因，然后直接落地代码并检查实际页面。用户指定编号时优先使用它。PC-002 和 M-002 分别表示同一场景的桌面和手机 Web 布局。未知编号要说明并给出接近的候选。不要凭空补编号。

- 例如“用 PC-002 做采购 ERP”。保留侧栏、指标、趋势和订单表，把文案和数据改成采购业务，补筛选、明细与异常状态。
- 例如“给独立家具品牌做温暖、克制的双端商城”。选 PC-003 和 M-003，保持暖灰、衬线标题和大幅产品图，手机端图文改为纵向。一个自适应网站用 PC 版即可，它会随容器变窄自动折叠。M 版用于独立的移动页面，最大宽度 480px。
- 例如“做一款咖啡自提微信小程序”。选择 M-008。原生工程使用随附的 `miniprogram` 目录，微信端不要直接引用 React DOM。其他 M 编号为移动 Web，需要时将区块层次映射到 WXML、WXSS 与 Page 数据。
- 自动选型可先用 `recommend('深色金融数据看板', 'PC').slice(0, 3)` 召回候选，再按业务判断。它根据本地词条排序，弱匹配时请结合目录判断，不依赖外部模型。

## 语言与新增场景

首选 `getTemplate('PC-019','zh-CN')` 或 `getTemplate('M-019','en')`。英文说明与清单位于 AI.en.md 和 registry.en.json。使用 `recommend('CRM sales pipeline')` 选取场景，再通过 `getTemplate` 获取对应语言副本。站点按浏览器语言选择初始语言，手动切换优先，草稿按语言分开保存。

019 为 BI，020 为 CRM，021 为 B2B2C 多店购物车，022 为侧栏、页签及账号角色管理，023 为图文博客。以上为交互模板，账号角色切换只操作内存状态，权限和订单验证应在服务端完成。可通过 `wrap` 替换业务区块。

uni-app x 工程位于 ruodao-x.zip，单独组件包为 ruodao-x-kit.zip。X-001 数码商城，X-002 阅读，X-003 习惯打卡，X-004 组件预览。在 HBuilderX 中打开工程，沿用 manifest.json 的 `uni-app-x.vapor`，用 `<script setup lang="uts">` 组合式 API。组件标签为 rd-button、rd-badge、rd-section、rd-switch、rd-stepper、rd-meter、rd-product 和 rd-article，不能直接在 React DOM 中加载。站点的交互案例运行 H5 产物。

## 接入项目

使用 React 19、TypeScript、ESM。优先检查项目中已有的 ruodao-ui。若使用下载包，把 `ruodao-ui.tgz` 放在项目根目录，运行 `npm install ./ruodao-ui.tgz`。若从网站读取本文，包与 `registry.json` 位于本文同级目录。开发本仓库时可直接从 `ui/index.ts` 导入并加载 `ui/style.css`。无需从公共 npm 查找同名组件。Next.js 交互入口使用客户端组件，样式在应用入口加载。

只有本文且没有包或源码时，按下方目录、区块顺序、样式约束和已有技术栈实现相同结构。使用真实 HTML 控件与语义标签。明确说明采用了按规范重建的版本。不要生成指向不存在模块的 import。

```tsx
import { Page, block, getTemplate, Button, Card } from 'ruodao-ui'
import 'ruodao-ui/style.css'

const layout = getTemplate('PC-002')
layout.blocks[0].title = '采购概览'
layout.blocks[0].text = '采购金额,订单数,供应商,到货率'
layout.blocks.push(block('alert', '示例数据', '业务上线前替换数据源'))

export default function App() {
  return <Page layout={layout}
    onAction={(action, item) => console.log(item.kind, action)}
    wrap={(node, index) => layout.blocks[index].kind === 'table'
      ? <Card><Button onClick={() => window.print()}>打印采购单</Button></Card>
      : node} />
}
```

`getTemplate(id)` 返回可编辑副本。`templates`、`recommend()` 与 `blocks` 用来读取目录。不要直接修改共享目录。`block(kind, title?, text?, action?, image?)` 生成单个区块，可对 `layout.blocks` 插入、重排或删除。`Page` 支持 `onAction(label, block)` 处理导航、卡片、提交等示例动作。要获取受控表单数据、接入真实报表或改造复杂交互，请用 `wrap(node,index)` 替换相应区块，复用下方控件。示例的统计数值、订单和部分交互是演示数据，未连接支付、鉴权、模型或后台。不要把示例回调当成请求成功。

## 编号目录

<!-- catalog -->

## 组件 API

- 从包根导入 `Button`、`Input`、`Select`、`Slider`、`Switch`、`Checkbox`、`Card`，分别沿用对应原生控件属性。Switch 与 Checkbox 用 children 作可见标签。Button 默认 `type="button"`，提交表单时显式设为 submit。
- `Badge` 使用 children，`Avatar` 传 name，`Progress` 传 title 和 0 到 100 的 value，`Accordion` 与 `Alert` 传 title 和 children。`Tabs` 传 items、从 0 起算的 value 与 onChange，`Pagination` 传 count、从 1 起算的 value 与 onChange。
- 页面由 `id / device / name / category / style / tags / theme / brand / accent / blocks` 组成。区块包含 `kind / title / text / action / image?`。基础控件另有 `span`（1 半行、2 整行）及 `align`（start、center、end）。半行布局在窄屏自动堆叠。列表项通过英文逗号分隔。图片用清单里的本地资源标识。模板数据不可执行，不向用户配置中写入脚本。

<!-- blocks -->

## 视觉与验收

1. 每屏一个主要动作。以 4px 为间距基数，卡内 16–24px、PC 栏间 20–28px、手机侧边 16–20px。PC 数据页保留约 204px 侧栏，手机折叠导航，指标双列、图表单列，表格独立横滚。门户首屏先给焦点内容和栏目，电商页保留商品、价格、规格和行动按钮。
2. 从 `layout.accent` 与 `--rd-accent` 设置主色。在 `.rd` 内可调整 `--rd-ink`、`--rd-muted`、`--rd-surface`、`--rd-line`、`--rd-radius`、`--rd-font` 和按钮的 `--rd-contrast`。保持文字对比度和可见焦点。避免无关渐变、重复卡片、空洞标语和不能操作的按钮。主题中的专属插画、星球光效等有独立配色。
3. 使用已有图片或适合业务的合法资源。表单有可见标签与验证反馈，异步请求有加载、空、成功与错误态。没有真实接口时明确标记演示，勿记录密码等敏感信息。
4. 在 390px 与 1440px 下检查导航、长标题、列表、弹窗和关键路径。键盘可操作，尊重减少动效偏好。交付时给出使用编号、代码路径、启动与构建命令、测试结论和未接入项。

编号选型思路参考 [yang0/handraw-style](https://github.com/yang0/handraw-style)，设计参考及演示素材出处见 CREDITS.md。
