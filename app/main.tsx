import { UniZone } from './UniZone.js'
import { useLang, LocaleContext, type Locale } from '../ui/locale.js'
import { localize } from '../ui/registry.js'
import { useText } from '../ui/locale.js'
import { useState, useEffect, useRef, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  Blocks,
  BookOpen,
  ChevronDown,
  Code2,
  Download,
  Eye,
  Heart,
  LayoutGrid,
  Menu,
  Moon,
  MousePointer2,
  PenTool,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import {
  templates,
  categories,
  blocks,
  primitives,
  sections,
  block,
  getTemplate,
  recommend,
  promptFor,
  Page,
  type Layout,
  type Device,
  type Kind,
} from '../ui/index.js'
import { LayersArt } from './Art.js'
import { useLocal, Devices, Modal, View, Toast, CopyButton, Scaled } from './shared.js'
import { AdBar } from './Ad.js'
import { Editor } from './Editor.js'
import { Guide } from './Guide.js'
import '../ui/style.css'
import './site.css'
const nav = [
  ['gallery', '模板广场'],
  ['components', '基础组件'],
  ['uni', 'uni-app x'],
  ['docs', 'AI 开发文档'],
]
function Brand() {
  const tr = useText()

  return (
    <a href="#gallery" className="brand" aria-label={tr('ruodaoUI 首页')}>
      <img src="./mark.svg" alt="" />
      ruodao<span>UI</span>
    </a>
  )
}
function Header({
  page,
  dark,
  toggle,
  lang,
}: {
  page: string
  dark: boolean
  toggle: () => void
  lang: () => void
}) {
  const tr = useText()

  const [open, set] = useState(false)
  return (
    <header className="top">
      <div
        className="shell"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) set(false)
        }}
      >
        <Brand />
        <nav className={open ? 'open' : ''}>
          {nav.map(([route, label]) => (
            <a className={page === route ? 'current' : ''} key={route} href={'#' + route}>
              {tr(label)}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button className="language" title="English / 简体中文" onClick={lang}>
            {useLang() ? '中文' : 'EN'}
          </button>
          <button onClick={toggle} className="icon-btn" aria-label={dark ? tr('浅色模式') : tr('深色模式')}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <span className="divider" />
          <a
            className={'saved ' + (page === 'saved' ? 'current' : '')}
            aria-label={tr('我的收藏')}
            href="#saved"
          >
            <Heart />
            <span>{tr('我的收藏')} </span>
          </a>
          <a href="#edit" className="ui-btn primary">
            <Blocks />
            {tr('在线搭建')}{' '}
          </a>
          <button className="icon-btn hamb" aria-label={tr('导航')} onClick={() => set(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function SearchBox({
  value,
  change,
  placeholder,
}: {
  value: string
  change: (val: string) => void
  placeholder: string
}) {
  const tr = useText()

  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) &&
        !document.querySelector('dialog[open]') &&
        !['TEXTAREA', 'INPUT', 'SELECT'].includes(document.activeElement?.tagName || '')
      ) {
        e.preventDefault()
        ref.current?.focus()
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [])
  return (
    <label className="searchbox">
      <Search />
      <input
        ref={ref}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
      {value ? (
        <button aria-label={tr('清空')} onClick={() => change('')}>
          <X />
        </button>
      ) : (
        <kbd>/</kbd>
      )}
    </label>
  )
}
function Hero({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <section className="hero">
      <div className="shell">
        <div className="hero-copy">
          <h1>{title}</h1>
          <p>{sub}</p>
          {children}
        </div>
        <LayersArt />
      </div>
    </section>
  )
}
function MenuSelect({
  label,
  items,
  value,
  select,
  sort = false,
}: {
  label: string
  items: string[]
  value: string
  select: (v: string) => void
  sort?: boolean
}) {
  const tr = useText()

  return (
    <label className={'drop ' + (sort ? 'sort' : items.includes(value) ? 'on' : '')}>
      {sort && <ArrowDownWideNarrow />}
      {items.includes(value) ? tr(value) : label}
      <ChevronDown />
      <select
        aria-label={tr(label)}
        value={items.includes(value) ? value : ''}
        onChange={(e) => select(e.target.value)}
      >
        {!sort && (
          <option disabled value="">
            {tr('更多分类')}{' '}
          </option>
        )}
        {items.map((x) => (
          <option key={x} value={x}>
            {tr(x)}
          </option>
        ))}
      </select>
    </label>
  )
}
function Favorite({ id, favs, save }: { id: string; favs: string[]; save: (f: string[]) => void }) {
  const tr = useText()

  const active = favs.includes(id)
  return (
    <button
      className="icon-btn like"
      aria-label={(active ? tr('取消收藏') + ' ' : tr('收藏') + ' ') + id}
      aria-pressed={active}
      onClick={() => save(active ? favs.filter((v) => v !== id) : [...favs, id])}
    >
      <Heart fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
function Gallery({ saved, preview, close }: { saved: boolean; preview?: Layout; close: () => void }) {
  const tr = useText()

  const [q, setQ] = useState(''),
    [cat, setCat] = useState('全部'),
    [device, choose] = useState<Device>(
      preview?.device || (matchMedia('(max-width:650px)').matches ? 'M' : 'PC'),
    ),
    [sort, setSort] = useState('推荐排序'),
    [favs, save] = useLocal<string[]>('ruodao:likes', []),
    [match, show] = useState(false),
    [need, describe] = useState(''),
    [single, setSingle] = useState<Layout>()
  const prefix = q.trim().match(/^(pc|m)-/i)?.[1]
  const mode = prefix ? (prefix.toUpperCase() as Device) : device
  const list = templates.filter(
    (t) =>
      (saved ? favs.includes(t.id) : true) &&
      t.device === mode &&
      (cat === '全部' || cat === t.category) &&
      q
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((w) =>
          [t.id, t.tags, t.style, t.name, t.category, tr(t.tags), tr(t.name), tr(t.style), tr(t.category)]
            .join(' ')
            .toLowerCase()
            .includes(w),
        ),
  )
  if (sort === '推荐排序')
    list.sort((a, b) => Number(b.id.slice(-3) >= '019') - Number(a.id.slice(-3) >= '019'))
  if (sort === '最新添加') list.reverse()
  if (sort === '名称排序') list.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
  const channels = ['全部', '企业官网', '管理后台', '电商零售', '内容门户', 'AI 应用'],
    others = categories.filter((x) => !channels.includes(x))
  const suggestions = need.trim()
    ? recommend(
        need,
        /手机|移动|小程序|mobile/i.test(need) ? 'M' : /PC|电脑/i.test(need) ? 'PC' : mode,
      ).slice(0, 3)
    : []
  const locale = useLang() ? 'en' : 'zh-CN'
  const likeProps = { favs, save }
  return (
    <>
      <Hero
        title={saved ? tr('我的收藏') : tr('模板广场')}
        sub={
          saved
            ? tr('收藏的模板保存在当前浏览器，随时继续搭建。')
            : tr('为 AI 编程打造的高质量 UI 模板，支持在线预览、拖拽编辑与代码复用。')
        }
      >
        <div className="hero-row">
          <SearchBox value={q} change={setQ} placeholder={tr('搜索模板名称、编号或风格…')} />
          <button className="ui-btn match" onClick={() => show(true)}>
            <Sparkles />
            {tr('智能选型')}{' '}
          </button>
        </div>
      </Hero>
      <main className="shell gallery">
        <div className="filters">
          <Devices
            value={mode}
            onChange={(d) => {
              choose(d)
              if (prefix) setQ('')
            }}
          />
          <span className="divider" />
          <div className="channels">
            {channels.map((x) => (
              <button className={cat === x ? 'on' : ''} key={x} onClick={() => setCat(x)}>
                {tr(x)}
              </button>
            ))}
            <MenuSelect label={tr('更多')} items={others} value={cat} select={setCat} />
          </div>
          <MenuSelect
            label={tr('排序')}
            sort
            items={['推荐排序', '最新添加', '名称排序']}
            value={sort}
            select={setSort}
          />
        </div>
        <div className={'cards ' + (mode === 'M' ? 'mobile' : '')}>
          {list
            .map((t) => localize(t, locale))
            .map((t) => (
              <article key={t.id} className="tile">
                <a
                  className="preview-img"
                  href={`#preview/${t.id}`}
                  aria-label={`${tr('预览')} ${t.id} ${t.name}`}
                >
                  <View small layout={t} />
                  <span className="hover-preview">
                    <span>
                      <Eye />
                      {tr('在线预览')}{' '}
                    </span>
                  </span>
                </a>
                <div className="tile-info">
                  <a href={`#preview/${t.id}`}>
                    <h2>{t.name}</h2>
                    <div className="meta">
                      <code>{t.id}</code>
                      {t.category}
                      <i />
                      {t.style}
                    </div>
                  </a>
                  <Favorite id={t.id} {...likeProps} />
                </div>
              </article>
            ))}
        </div>
        {!list.length && (
          <div className="empty">
            <LayoutGrid />
            <h2>{saved && !favs.length ? tr('还没有收藏模板') : tr('当前端没有匹配的模板')}</h2>
            {saved ? (
              <a className="ui-btn" href="#gallery">
                {tr('浏览全部模板')}{' '}
              </a>
            ) : (
              <button
                className="ui-btn"
                onClick={() => {
                  setCat('全部')
                  setQ('')
                }}
              >
                {tr('清除筛选')}{' '}
              </button>
            )}
          </div>
        )}
      </main>
      {match && (
        <Modal title={tr('智能选型')} close={() => show(false)}>
          <p>{tr('描述场景、端型与风格，或直接输入编号。根据本地模板标签匹配，无需联网。')} </p>
          <textarea
            autoFocus
            placeholder={tr('例如，需要深色金融数据看板')}
            value={need}
            onChange={(e) => describe(e.target.value)}
          />
          <div className="chips">
            {['深色金融看板', '咖啡点单小程序', '极简家居商城'].map((x) => (
              <button className="ui-btn" key={x} onClick={() => describe(tr(x))}>
                {tr(x)}
              </button>
            ))}
          </div>
          {suggestions
            .map((t) => localize(t, locale))
            .map((t) => (
              <a
                className="suggestion"
                key={t.id}
                href={`#preview/${t.id}`}
                onClick={() => {
                  show(false)
                  choose(t.device)
                }}
              >
                <code>{t.id}</code> {t.name}
                <ArrowUpRight />
              </a>
            ))}
          {need && !suggestions.length && <p>{tr('未找到此编号')} </p>}
        </Modal>
      )}
      {preview && (
        <Modal title={`${preview.id}　${preview.name}`} wide close={close}>
          <div className="preview-tools">
            <Devices
              value={preview.device}
              onChange={(d) => {
                choose(d)
                location.replace('#preview/' + d + preview.id.slice(preview.id.indexOf('-')))
              }}
            />
            <Favorite id={preview.id} {...likeProps} />
            <div className="spacer" />
            <CopyButton text={promptFor(preview)} label={tr('复制提示词')} />
            <button className="ui-btn" onClick={() => setSingle(preview)}>
              <Code2 />
              {tr('代码')}{' '}
            </button>
            <a className="ui-btn primary" href={'#edit/' + preview.id}>
              <PenTool />
              {tr('编辑模板')}{' '}
            </a>
          </div>
          <div key={preview.id} className="preview-body">
            <View layout={preview} />
          </div>
          {single && (
            <Modal title={tr('React 代码')} close={() => setSingle(undefined)}>
              <Code text={sample(single.id, locale)} />
              <a className="ui-btn" href="./ruodao-ui.tgz" download>
                <Download />
                {tr('下载组件包')}{' '}
              </a>
            </Modal>
          )}
        </Modal>
      )}
    </>
  )
}
function sample(id: string, locale: Locale) {
  return `import { getTemplate, Page } from 'ruodao-ui'\nimport 'ruodao-ui/style.css'\n\nconst layout = getTemplate('${id}', '${locale}')\nexport default function App() {\n  return <Page layout={layout} />\n}`
}
function Code({ text }: { text: string }) {
  return (
    <>
      <pre>{text}</pre>
      <CopyButton text={text} />
    </>
  )
}
function example(k: Kind): Layout {
  const t = getTemplate('PC-015')
  return { ...t, theme: 'demo', accent: '#5455fa', blocks: [block(k)] }
}
function primitiveSource(kind: Kind, tr: (text: string) => string) {
  const component = kind[0].toUpperCase() + kind.slice(1)
  const sample: Partial<Record<Kind, string>> = {
    button: '<Button onClick={() => console.log("开始")}>开始使用</Button>',
    input: '<Input aria-label="项目名称" placeholder="输入项目名称" />',
    select: '<Select aria-label="工作空间"><option>产品组</option><option>运营组</option></Select>',
    switch: '<Switch defaultChecked>开启消息提醒</Switch>',
    checkbox: '<Checkbox>记住我的选择</Checkbox>',
    slider: '<Slider aria-label="亮度" defaultValue={65} />',
    badge: '<Badge>进行中</Badge>',
    avatar: '<Avatar name="陈晓" />',
    progress: '<Progress title="项目进度" value={72} />',
    alert: '<Alert title="保存成功">已保存到本地</Alert>',
    card: '<Card>工作空间</Card>',
    accordion: '<Accordion title="如何开始搭建？">选择预设或拖入组件</Accordion>',
    tabs: '<Tabs items={["概览", "动态", "文件"]} value={value} onChange={setValue} />',
    pagination: '<Pagination count={5} value={value} onChange={setValue} />',
  }
  const state = kind === 'tabs' || kind === 'pagination'
  return `${state ? "import { useState } from 'react'\n" : ''}import { ${component} } from 'ruodao-ui'\nimport 'ruodao-ui/style.css'\n\nexport default function Example() {\n${state ? `  const [value, setValue] = useState(${kind === 'tabs' ? 0 : 1})\n` : ''}  return ${sample[kind]?.replace(/[\u4e00-\u9fff？]+/g, tr)}\n}`
}
function Components() {
  const language = useLang() ? 'en' : 'zh-CN'
  const tr = useText()

  const [q, search] = useState(''),
    [type, change] = useState('基础组件'),
    [picked, pick] = useState<Kind>()
  const list = (Object.keys(type === '基础组件' ? primitives : sections) as Kind[]).filter((k) =>
    (k + tr(blocks[k][0])).toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <>
      <Hero title={tr('基础组件')} sub={tr('从单个控件到整段页面，直接体验交互，复制代码或加入画布。')}>
        <SearchBox value={q} change={search} placeholder={tr('搜索控件或区块…')} />
      </Hero>
      <main className="shell gallery">
        <div className="filters">
          <div className="channels">
            {['基础组件', '页面区块'].map((x) => (
              <button className={x === type ? 'on' : ''} onClick={() => change(x)} key={x}>
                {tr(x)} · {Object.keys(x === '基础组件' ? primitives : sections).length}
              </button>
            ))}
          </div>
        </div>
        <div className="cards">
          {list.map((k) => (
            <article key={k} className="component-tile">
              {k in primitives ? (
                <div className="demo">
                  <Page layout={localize(example(k), language)} />
                </div>
              ) : (
                <div className="mini-demo">
                  <div inert>
                    <Scaled width={950} live>
                      <Page layout={localize(example(k), language)} />
                    </Scaled>
                  </div>
                  <button aria-label={`${tr('预览')}${tr(blocks[k][0])}`} onClick={() => pick(k)} />
                </div>
              )}
              <div className="tile-info">
                <h2>
                  {tr(blocks[k][0])} <code>{k}</code>
                </h2>
                <button className="ui-btn" onClick={() => pick(k)}>
                  <Code2 />
                  {tr('使用')}{' '}
                </button>
              </div>
            </article>
          ))}
        </div>
        {!list.length && <div className="empty">{tr('未找到该分类下的组件')} </div>}
      </main>
      {picked && (
        <Modal title={tr(blocks[picked][0])} close={() => pick(undefined)}>
          <div className="demo large">
            <Page layout={localize(example(picked), language)} />
          </div>
          <Code
            text={
              picked in primitives
                ? primitiveSource(picked, tr)
                : `import { block, getTemplate, localize, Page } from 'ruodao-ui'\nimport 'ruodao-ui/style.css'\n\nconst layout = getTemplate('PC-015')\nlayout.theme = 'demo'\nlayout.accent = '#5455fa'\nlayout.blocks = [block('${picked}')]\nexport default () => <Page layout={localize(layout, '${language}')} />`
            }
          />
          <a className="ui-btn primary" href={'#edit/blank/' + picked}>
            <MousePointer2 />
            {tr('搭建此组件')}{' '}
          </a>
        </Modal>
      )}
    </>
  )
}
function App() {
  const [locale, change] = useLocal<Locale>(
    'ruodao:lang',
    navigator.language.toLowerCase().startsWith('en') ? 'en' : 'zh-CN',
  )
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  return (
    <LocaleContext.Provider value={locale}>
      <Site key={locale} lang={() => change(locale === 'en' ? 'zh-CN' : 'en')} />
    </LocaleContext.Provider>
  )
}
function Site({ lang }: { lang: () => void }) {
  const tr = useText()

  const [route, navigate] = useState(location.hash),
    [dark, set] = useLocal('ruodao:dark', false),
    origin = useRef('gallery')
  const language = useLang() ? 'en' : 'zh-CN'
  const [page, id, part] = route.slice(1).split('/'),
    t = templates.find((x) => x.id === id),
    preview = page === 'preview' && t ? localize(t, language) : undefined
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    function listen() {
      if (!location.hash.startsWith('#preview')) {
        if (
          !route.startsWith('#preview') &&
          !(route.startsWith('#uni') && location.hash.startsWith('#uni'))
        )
          window.scrollTo(0, 0)
      } else if (!route.startsWith('#preview')) origin.current = route === '#saved' ? 'saved' : 'gallery'
      navigate(location.hash)
    }
    window.addEventListener('hashchange', listen)
    return () => window.removeEventListener('hashchange', listen)
  }, [route])
  const active = preview ? origin.current : page || 'gallery'
  useEffect(() => {
    document.title =
      tr(
        t?.name ||
          nav.find((x) => x[0] === active)?.[1] ||
          (active === 'edit' ? tr('在线搭建') : tr('我的收藏')),
      ) + ' · ruodaoUI'
  }, [active, t])
  return (
    <>
      {page === 'edit' ? (
        <>
          <Editor key={route} initial={t && localize(t, language)} part={part} />
        </>
      ) : (
        <>
          <Header lang={lang} page={active} dark={dark} toggle={() => set(!dark)} />
          <AdBar />
          {active === 'uni' ? (
            <UniZone id={id} />
          ) : active === 'components' ? (
            <Components />
          ) : active === 'docs' ? (
            <Guide />
          ) : (
            <Gallery
              key={active}
              saved={active === 'saved'}
              preview={preview}
              close={() => location.replace('#' + origin.current)}
            />
          )}
          <footer className="shell foot">
            <Brand />
            <div className="foot-links">
              <a href="https://ruodaoui.ruodao.com" target="_blank" rel="noopener noreferrer">
                ruodaoui.ruodao.com <ArrowUpRight size={14} />
              </a>
              <a href="#docs">
                <BookOpen size={16} /> {tr('开发文档')}{' '}
              </a>
            </div>
          </footer>
        </>
      )}
      <Toast />
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
