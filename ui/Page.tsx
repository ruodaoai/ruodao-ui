import { useText, LocaleContext } from './locale.js'
import { Business } from './Business.js'
import { useId, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bell,
  Box,
  Blocks,
  ChevronDown,
  ChartNoAxesCombined,
  CircleDollarSign,
  CreditCard,
  Globe2,
  Heart,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Orbit,
  PanelLeft,
  Plus,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  UserRound,
  Users,
  Zap,
} from 'lucide-react'
import { Avatar, Badge, Button, Card, Input, Primitive, Select } from './primitives.js'
import { primitives, type Layout, type Block } from './registry.js'
import { photo } from './photos.js'
export { images } from './photos.js'
const split = (s: string) => s.split(/[,，]/).filter(Boolean)
type Action = (value: string) => void
type Props = { b: Block; t: Layout; act: Action }
function Header({ b, t, act }: Props) {
  const tr = useText()

  const [menu, set] = useState(false),
    store = ['forma', 'cafe', 'stride'].includes(t.theme)
  return (
    <header className="rd-head">
      <strong>
        {t.theme === 'orbit' ? <Orbit size={33} /> : t.theme === 'travel' ? <Globe2 /> : null}
        {b.title}
      </strong>
      <nav data-menu={menu}>
        {split(b.text).map((x) => (
          <button
            key={x}
            onClick={() => {
              set(false)
              act(x)
            }}
          >
            {x}
          </button>
        ))}
      </nav>
      <div className="rd-line">
        {store ? (
          <>
            <button aria-label={tr('搜索')} onClick={() => act(tr('搜索'))}>
              <Search />
            </button>
            <button aria-label={tr('购物袋')} onClick={() => act(tr('购物袋'))}>
              <ShoppingBag />
            </button>
          </>
        ) : t.theme === 'orbit' ? (
          <>
            <button onClick={() => act('Sign in')}>Sign in</button>
            <Button onClick={() => act('Get started')}>
              Get started <ArrowUpRight size={16} />
            </Button>
          </>
        ) : (
          <button aria-label={tr('个人中心')} onClick={() => act(tr('个人中心'))}>
            <UserRound />
          </button>
        )}
        <button className="rd-menu" onClick={() => set(!menu)} aria-label={tr('菜单')} aria-expanded={menu}>
          <Menu />
        </button>
      </div>
    </header>
  )
}
function Hero({ b, t, act }: Props) {
  const tr = useText()

  const space = t.theme === 'orbit',
    shop = t.theme === 'forma',
    [slide, set] = useState(0)
  return (
    <section className={'rd-hero ' + (b.kind === 'cover' ? 'rd-cover' : '')}>
      {b.image && <img src={photo(shop ? [b.image, 'sofa', 'lamp'][slide] : b.image)} alt="" />}
      {space && <div className="rd-planet" />}
      <div className="rd-copy">
        {space ? (
          <span className="rd-release">
            <Sparkles size={15} /> Introducing Orbit 2.0 <ArrowRight size={15} />
          </span>
        ) : shop ? (
          <span className="rd-kicker">NEW COLLECTION &nbsp; / &nbsp; 0{slide + 1}</span>
        ) : (
          <span className="rd-kicker">{t.theme === 'travel' ? 'EXPLORE THE WORLD' : t.brand}</span>
        )}
        <h1>{shop && slide ? ['', 'A softer\npoint of view.', 'Light your\nspace.'][slide] : b.title}</h1>
        <p>{b.text}</p>
        <Button onClick={() => act(b.action || tr('开始体验'))}>
          {b.action || tr('开始体验')} <ArrowRight size={18} />
        </Button>
        {space && (
          <button className="rd-doc-link" onClick={() => act('View docs')}>
            View docs
          </button>
        )}
      </div>
      {shop && (
        <div className="rd-slide">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              aria-label={`第 ${i + 1} 张`}
              aria-pressed={i === slide}
              onClick={() => set(i)}
            />
          ))}
          <button aria-label={tr('下一张')} onClick={() => set((slide + 1) % 3)}>
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  )
}
const navigation = ['数据概览', '订单管理', '商品管理', '客户管理', '数据分析', '财务管理', '系统设置']
function Dashboard({ b, t, act }: Props) {
  const tr = useText()

  const [range, set] = useState(0),
    stats = b.kind === 'stats'
  return (
    <div className={stats ? 'rd-band' : 'rd-data'}>
      {!stats && (
        <>
          <aside className="rd-rail">
            <strong>
              {t.theme === 'arc' ? <Activity /> : <Blocks />}
              {t.brand}
            </strong>
            {[LayoutDashboard, ShoppingBag, Box, Users, ChartNoAxesCombined, CreditCard, Settings].map(
              (Icon, i) => (
                <button key={i} onClick={() => act(tr(navigation[i]))}>
                  <Icon size={20} />
                  {tr(navigation[i])}
                </button>
              ),
            )}
          </aside>
          <div className="rd-toolbar">
            <PanelLeft size={19} /> {tr('工作空间　/')} {b.title}
            <div />
            <Search size={21} />
            <Bell size={21} />
            <Avatar name={tr('林')} />
          </div>
        </>
      )}
      <h2>
        {b.title}
        <button onClick={() => set((range + 1) % 3)}>
          {[tr('最近 30 天'), tr('本季度'), tr('本年度')][range]} <ChevronDown size={16} />
        </button>
      </h2>
      <div className="rd-stats">
        {split(b.text).map((x, i) => {
          const Icon = [CircleDollarSign, ShoppingBag, Users, Activity][i % 4]
          return (
            <Card key={i}>
              <div className="rd-stat">
                <i>
                  <Icon size={19} />
                </i>
                {x}
              </div>
              <strong>
                {
                  [
                    ['¥128,430', '3,642', '1,284', '6.82%'],
                    ['¥340,010', '9,640', '3,155', '7.12%'],
                    ['¥968,560', '31,273', '15,631', '7.66%'],
                  ][range][i % 4]
                }
              </strong>
              <small>
                <b>{i === 2 ? '↓ 2.4%' : ['↑ 12.5%', '↑ 8.2%', '', '↑ 4.6%'][i % 4]}</b> {tr('较上期')}{' '}
              </small>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
function Reports({ b }: Props) {
  const tr = useText()

  const uid = useId(),
    [week, set] = useState(false)
  const path = week
    ? 'M0 170 Q80 60 140 120 T270 100 T400 75 T550 30'
    : 'M0 145 Q20 153 45 132 T95 125 T150 90 T225 97 T290 77 T345 80 T410 72 T477 50 T550 12'
  return (
    <div className="rd-reports">
      <Card>
        <h3>
          {b.title}
          <button onClick={() => set(!week)}>
            {week ? tr('本周') : tr('本月')} <ChevronDown size={14} />
          </button>
        </h3>
        <svg viewBox="0 0 606 245" width="100%" role="img" aria-label={b.title}>
          <defs>
            <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g transform="translate(49 15)">
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <path d={`M0 ${i * 49}h550`} stroke="var(--rd-line)" strokeDasharray="5 4" />
                <text y={i * 49 + 4} x="-46" fill="var(--rd-muted)" fontSize="13">
                  {40 - i * 10}k
                </text>
              </g>
            ))}
            <path d={path + ' V196 H0Z'} fill={`url(#${uid})`} />
            <path d={path} stroke="currentColor" strokeWidth="4" fill="none" />
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <text key={i} x={(i - 1) * 86} y={224} fontSize="13" fill="var(--rd-muted)">
                {week
                  ? tr('一二三四五六日') === 'MTWTFSS'
                    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i - 1]
                    : `周${'一二三四五六日'[i - 1]}`
                  : `06/${String(i * 4).padStart(2, '0')}`}
              </text>
            ))}
          </g>
        </svg>
      </Card>
      <Card>
        <h3>{b.text}</h3>
        <div className="rd-ring">
          <strong>
            100%<small>{tr('总计')} </small>
          </strong>
        </div>
        <div className="rd-legend">
          {[tr('线上'), tr('门店'), tr('其他')].map((x, i) => (
            <span key={x}>
              {x} {[52, 31, 17][i]}%
            </span>
          ))}
        </div>
      </Card>
    </div>
  )
}
function Table({ b, t }: Props) {
  const tr = useText()

  const [all, set] = useState(false)
  return (
    <Card className="rd-table">
      <h3>
        {b.title}
        <button onClick={() => set(!all)}>
          {all ? tr('收起') : tr('查看全部')} <ArrowRight size={15} />
        </button>
      </h3>
      <table>
        <thead>
          <tr>
            {split(b.text).map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: all ? 10 : 3 }, (_, i) => (
            <tr key={i}>
              <td>#OR-{10686 - i}</td>
              <td>
                {
                  (t.theme === 'arc'
                    ? [tr('活期存款'), tr('基金定投'), tr('理财赎回')]
                    : [tr('无线耳机'), tr('机械键盘'), tr('便携音箱')])[i % 3]
                }
              </td>
              <td>¥{128 * (i + 2)}.00</td>
              <td>
                <Badge>{i % 2 ? tr('处理中') : tr('已完成')}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
function Chat({ b, t, act }: Props) {
  const tr = useText()

  const [messages, save] = useState<string[]>([]),
    [text, set] = useState('')
  return (
    <div className="rd-chat">
      <aside>
        <strong>
          <Sparkles />
          {t.brand}
        </strong>
        <Button
          onClick={() => {
            save([])
            set('')
          }}
        >
          <Plus size={18} />
          {tr('新建对话')}{' '}
        </Button>
        <small>{tr('最近对话')} </small>
        {[tr('产品需求分析'), tr('品牌命名灵感'), tr('制定本周学习计划')].map((s) => (
          <button key={s} onClick={() => set(s)}>
            <MessageSquare size={17} />
            {s}
          </button>
        ))}
      </aside>
      <main>
        <strong>
          {t.brand} <ChevronDown size={16} />
        </strong>
        {messages.length === 0 ? (
          <>
            <Sparkles className="rd-spark" size={65} fill="currentColor" />
            <h1>{b.title}</h1>
            <p>{tr('从一个想法开始，探索更多可能。')} </p>
          </>
        ) : (
          messages.map((m, i) => (
            <Card key={i}>
              {m}
              <p>{tr('示例对话 · 接入模型后在这里显示回答。')} </p>
            </Card>
          ))
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) {
              save([...messages, text])
              act(text)
              set('')
            }
          }}
        >
          <textarea
            placeholder={tr('向我提问，或输入 / 选择工具')}
            value={text}
            onChange={(e) => set(e.target.value)}
            aria-label={tr('消息')}
          />
          <Button type="submit" disabled={!text.trim()} aria-label={tr('发送')}>
            <ArrowUp size={20} />
          </Button>
        </form>
        <div className="rd-choices">
          {split(b.text).map((x) => (
            <button key={x} onClick={() => set(x)}>
              <Sparkles size={15} />
              {x}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
const headlines: Record<string, string[]> = {
  learn: ['从零开始掌握前端开发', '空间美学与设计基础', '高效沟通与团队协作'],
  studio: ['Reform – 01', 'Studio – 02', 'Metropolis – 03'],
  home: ['城市阳光公寓', '山顶观景民宿', '开放式工作空间'],
  news: ['新一代城市办公空间', '人才流动中的新机遇', '国家公园的绿色实践'],
  travel: ['划向湖心的清晨', '在山谷等待日落', '一路向西的公路旅行'],
}
function Listing({ b, t, act }: Props) {
  const tr = useText()

  const goods = b.kind === 'goods',
    names = goods
      ? t.theme === 'cafe'
        ? [tr('燕麦拿铁'), tr('轻食沙拉'), tr('双杯分享装'), tr('美式咖啡')]
        : t.theme === 'stride'
          ? [tr('运动短裤'), 'Aero Runner', tr('训练课程'), 'Aero Lite']
          : ['Luna Chair', 'Oslo Sofa', 'Cone Lamp', 'Rust Cushion']
      : headlines[t.theme] || headlines.travel
  return (
    <section className="rd-band">
      <h2>{b.title}</h2>
      <div className={goods ? 'rd-goods' : 'rd-articles'}>
        {split(b.text).map((img, i) => {
          const name = names[i % names.length]
          return (
            <button key={i} onClick={() => act(tr(name))}>
              <img src={photo(img)} alt="" />
              <h3>
                {tr(name)}
                <ArrowUpRight size={19} />
              </h3>
              <small>
                {goods ? `¥${(i + 2) * (t.theme === 'cafe' ? 9 : 160)}` : `0${i + 1}　/　${t.brand}`}
              </small>
            </button>
          )
        })}
      </div>
    </section>
  )
}
function Forms({ b, act }: Props) {
  const tr = useText()

  const booking = b.kind === 'booking',
    login = b.kind === 'login',
    [done, set] = useState(false)
  return (
    <div className={'rd-form ' + (login ? 'rd-login' : '')}>
      {login && <img src={photo(b.image)} alt="" />}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          set(true)
          act(b.action || b.title)
        }}
      >
        <h2>{b.title}</h2>
        <p>{b.text}</p>
        {booking ? (
          <>
            <Input required type="date" aria-label={tr('日期')} />
            <Select aria-label={tr('时间')}>
              <option>10:00</option>
              <option>14:00</option>
              <option>17:00</option>
            </Select>
          </>
        ) : (
          <Input type="email" placeholder={tr('邮箱地址')} required aria-label={tr('邮箱地址')} />
        )}
        {login && (
          <Input
            required
            type="password"
            autoComplete="current-password"
            aria-label={tr('密码')}
            placeholder={tr('密码')}
          />
        )}
        <Button type="submit">
          {b.action || (booking ? tr('确认预约') : tr('提交'))}
          <Send size={17} />
        </Button>
        {done && <small role="status">{tr('演示模式 · 已通过表单验证，未发送数据')} </small>}
      </form>
    </div>
  )
}
function Community({ b, act }: Props) {
  const tr = useText()

  const [posts, set] = useState([
      tr('周末一起去露营吗？这次选了山脚下的湖边。'),
      tr('在咖啡店里读完了一本书。'),
    ]),
    [liked, like] = useState<number[]>([]),
    [value, write] = useState('')
  return (
    <div className="rd-feed">
      <h2>{b.title}</h2>
      <form
        className="rd-line"
        onSubmit={(e) => {
          e.preventDefault()
          if (value.trim()) {
            set([...posts, value])
            write('')
            act(tr('发布动态'))
          }
        }}
      >
        <Input placeholder={b.text} value={value} onChange={(e) => write(e.target.value)} />
        <Button type="submit">{tr('发布')} </Button>
      </form>
      {posts.map((x, i) => (
        <Card key={i}>
          <div className="rd-line">
            <Avatar name={[tr('李'), tr('王')][i] || tr('我')} />
            {[tr('李小山'), tr('王一')][i] || tr('我')}
          </div>
          <p>{x}</p>
          {i < 2 && <img alt="" src={photo(i ? 'coffee' : 'trip')} />}
          <button
            className="rd-line"
            aria-pressed={liked.includes(i)}
            onClick={() => like(liked.includes(i) ? liked.filter((v) => v !== i) : [...liked, i])}
          >
            <Heart size={18} fill={liked.includes(i) ? 'currentColor' : 'none'} />
            {liked.includes(i) ? tr('已喜欢') : tr('喜欢')}
          </button>
        </Card>
      ))}
    </div>
  )
}
function Board({ b }: Props) {
  const tr = useText()

  const [tasks, set] = useState(
    [
      tr('明确项目目标'),
      tr('用户访谈与调研'),
      tr('设计系统更新'),
      tr('支付流程测试'),
      tr('工作台开发'),
      tr('发布新版本'),
    ].map((title, i) => ({ title, col: i % 3 })),
  )
  return (
    <div className="rd-band">
      <h2>{b.title}</h2>
      <div className="rd-columns">
        {split(b.text).map((x, i) => (
          <div className="rd-lane" key={i}>
            <h3>{x}</h3>
            {tasks.map(
              (task, j) =>
                task.col === i && (
                  <Card key={j}>
                    <Badge>SPR-{110 + j}</Badge>
                    <h3>{task.title}</h3>
                    <Select
                      aria-label={tr('移动到')}
                      value={i}
                      onChange={(e) =>
                        set(tasks.map((a) => (a === task ? { ...a, col: Number(e.target.value) } : a)))
                      }
                    >
                      {split(b.text).map((s, k) => (
                        <option key={k} value={k}>
                          {s}
                        </option>
                      ))}
                    </Select>
                  </Card>
                ),
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
function Content({ b, t, act }: Props) {
  const tr = useText()

  const props = { b, t, act }
  switch (b.kind) {
    case 'insight':
    case 'deals':
    case 'mall':
    case 'console':
    case 'journal':
      return <Business b={b} />
    case 'nav':
      return <Header {...props} />
    case 'hero':
    case 'cover':
      return <Hero {...props} />
    case 'stats':
    case 'dashboard':
      return <Dashboard {...props} />
    case 'reports':
      return <Reports {...props} />
    case 'table':
      return <Table {...props} />
    case 'goods':
    case 'article':
      return <Listing {...props} />
    case 'board':
      return <Board {...props} />
    case 'community':
      return <Community {...props} />
    case 'chat':
      return <Chat {...props} />
    case 'contact':
    case 'login':
    case 'booking':
      return <Forms {...props} />
    case 'story':
    case 'products':
      return (
        <div className="rd-detail">
          <img src={photo(b.image)} alt="" />
          <div>
            <span className="rd-kicker">
              {t.brand}　 /　 {b.kind === 'story' ? tr('头条') : 'NEW'}
            </span>
            <h1>{b.title}</h1>
            <p>{b.text}</p>
            {b.kind === 'products' && (
              <>
                <h2>¥ 899.00</h2>
                <Select aria-label={tr('尺码')}>
                  {[38, 39, 40, 41, 42].map((i) => (
                    <option key={i}>EU {i}</option>
                  ))}
                </Select>
              </>
            )}
            <Button onClick={() => act(b.action)}>
              {b.action}
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      )
    case 'plans':
    case 'features':
      return (
        <section className="rd-band rd-offers">
          <h2>{b.title}</h2>
          <div className="rd-columns">
            {split(b.text).map((x, i) => {
              const Icon = [Zap, Truck, Star][i % 3]
              return (
                <Card key={i}>
                  <Icon />
                  <h3>{x}</h3>
                  {b.kind === 'plans' ? (
                    <>
                      <h2>
                        ¥{[0, 79, 299][i % 3]}
                        <small> {tr('/ 月')} </small>
                      </h2>
                      <Button onClick={() => act(x)}>{tr('选择方案')} </Button>
                    </>
                  ) : (
                    <button onClick={() => act(x)} aria-label={x}>
                      <ArrowUpRight />
                    </button>
                  )}
                </Card>
              )
            })}
          </div>
        </section>
      )
    case 'footer':
      return (
        <footer className="rd-head">
          <strong>{b.title}</strong>
          {b.text}
        </footer>
      )
    default:
      return (
        <div className="rd-unit" style={{ justifyItems: b.align }}>
          <Primitive block={b} act={act} />
        </div>
      )
  }
}
export type PageProps = {
  layout: Layout
  onAction?: (action: string, block: Block) => void
  wrap?: (child: ReactNode, index: number) => ReactNode
}
export function Page(props: PageProps) {
  const locale = props.layout.locale
  return locale ? (
    <LocaleContext.Provider value={locale}>
      <PageBody {...props} />
    </LocaleContext.Provider>
  ) : (
    <PageBody {...props} />
  )
}
function PageBody({ layout: t, onAction, wrap }: PageProps) {
  const tr = useText()

  const [note, set] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const sidebar = t.blocks.some((b) => b.kind === 'dashboard')
  return (
    <div
      ref={root}
      className={`rd rd-${t.theme}${sidebar ? ' rd-has-rail' : ''}`}
      data-device={t.device}
      style={{ '--rd-accent': t.accent } as CSSProperties}
    >
      {t.blocks.map((b, i) => {
        const child = (
          <Content
            b={b}
            t={t}
            act={(value) => {
              if (onAction) {
                onAction(value, b)
                return
              }
              if ((b.kind === 'cover' || b.kind === 'hero') && value === b.action && t.blocks[i + 1]) {
                root.current?.children[i + 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                return
              }
              set(value)
            }}
          />
        )
        return (
          <div
            key={i + '-' + b.kind}
            data-kind={b.kind}
            data-span={b.span}
            className={b.kind in primitives ? 'rd-primitive' : undefined}
          >
            {wrap ? wrap(child, i) : child}
          </div>
        )
      })}
      {note && (
        <div className="rd-note" role="status">
          {note} {tr('· 示例操作')}{' '}
          <button aria-label={tr('关闭')} onClick={() => set('')}>
            ×
          </button>
        </div>
      )}
    </div>
  )
}
