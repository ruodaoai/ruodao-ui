import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Gauge,
  Layers,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react'
import { photo } from './photos.js'
import { Button, Card, Input, Select, Switch, Tabs } from './primitives.js'
import { useLang } from './locale.js'
import type { Block } from './registry.js'

function Insight({ b }: { b: Block }) {
  const en = useLang(),
    [period, choose] = useState(1),
    [metric, set] = useState(0)
  const rates = [0.31, 1, 2.63],
    values = [1864200, 48261, 7532, 6.84],
    segments = ['Direct', 'Search', 'Social', 'Email']
  const points = Array.from({ length: 24 }, (_, i) => [
    i * 30,
    212 - 5 * i - Math.sin((i + period) * 1.35) * 25 - Math.cos(i * 0.68 + metric) * 38 - (i % 4) * 13,
  ])
  const line = points.map(([x, y]) => `${x},${y}`).join(' ')
  return (
    <div className="biz insight">
      <div className="biz-row">
        <strong className="biz-logo">
          <Layers />
          Prism <small>BI</small>
        </strong>
        <span>LIVE　●</span>
      </div>
      <div className="biz-row">
        <h2>{b.title}</h2>
        <Tabs
          items={en ? ['7 days', '30 days', 'Quarter'] : ['近 7 天', '近 30 天', '季度']}
          value={period}
          onChange={choose}
        />
      </div>
      <div className="biz-metrics">
        {b.text
          .split(/[,，]/)
          .slice(0, 4)
          .map((s, i) => (
            <button key={i} aria-pressed={i === metric} onClick={() => set(i)}>
              {s}
              <strong>
                {i === 0 ? '¥' : ''}
                {i === 3
                  ? (values[i] + period * 0.2).toFixed(2) + '%'
                  : Math.round(values[i] * rates[period]).toLocaleString('en-US')}
              </strong>
              <small>↗ {[18, 9, 24, 6][i] + period}.2%</small>
            </button>
          ))}
      </div>
      <div className="biz-plots">
        <Card>
          <h3>
            {b.text.split(/[,，]/)[metric] || b.title} <span>+{12 + period + metric}.6%</span>
          </h3>
          <svg viewBox="0 0 690 265" role="img" aria-label={b.title}>
            {[40, 94, 148, 202, 256].map((x) => (
              <path key={x} d={`M0 ${x}H690`} stroke="#304055" strokeDasharray="4 6" />
            ))}
            <polygon points={`0,260 ${line} 690,260`} fill="#36e4bb20" />
            <polyline points={line} stroke="#54e7cb" strokeWidth="4" strokeLinejoin="round" fill="none" />
            {points.map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="4" fill="#8ffde1" />
            ))}
          </svg>
          <div className="biz-row">
            {(period === 0
              ? ['Mon', 'Wed', 'Fri', 'Sun']
              : period === 1
                ? ['01', '10', '20', '30']
                : ['Jan', 'Feb', 'Mar']
            ).map((x) => (
              <small key={x}>{x}</small>
            ))}
          </div>
        </Card>
        <Card>
          <h3>{en ? 'Channel mix' : '流量来源'}</h3>
          {segments.map((x, i) => (
            <div key={x} className="biz-meter">
              <div className="biz-row">
                {x}
                <small>{[41, 28, 19, 12][i] + (i < 2 ? period : -period)}%</small>
              </div>
              <div style={{ width: `${[78, 54, 35, 21][i] + (i < 2 ? period : -period) * 2}%` }} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
function Deals({ b }: { b: Block }) {
  const en = useLang(),
    stages = b.text.split(/[,，]/).filter(Boolean),
    [filter, search] = useState(''),
    [name, write] = useState(''),
    [open, toggle] = useState(false)
  const [deals, save] = useState(
    ['Lightbox', 'Astra Labs', 'Northwind', 'Mosaic', 'Bloom Studio', 'Signal', 'Kumo', 'Mint'].map(
      (name, i) => ({
        name,
        value: [36000, 54000, 128000, 96000, 67000, 39000, 81000, 24500][i],
        step: i % 4,
      }),
    ),
  )
  const visible = deals.filter((d) => d.name.toLowerCase().includes(filter.toLowerCase()))
  return (
    <div className="biz deals">
      <header className="biz-row">
        <strong className="biz-logo">
          <Boxes />
          Relay <small>CRM</small>
        </strong>
        <label>
          <Search size={16} />
          <input
            placeholder={en ? 'Find a customer' : '搜索客户'}
            value={filter}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </header>
      <div className="biz-row">
        <h2>{b.title}</h2>
        <Button onClick={() => toggle(!open)}>
          <Plus size={17} />
          {en ? 'New deal' : '新建商机'}
        </Button>
      </div>
      {open && (
        <form
          className="biz-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (name.trim()) {
              save([{ name: name.trim(), step: 0, value: 0 }, ...deals])
              write('')
              search('')
              toggle(false)
            }
          }}
        >
          <Input
            required
            placeholder={en ? 'Customer name' : '客户名称'}
            value={name}
            onChange={(e) => write(e.target.value)}
          />
          <Button type="submit">{en ? 'Save' : '保存'}</Button>
        </form>
      )}
      <p>
        {visible.length} {en ? 'opportunities' : '个商机'}　·　¥
        {visible.reduce((s, d) => s + d.value, 0).toLocaleString('en-US')}
      </p>
      <div className="biz-pipe">
        {(stages.length ? stages : ['—']).map((stage, i) => (
          <section key={i}>
            <h3>
              {stage}{' '}
              <small>{visible.filter((d) => d.step % Math.max(stages.length, 1) === i).length}</small>
            </h3>
            {visible.map(
              (deal, j) =>
                deal.step % Math.max(stages.length, 1) === i && (
                  <Card key={j}>
                    <strong>
                      <i>{deal.name[0]}</i>
                      {deal.name}
                    </strong>
                    <h3>¥{deal.value.toLocaleString('en-US')}</h3>
                    <Select
                      aria-label={deal.name}
                      value={i}
                      onChange={(e) =>
                        save(deals.map((d) => (d === deal ? { ...d, step: Number(e.target.value) } : d)))
                      }
                    >
                      {stages.map((s, k) => (
                        <option value={k} key={k}>
                          {s}
                        </option>
                      ))}
                    </Select>
                  </Card>
                ),
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
function Mall({ b }: { b: Block }) {
  const en = useLang(),
    [channel, select] = useState(0),
    [cart, update] = useState([0, 0, 0]),
    [show, open] = useState(false)
  const items = ['audio', 'camera', 'speaker'],
    names = en
      ? ['Tone Headphones', 'Frame Camera', 'Mini Speaker']
      : ['Tone 无线耳机', 'Frame 微单相机', 'Mini 蓝牙音箱'],
    vendors = ['Orange Studio', 'Nori Photo', 'Mint Sound'],
    price = [689, 2399, 329]
  const change = (i: number, n: number) =>
    update(cart.map((q, j) => (j === i ? Math.min(99, Math.max(0, q + n)) : q)))
  return (
    <div className="biz mall">
      <header className="biz-row">
        <strong className="biz-logo">
          <ShoppingBag />
          Market<span>.</span>
        </strong>
        <button onClick={() => open(!show)} aria-label={en ? 'Cart' : '购物车'}>
          <ShoppingBag size={20} /> {cart.reduce((a, n) => a + n, 0)}
        </button>
      </header>
      {show ? (
        <section className="bag">
          <div className="biz-row">
            <h2>{en ? 'Your cart' : '购物车'}</h2>
            <button onClick={() => open(false)} aria-label={en ? 'Close' : '关闭'}>
              <X />
            </button>
          </div>
          {items.map(
            (id, i) =>
              cart[i] > 0 && (
                <div key={id} className="biz-row">
                  <img alt="" src={photo(id)} />
                  <div>
                    {vendors[i]}
                    <h3>{names[i]}</h3>¥{price[i] * cart[i]}
                  </div>
                  <div>
                    <button onClick={() => change(i, -1)}>−</button> {cart[i]}{' '}
                    <button onClick={() => change(i, 1)}>+</button>
                  </div>
                </div>
              ),
          )}
          <h3>
            {en ? 'Total' : '合计'}　¥{price.reduce((s, v, i) => s + cart[i] * v, 0)}
          </h3>
        </section>
      ) : (
        <>
          <div className="mall-banner">
            <img src={photo(items[channel % 3])} alt="" />
            <div>
              <small>THE SELECT　/　0{channel + 1}</small>
              <h1>{b.title}</h1>
              <p>
                {vendors[channel % 3]}　·　{names[channel % 3]}
              </p>
              <Button onClick={() => change(channel % 3, 1)}>
                {en ? 'Add to cart' : '加入购物车'} <Plus size={17} />
              </Button>
            </div>
          </div>
          <Tabs items={b.text.split(/[,，]/)} value={channel} onChange={select} />
          <div className="biz-catalog">
            {items.map((_, k) => {
              const i = (k + channel) % 3
              return (
                <Card key={i}>
                  <img src={photo(items[i])} alt={names[i]} />
                  <div>
                    <small>{vendors[i]}</small>
                    <h3>{names[i]}</h3>¥{price[i]}{' '}
                    <button aria-label={names[i]} onClick={() => change(i, 1)}>
                      ＋{cart[i] || ''}
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
function Console({ b }: { b: Block }) {
  const en = useLang(),
    [page, set] = useState(0),
    [term, filter] = useState(''),
    [side, toggle] = useState(false)
  const labels = [b.title, en ? 'Role access' : '角色权限', en ? 'Overview' : '工作台'],
    roles = b.text.split(/[,，]/)
  const [users, update] = useState(
    ['Alex Lee', 'Mia Chen', 'Noah Wu', 'Mason Yu', 'Ellie Lin', 'Jane Tan'].map((name, i) => ({
      name,
      active: i !== 3,
      role: i % 3,
    })),
  )
  return (
    <div className={'biz console ' + (side ? 'menu-open' : '')}>
      <aside>
        <strong className="biz-logo">
          <Layers />
          Atlas
        </strong>
        {[Users, ShieldCheck, Gauge].map((Icon, i) => (
          <button
            aria-pressed={page === i}
            key={i}
            onClick={() => {
              set(i)
              toggle(false)
            }}
          >
            <Icon size={19} />
            {labels[i]}
          </button>
        ))}
      </aside>
      <section>
        <header className="biz-row">
          <button onClick={() => toggle(!side)} aria-label={en ? 'Menu' : '菜单'}>
            <Menu />
          </button>
          <span>
            {en ? 'System' : '系统管理'}　/　{labels[page]}
          </span>
          <strong>Admin</strong>
        </header>
        <nav>
          {labels.map((x, i) => (
            <button key={i} aria-pressed={i === page} onClick={() => set(i)}>
              {x}
            </button>
          ))}
        </nav>
        <Card>
          <h2>{labels[page]}</h2>
          {page === 0 ? (
            <>
              <Input
                aria-label={en ? 'Search' : '搜索'}
                placeholder={en ? 'Search accounts' : '搜索用户'}
                value={term}
                onChange={(e) => filter(e.target.value)}
              />
              {users.map(
                (u, i) =>
                  u.name.toLowerCase().includes(term.toLowerCase()) && (
                    <div className="biz-user" key={u.name}>
                      <span>
                        <i>{u.name[0]}</i>
                        {u.name}
                      </span>
                      <small>{u.name.toLowerCase().replace(' ', '.')}@example.com</small>
                      <Select
                        value={u.role % roles.length}
                        aria-label={u.name}
                        onChange={(e) =>
                          update(users.map((a) => (a === u ? { ...u, role: Number(e.target.value) } : a)))
                        }
                      >
                        {roles.map((r, k) => (
                          <option key={k} value={k}>
                            {r}
                          </option>
                        ))}
                      </Select>
                      <Switch
                        aria-label={u.name}
                        checked={u.active}
                        onChange={() =>
                          update(users.map((a, j) => (i === j ? { ...a, active: !u.active } : a)))
                        }
                      />
                    </div>
                  ),
              )}
              {!users.some((u) => u.name.toLowerCase().includes(term.toLowerCase())) && (
                <p>{en ? 'No matches' : '没有匹配的用户'}</p>
              )}
            </>
          ) : page === 1 ? (
            roles.map((role, i) => (
              <div key={i} className="biz-user">
                <b>{role}</b>
                {users.filter((u) => u.role % roles.length === i).length} {en ? 'accounts' : '个账号'}
              </div>
            ))
          ) : (
            <h3>
              {en ? 'Active accounts' : '启用账号'}　{users.filter((u) => u.active).length} / {users.length}
            </h3>
          )}
        </Card>
      </section>
    </div>
  )
}
function Journal({ b }: { b: Block }) {
  const en = useLang(),
    [article, set] = useState(0),
    [reading, read] = useState(false)
  const titles = [
    b.title,
    en ? 'The quiet side of the lake' : '湖畔的另一个清晨',
    en ? 'Above the tree line' : '越过林线之后',
  ]
  const paragraphs = en
    ? [
        'The keeper described the sea by its sound. At dusk the surf softened and the light appeared, moving slowly from the windows to the open water.',
        'We woke before dawn. A paddle cut through the reflection of the mountains and, for a moment, the entire valley seemed to move.',
        'Above the final line of trees the trail narrowed. We folded the map and let the ridge lead us home.',
      ]
    : [
        '守塔人说，听声音就知道海面离我们有多远。黄昏的浪声渐轻，灯光掠过窗户，缓缓扫向海面。',
        '天还没亮我们就醒了。船桨划破山的倒影，整个山谷仿佛也跟着动了一下。',
        '最后一排树落在身后，路越走越窄。我们把地图折好，顺着山脊慢慢走回去。',
      ]
  return (
    <div className="biz journal">
      <header className="biz-row">
        <strong>
          Tide<span>.</span>
        </strong>
        <small>FIELD NOTES　 /　 JOURNAL</small>
        <BookOpen />
      </header>
      <div className="post">
        <div>
          <small>VOL. 0{article + 1}　 /　 TRAVEL</small>
          <h1>{titles[article]}</h1>
          <p>{article ? paragraphs[article] : b.text}</p>
          {reading && <p>{article ? b.text : paragraphs[0]}</p>}
          <button onClick={() => read(!reading)}>
            {reading ? (en ? 'Back' : '收起') : b.action}
            <ArrowRight size={18} />
          </button>
        </div>
        <img src={photo([b.image || 'coast', 'lake', 'hill'][article])} alt="" />
      </div>
      <nav>
        {titles.map((title, i) => (
          <button
            key={i}
            aria-pressed={i === article}
            onClick={() => {
              set(i)
              read(false)
            }}
          >
            0{i + 1}　{title}
            <ArrowUpRight size={17} />
          </button>
        ))}
      </nav>
    </div>
  )
}
export function Business({ b }: { b: Block }) {
  const Component = { insight: Insight, deals: Deals, console: Console, mall: Mall, journal: Journal }[
    b.kind as 'insight' | 'deals' | 'console' | 'mall' | 'journal'
  ]
  return <Component b={b} />
}
