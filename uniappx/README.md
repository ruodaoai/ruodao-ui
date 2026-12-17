# ruodaoUI X 0.2.0

在 HBuilderX 中导入包含 manifest.json 的目录。`uni-app-x.vapor` 已开启，使用组合式 API 和 `<script setup lang="uts">`。本工程由 HBuilderX 5.34 编译器检查过 Android 蒸汽模式和普通 Web 构建。未包含签名、AppID、云服务和业务后端。发布时使用自己的配置。

- X-001 数码商城，调整数量并查看本地购物车合计。
- X-002 旅行阅读，点击文章卡展开正文。
- X-003 习惯打卡，切换事项更新完成进度。
- X-004 组件预览，体验组件与事件。

入口为 `pages/index/index.uvue`，可用 `?demo=2&lang=en` 等参数切换。复制 `components/`、`static/` 到 uni-app x 工程根目录即可按 easycom 规则引用。商品卡使用 `rd-stepper`。`rd-button` 发出 `press`，`rd-stepper`、`rd-switch`、`rd-product` 发出 `change`，`rd-article` 发出 `read`。`rd-badge`、`rd-section` 和 `rd-meter` 负责展示。所有状态仅保存在当前页面。

## English

Import the project into HBuilderX. The App target enables Vapor. Use the included H5 preview for browser interaction. Copy `components/` and `static/` into your project to reuse all eight easycom components. The store, journal and habit tracker are local demonstrations. No order or payment is sent. Tap EN to switch language.

The product imagery and lighthouse were generated with gpt-image-2.6. The lake photograph is from [Unsplash](https://images.unsplash.com/photo-1470770841072-f978cf4d019e) and the hillside photograph from [Unsplash](https://images.unsplash.com/photo-1469474968028-56623f02e42e).
