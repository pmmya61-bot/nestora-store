# NESTORA 巢悦｜跨境 B2B 小家电独立站

**外贸、跨境电商与内容运营实习求职作品。** NESTORA 是本项目设定的虚构品牌。产品参数、价格、起订量、交期、工厂场景和客户评价均为模拟内容，无真实交易、检测、认证或销售业绩。与同名企业无关联。

An English-language wholesale storefront for a fictional appliance supplier. Buyers can explore eight models, review trade terms and try a quote request without sending any data.

![首页桌面预览](docs/home.webp)

## 一分钟体验

下载项目并解压，用浏览器打开 [index.html](index.html)，无需安装依赖。GitHub 文件预览只显示源码。

1. 从首页 **Explore the collection** 进入目录，选择 **Travel Kettles**。也可以点击导航栏放大镜，输入 TK-450。
2. 比较 TK-350 和 TK-450。两款起订量均为 200 件，模拟单价相差 4 美元。高配款增加 100 mL 容量、四档温控和数字显示。
3. 打开 **TK-450**，切换细节图和场景图，向下浏览同类对比、包装与交期。20 件一箱，按起订量订货共 10 箱。20–25 天为收到定金并确认设计稿后的生产时间，不含运输。
4. 点击 **Request a Quote**，核对自动带入的型号。用样例邮箱 alex@example.com 填写需求，例如 “Please quote 200 units with a branded sleeve for delivery to London.” 提交后查看演示反馈。

## Design Samples · 桌面系列

首页 Design Samples 区展示两款桌面设计样品。点击图片中的加号或名称即可查看详情，目录内选择 **Desk Collection** 可同时查看两款。导航搜索支持型号和英文品名。首屏后的 **Shop Now** 打开询盘页并预选 Desk Comfort Set（HM-300 与 MW-24）。套装按需询价，单品仍分别报价。

![桌面加湿器和电热杯垫](assets/images/brand/desk.webp)

| 样品 | 模拟单价 | MOQ | 采购关注点 |
| --- | ---: | ---: | --- |
| HM-300 桌面加湿器 | US$11.90 | 150 件 | 300 mL、两种出雾模式、USB-C 供电 |
| MW-24 电热杯垫 | US$8.50 | 200 件 | 24 W、杯底适配、报价不含杯子 |

## V2 设计与选型体验

- 为桌面和手机分别构图。暖灰墙面、木纹与金属反光贯穿八个型号，首页按场景、品类和系列引导选品。
- 从 **Compare the kettles** 直接进入双款对比。按品类分别对照流量与温升、容量与温控、功率与摇头功能。
- **Collection Highlights** 为编辑推荐。页面中的订单条件和质保说明用于模拟沟通，未声称真实销量或已获认证。

![旅行壶双款对比](docs/comparison.webp)

## 运营思路

| 工作环节 | 页面如何支持采购决策 |
| --- | --- |
| 品牌定位 | 面向进口商、零售商和酒店采购，以小空间使用场景串联即热式电热水器、旅行烧水杯和暖风机。 |
| 产品上架 | 三个核心品类各两款，另有两款桌面设计样品。统一维护型号、图片、报价和 MOQ，不同品类分别展示流量、容量或功率等关键指标。 |
| 英文详情 | 结合使用场景说明差异。两款热水器采用相同升温条件比较估算流量，避免脱离条件比较数字。 |
| 询盘设计 | 报价注明标准包装、运费与关税范围。详情页携带型号进入表单，采购方补充目的地、数量及定制要求。 |

### 手机详情与询盘预览

<img src="docs/product.webp" alt="手机上的 TK-450 详情页" width="23%"> <img src="docs/quote.webp" alt="带入 TK-450 的询盘表单" width="74%">

## 制作与运行

- wan 确定品牌与项目方向，Muse 审核方案及产品内容。Codex 辅助完成英文文案、模拟数据、静态页面开发和浏览器测试。AI 生成产品与工厂示意图，详见 [素材记录](CREDITS.md)。
- 使用原生 HTML、CSS、JavaScript。六个 HTML 文件覆盖首页、目录、详情、询盘、About 和 Contact。商品统一维护在 [products.js](assets/data/products.js)。运行时不需要构建、数据库或第三方服务。
- 站内询盘仅在浏览器校验并显示反馈，不向服务器发送、不写入站点存储。示例邮箱不可收信，请勿填写真实个人信息。
- 仓库根目录可直接作为 GitHub Pages 静态站点根目录。保留 index.html 与 assets 的相对位置，使用项目子路径即可访问。当前版本为本地展示包，尚未公开发布。

