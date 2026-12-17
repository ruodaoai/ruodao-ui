import { translate, type Locale } from './locale.js'
export type Device = 'PC' | 'M'
export const primitives = {
  button: ['按钮', '开始使用', ''],
  input: ['输入框', '项目名称', '输入项目名称'],
  select: ['下拉选择', '工作空间', '产品组,运营组,研发组'],
  switch: ['开关', '开启消息提醒', ''],
  checkbox: ['复选框', '记住我的选择', ''],
  slider: ['滑块', '界面亮度', '65'],
  tabs: ['选项卡', '概览,动态,文件', ''],
  badge: ['徽标', '进行中', ''],
  avatar: ['头像', '陈晓', '产品设计师'],
  progress: ['进度条', '项目进度', '72'],
  alert: ['提示条', '保存成功', '所有更改已保存至本地。'],
  card: ['信息卡片', '工作空间', '集中管理团队的文件、成员和访问权限。'],
  accordion: ['折叠面板', '如何开始搭建？', '选择预设或拖入组件，在属性栏修改内容。'],
  pagination: ['分页', '页码', '5'],
} as const
export const sections = {
  insight: ['BI 分析', '经营分析', '本月销售额,活跃用户,订单数,转化率'],
  deals: ['CRM 商机', '销售管道', '需求确认,方案沟通,商务谈判,赢单'],
  mall: ['多商户商城', '好物，来自每一家', '品牌直营,独立商家,企业采购'],
  console: ['系统管理', '用户管理', '管理员,运营,访客'],
  journal: ['博客文章', '沿着海岸线，走向那座灯塔', '在大西洋的尽头，记录光、风和一座孤独的灯塔。'],

  nav: ['顶部导航', 'Nova', '产品,解决方案,资源,关于我们'],
  hero: ['首屏横幅', '创造无限可能', '从想法到产品，让团队的每一步更高效。'],
  features: ['特色服务', '产品亮点', '多端适配,团队协作,安全可靠'],
  stats: ['指标卡', '经营概览', '销售额,订单数,客户数,转化率'],
  reports: ['数据图表', '营收趋势', '渠道分布'],
  table: ['数据表格', '最近订单', '订单编号,商品名称,订单金额,状态'],
  goods: ['商品陈列', '精选商品', 'chair,sofa,lamp,cushion'],
  article: ['资讯列表', '编辑推荐', 'lake,road,forest'],
  contact: ['联系表单', '联系我们', '留下邮箱，我们将与你联系。'],
  footer: ['页脚', 'Nova Studio', '用心创造美好体验'],
  dashboard: ['管理工作台', '经营概览', '销售额,订单数,客户数,转化率'],
  chat: ['智能对话', '今天想做点什么？', '总结文档,帮我写作,生成创意'],
  cover: ['图文封面', '山海之间', '发现值得收藏的旅行故事。'],
  story: ['门户焦点', '城市的另一面', '一座城市，两种生活方式。'],
  products: ['商品详情', '运动系列', '舒适与功能的完美平衡。'],
  booking: ['预约服务', '预订服务', '选择到店日期'],
  plans: ['订阅定价', '选择适合你的方案', '个人版,专业版,团队版'],
  board: ['任务看板', '产品迭代', '待处理,进行中,已完成'],
  login: ['登录表单', '欢迎回来', '使用工作邮箱继续'],
  community: ['社区动态', '发现', '分享新鲜事'],
} as const
export const blocks = { ...primitives, ...sections }
export type Kind = keyof typeof blocks
export type Block = {
  kind: Kind
  title: string
  text: string
  action: string
  image?: string
  span?: 1 | 2
  align?: 'start' | 'center' | 'end'
}
export type Layout = {
  locale?: Locale
  id: string
  name: string
  category: string
  device: Device
  style: string
  tags: string
  theme: string
  brand: string
  accent: string
  blocks: Block[]
}
export function block(
  kind: Kind,
  title: string = blocks[kind][1],
  text: string = blocks[kind][2],
  action = '',
  image?: string,
): Block {
  const asset =
    image ??
    ({ cover: 'lake', story: 'city', products: 'shoe', login: 'hill' } as Partial<Record<Kind, string>>)[
      kind
    ]
  return {
    kind,
    title,
    text,
    action: action || (kind === 'story' ? '阅读报道' : kind === 'products' ? '加入购物车' : ''),
    ...(asset ? { image: asset } : {}),
  }
}
const b = block
const nav = (brand: string, items?: string) => b('nav', brand, items)
const all: Layout[] = []
function add(
  number: number,
  name: string,
  category: string,
  style: string,
  tags: string,
  theme: string,
  brand: string,
  accent: string,
  content: Block[],
) {
  for (const device of ['PC', 'M'] as const) {
    all.push({
      id: `${device}-${String(number).padStart(3, '0')}`,
      device,
      name,
      category,
      style,
      tags,
      theme,
      brand,
      accent,
      blocks: content.map((item) => ({ ...item })),
    })
  }
}
add(
  1,
  'Orbit · 科技产品官网',
  '企业官网',
  '暗色科技',
  'SaaS 科技 星空 紫色 渐变 落地页 landing page 开发者',
  'orbit',
  'Orbit',
  '#8360ff',
  [
    nav('Orbit', 'Product,Solutions,Developers,Pricing'),
    b(
      'hero',
      'Build beyond limits.',
      'The intelligent workspace to build, launch, and scale your next big idea.',
      'Get started',
      'night',
    ),
    b('features', 'One platform, endless possibilities', 'Develop faster,Deploy globally,Scale securely'),
    b('plans', 'Plans for everyone', 'Starter,Pro,Enterprise'),
    b('footer', 'Orbit', 'Built for creators'),
  ],
)
add(
  2,
  'FlowDesk · 数据工作台',
  '管理后台',
  '简约浅色',
  'ERP 后台管理 数据看板 销售 蓝色 仪表盘 统计 进销存 dashboard',
  'flow',
  'FlowDesk',
  '#375eff',
  [
    b('dashboard', '数据概览', '总销售额,订单总数,新增客户,转化率'),
    b('reports', '销售趋势', '销售渠道'),
    b('table'),
  ],
)
add(
  3,
  'Forma · 家居商城',
  '电商零售',
  '自然极简',
  '家具 暖色 生活方式 购物 商城 品牌 零售 shop',
  'forma',
  'Forma',
  '#493d32',
  [
    nav('Forma', 'Shop,Collections,About,Journal'),
    b(
      'hero',
      'Designed for\nslow living.',
      'Thoughtful furniture for everyday moments.',
      'Shop collection',
      'chair',
    ),
    b('goods', 'New arrivals'),
    b('footer', 'Forma', 'Objects for everyday living'),
  ],
)
add(
  4,
  '山屿 · 旅行门户',
  '内容门户',
  '清新自然',
  '户外 山野 摄影 旅游 攻略 杂志 文旅 内容',
  'travel',
  '山屿',
  '#216859',
  [
    nav('山屿', '探索目的地,旅行灵感,精选路线,旅行日志'),
    b('cover', '山野之间，自在出发', '在雪山、湖泊与森林里，找到你的下一场旅行。', '探索目的地', 'lake'),
    b('article', '当季旅行灵感', 'trip,hill,road'),
    b('booking', '预订旅行咨询'),
  ],
)
add(
  5,
  'Muse · AI 对话助手',
  'AI 应用',
  '柔和渐变',
  'AI 聊天 人工智能 多模态 智能体 对话 大模型 Chatbot',
  'muse',
  'Muse AI',
  '#7958ee',
  [b('chat', '今天，想一起创造什么？', '灵感创作,总结文档,编写代码,分析数据')],
)
add(
  6,
  'Vanta · 设计工作室',
  '个人作品',
  '视觉海报',
  '设计师 portfolio 作品集 创意 平面 字体 排版 时尚 个人 黑白',
  'studio',
  'VANTA®',
  '#202020',
  [
    nav('VANTA®', 'Work,Studio,Contact'),
    b(
      'cover',
      'Independent\nDesign Studio.',
      'Branding, digital experiences & art direction.',
      'View work',
      'fashion',
    ),
    b('article', 'Selected work', 'shoe,office,city'),
    b('footer', 'VANTA®', 'Available for collaborations'),
  ],
)
add(
  7,
  '焦点 · CMS 新闻门户',
  '内容门户',
  '编辑排版',
  'CMS 资讯 新闻 媒体 文章 杂志 头条 政务',
  'news',
  '焦点周刊',
  '#d43b32',
  [
    nav('焦点周刊', '首页,城市,财经,商业,文化,专栏'),
    b('story', '重新认识一座城市的天际线', '建筑 · 城市观察', '阅读报道', 'city'),
    b('article', '今日精选', 'office,team,forest'),
    b('footer', '焦点周刊', '有深度的城市观察'),
  ],
)
add(
  8,
  '一刻 · 咖啡点单',
  '生活服务',
  '复古暖色',
  '小程序 点餐 外卖 咖啡 门店 到店自取 餐饮 菜单 会员',
  'cafe',
  '一刻咖啡',
  '#80442b',
  [
    nav('一刻咖啡', '门店,订单,会员中心'),
    b('cover', '今日，来杯好咖啡', '手工烘焙 · 新鲜现磨', '立即点单', 'coffee'),
    b('goods', '人气推荐', 'coffee,food,latte'),
    b('booking', '预订到店自取'),
  ],
)
add(
  9,
  'Arc · 运营分析',
  '管理后台',
  '深色数据',
  '深色 暗色 绿色 金融 数据大屏 投资 资产 财务 ERP',
  'arc',
  'Arc Finance',
  '#45dfae',
  [
    b('dashboard', '资产总览', '资产余额,本月收入,本月支出,投资收益率'),
    b('reports', '资产走势', '投资组合'),
    b('table', '交易记录', '流水号,项目,金额,状态'),
  ],
)
add(
  10,
  'Sprint · 项目协作',
  '管理后台',
  '高效办公',
  '任务 项目管理 协作 看板 进度 OA 办公 团队 kanban',
  'sprint',
  'Sprint',
  '#6554e8',
  [b('board', '产品研发看板', '待处理,进行中,已完成'), b('progress', '迭代进度', '62')],
)
add(
  11,
  '知行 · 在线课堂',
  '教育学习',
  '活力明亮',
  '在线教育 学习 课程 培训 学校 校园 知识付费',
  'learn',
  '知行学堂',
  '#2657d5',
  [
    nav('知行学堂', '发现课程,学习计划,我的课程'),
    b('cover', '学点真正有用的。', '项目实战与专业导师，陪你掌握新技能。', '查看课程', 'team'),
    b('article', '热门课程', 'laptop,office,team'),
    b('plans', '学习会员', '体验版,进阶版,全站通'),
  ],
)
add(
  12,
  'Stride · 运动新品',
  '电商零售',
  '潮流动感',
  '鞋服 运动 产品详情 购物车 品牌 潮牌 新品',
  'stride',
  'STRIDE',
  '#1b1b1b',
  [
    nav('STRIDE', 'New,Women,Men,Running'),
    b('products', 'Aero Runner 02', '全新轻盈缓震系列', '加入购物车', 'shoe'),
    b('goods', '你可能也喜欢', 'fashion,shoe,gym,shoe'),
  ],
)
add(
  13,
  '绿洲 · 同城社区',
  '社交社区',
  '轻盈卡片',
  '社交 社区 小程序 论坛 动态 信息流 分享 兴趣',
  'social',
  '绿洲',
  '#007f69',
  [nav('绿洲', '动态,同城,关注'), b('community', '社区动态', '分享你的生活')],
)
add(
  14,
  '栖居 · 房源预订',
  '生活服务',
  '通透雅致',
  '房产 看房 公寓 租房 民宿 酒店 预订 预约 小程序 本地生活',
  'home',
  '栖居',
  '#15554c',
  [
    nav('栖居', '寻找房源,我的预约,联系管家'),
    b('cover', '把旅途，过成生活', '从城市公寓到山间别墅，发现心仪的家。', '在线预约', 'house'),
    b('booking', '预约看房'),
    b('article', '更多精选房源', 'house,hill,office'),
  ],
)
add(
  15,
  '森合 · 集团官网',
  '企业官网',
  '商务专业',
  '企业 集团 B2B 制造业 服务 公司 官网 招聘 建筑 蓝色',
  'group',
  '森合集团',
  '#0a54af',
  [
    nav('森合集团', '关于森合,产业布局,集团动态,联系我们'),
    b('cover', '连接城市，共筑未来', '为全球城市提供可持续的智慧空间解决方案。', '了解业务', 'city'),
    b('features', '集团业务', '城市规划,绿色基建,智慧运营'),
    b('contact'),
    b('footer', '森合集团', '共筑未来'),
  ],
)
add(
  16,
  'Pulse · 健身预约',
  '生活服务',
  '高对比',
  '健身 运动 预约 私教 课程 训练 小程序 健康',
  'pulse',
  'PULSE',
  '#254b32',
  [
    nav('PULSE', '训练营,课程,预约'),
    b('cover', 'MOVE STRONG.', '科学训练，每一步都算数。', '预约体验', 'gym'),
    b('booking', '预约训练课程'),
    b('plans', '会员计划', '体验卡,月卡,年卡'),
  ],
)
add(
  17,
  'Link · 账号登录',
  '通用页面',
  '简洁留白',
  '认证 注册 登录 账号 表单 身份 工作空间 login',
  'link',
  'Link',
  '#385ff5',
  [b('login', '欢迎回来', '登录 Link 团队工作空间', '登录', 'hill')],
)
add(
  18,
  'Echo · 开发者平台',
  'AI 应用',
  '极简技术',
  'API 模型 技术 文档 服务 订阅 定价 AI 开发者',
  'echo',
  'Echo API',
  '#181a23',
  [
    nav('Echo API', '产品,文档,定价'),
    b('plans', '从个人实验到企业规模', '开发者,专业版,企业版'),
    b('accordion', '可以随时切换方案吗？', '可在下个结算周期自由更改套餐。'),
    b('contact', '申请企业试用'),
  ],
)
add(
  19,
  'Prism · BI 分析中心',
  '数据智能',
  '深色科技',
  'BI 企业分析 可视化 报表 business intelligence analytics dashboard metrics 数据分析',
  'prism',
  'Prism',
  '#63e6cd',
  [b('insight')],
)
add(
  20,
  'Relay · CRM 客户管理',
  '管理后台',
  '高效办公',
  'CRM 商机 客户管理 销售管道 leads pipeline sales customer',
  'relay',
  'Relay',
  '#6449e6',
  [b('deals')],
)
add(
  21,
  'Market · 多商户商城',
  '电商零售',
  '活力橙色',
  'B2B2C B2B 多店 多商家 多商户商城 采购 批发 购物 mall marketplace ecommerce vendors shopping',
  'market',
  'Market',
  '#ea5525',
  [b('mall')],
)
add(
  22,
  'Atlas · 系统管理后台',
  '管理后台',
  '商务蓝白',
  'Vben Vue Vben Admin 后台管理系统 系统管理 权限 角色 用户管理 admin RBAC roles access',
  'atlas',
  'Atlas',
  '#2563eb',
  [b('console')],
)
add(
  23,
  'Tide · 独立博客',
  '个人作品',
  '杂志排版',
  '博客 个人博客 日志 随笔 写作 摄影 blog journal writing photo editorial',
  'tide',
  'Tide',
  '#145e59',
  [b('journal', undefined, undefined, '阅读全文', 'coast')],
)
export const templates: readonly Layout[] = all
export const categories = Array.from(new Set(all.map((t) => t.category)))
export function localize(t: Layout, locale: Locale): Layout {
  if (locale !== 'en' || t.locale === 'en') return t
  return {
    ...t,
    locale,
    name: translate(t.name),
    style: translate(t.style),
    category: translate(t.category),
    brand: translate(t.brand),
    tags: translate(t.tags),
    blocks: t.blocks.map((b) => ({
      ...b,
      title: translate(b.title),
      text: translate(b.text),
      action: translate(b.action),
    })),
  }
}
export function getTemplate(id: string, locale: Locale = 'zh-CN'): Layout {
  const t = all.find((x) => x.id === id.toUpperCase())
  if (!t) throw new RangeError(`未知模板 ${id}`)
  return localize(structuredClone(t), locale)
}
export function recommend(query: string, device?: Device): Layout[] {
  const q = query.trim().toLowerCase(),
    id = q.match(/\b(?:pc|m)-\d{3}\b/i)?.[0] ?? q.match(/(?:pc|m)-\d{3}/i)?.[0]
  if (id) return all.filter((t) => t.id.toLowerCase() === id)
  const mode = device ?? (/手机|移动|小程序|mobile/.test(q) ? 'M' : 'PC')
  const priority = /b2b2c|多商户|多商家|marketplace/.test(q)
    ? 'market'
    : /vben|rbac|后台管理系统/.test(q)
      ? 'atlas'
      : /crm|客户关系|客户管理|商机/.test(q)
        ? 'relay'
        : /\bbi\b|BI分析|商业智能|business intelligence/i.test(q)
          ? 'prism'
          : /blog|博客/.test(q)
            ? 'tide'
            : ''
  const score = (t: Layout) =>
    (priority && t.theme === priority ? 100 : 0) +
    Array.from(
      new Set([
        t.name,
        t.category,
        t.style,
        translate(t.category),
        translate(t.style),
        ...t.tags.split(' '),
        ...translate(t.tags).toLowerCase().split(' '),
      ]),
    ).reduce((n, key) => n + (key.length > 1 && q.includes(key.toLowerCase()) ? key.length + 2 : 0), 0)
  return all.filter((t) => t.device === mode).sort((a, b) => score(b) - score(a))
}
export function promptFor(t: Layout) {
  if (t.locale === 'en')
    return `Use ruodaoUI ${t.id} (${t.name}) for ${t.device === 'M' ? 'mobile' : 'desktop'}. Use getTemplate('${t.id}', 'en') and the ${t.style} style with accent ${t.accent}. Reuse ${t.blocks.map((b) => b.kind).join(', ')}. Read AI.en.md, handle loading, errors, empty states and keyboard access, and connect real data only when provided.`
  return `请使用 ruodaoUI 的 ${t.id}「${t.name}」开发${t.device === 'M' ? '手机端' : 'PC 端'}${t.category}。风格为${t.style}，主色 ${t.accent}。复用 ${t.blocks.map((x) => x.kind).join('、')} 区块。依据 AI.md 导入 getTemplate、Page 和样式，保持版式和交互层次，补齐加载、空态、错误及键盘操作。数据与接口按我的业务需求实现，不编造请求结果。`
}
