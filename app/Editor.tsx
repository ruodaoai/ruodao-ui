import { useLang } from '../ui/locale.js'
import { localize } from '../ui/registry.js'
import { useText } from '../ui/locale.js'
import { useEffect, useRef, useState, type ReactNode, type DragEvent } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Box,
  ChevronDown,
  Code2,
  Copy,
  Download,
  Eye,
  GripVertical,
  Layers,
  LayoutGrid,
  Plus,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Undo2,
  X,
} from 'lucide-react'
import {
  Page,
  block,
  blocks,
  getTemplate,
  images,
  primitives,
  promptFor,
  sections,
  templates,
  type Layout,
  type Kind,
  type Block,
} from '../ui/index.js'
import { useLocal, Devices, Scaled, CopyButton, Modal, View, download, notify } from './shared.js'
import './editor.css'
const blank: Layout = {
  ...getTemplate('PC-015'),
  id: 'custom',
  name: '自由搭建',
  theme: 'demo',
  brand: 'Studio',
  accent: '#5352f6',
  blocks: [],
}
const keys = (items: object) => Object.keys(items) as Kind[]
function source(layout: Layout) {
  return `import { Page, type Layout } from 'ruodao-ui'\nimport 'ruodao-ui/style.css'\n\nconst layout: Layout = ${JSON.stringify(layout, null, 2).replaceAll('<', '\\u003c')}\n\nexport default function App() {\n  return <Page layout={layout} />\n}\n`
}
const views = ['组件', '图层', '属性']
export function Editor({ initial, part }: { initial?: Layout; part?: string }) {
  const tr = useText()

  const addPart = part && Object.hasOwn(blocks, part) ? (part as Kind) : undefined
  const [last, remember] = useLocal('ruodao:last', 'PC-001')
  const lang = useLang() ? 'en' : 'zh-CN'
  const seed: Layout =
    initial ??
    (location.hash.includes('/blank')
      ? {
          ...blank,
          device: matchMedia('(max-width:650px)').matches ? ('M' as const) : ('PC' as const),
          blocks: addPart ? [block(addPart)] : [],
        }
      : (templates.find((t) => t.id === last) ?? blank))
  const base = localize(seed, lang)
  const [layout, persist] = useLocal<Layout>(
    `ruodao:layout:${addPart ?? base.id}${lang === 'en' ? ':en' : ''}`,
    base,
  )
  const [selected, select] = useState(Math.max(0, Math.min(1, layout.blocks.length - 1))),
    [past, undoList] = useState<Layout[]>([]),
    [future, redoList] = useState<Layout[]>([])
  const [panel, open] = useState(innerWidth <= 900 ? '' : '组件'),
    [popup, show] = useState(''),
    [filter, search] = useState(''),
    [target, mark] = useState(-1)
  const dragging = useRef<Kind | number | null>(null),
    stage = useRef<HTMLDivElement>(null)
  const current = layout.blocks[selected],
    mobile = layout.device === 'M'
  useEffect(() => {
    remember(base.id)
  }, [base.id])
  function apply(next: Layout, pos = selected) {
    undoList([...past.slice(-49), layout])
    redoList([])
    persist(next)
    select(Math.max(0, Math.min(pos, next.blocks.length - 1)))
  }
  function history(back: boolean) {
    const list = back ? past : future,
      l = list.at(-1)
    if (!l) return
    if (back) {
      undoList(past.slice(0, -1))
      redoList([...future, layout])
    } else {
      redoList(future.slice(0, -1))
      undoList([...past, layout])
    }
    persist(l)
    select(Math.max(0, Math.min(selected, l.blocks.length - 1)))
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        popup ||
        !(e.ctrlKey || e.metaKey) ||
        e.key.toLowerCase() !== 'z' ||
        /INPUT|TEXTAREA/.test((e.target as HTMLElement)?.tagName)
      )
        return
      e.preventDefault()
      history(!e.shiftKey)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  function focus(i: number) {
    select(i)
    if (window.innerWidth <= 900) {
      open('属性')
      reveal(i)
    }
  }
  function reveal(pos: number) {
    requestAnimationFrame(() =>
      stage.current?.querySelectorAll('.edit-block')[pos]?.scrollIntoView({ block: 'nearest' }),
    )
  }
  function insert(item: number | Kind | Block, before: number) {
    const next = [...layout.blocks]
    let pos = before
    if (typeof item === 'number') {
      if (before === item || before === item + 1) return
      const [b] = next.splice(item, 1)
      if (item < pos) pos--
      next.splice(pos, 0, b)
    } else
      next.splice(
        pos,
        0,
        typeof item === 'string'
          ? localize({ ...base, locale: undefined, blocks: [block(item)] }, lang).blocks[0]
          : { ...item },
      )
    apply({ ...layout, blocks: next }, pos)
    reveal(pos)
    if (window.innerWidth <= 900) open('')
  }
  function patch(change: Partial<Block>) {
    apply({ ...layout, blocks: layout.blocks.map((b, i) => (i === selected ? { ...b, ...change } : b)) })
  }
  function drag(item: number | Kind) {
    return {
      draggable: true,
      onDragStart: (e: DragEvent) => {
        dragging.current = item
        e.dataTransfer.effectAllowed = typeof item === 'number' ? 'move' : 'copy'
        e.dataTransfer.setData('text/plain', String(item))
      },
      onDragEnd: () => {
        dragging.current = null
        mark(-1)
      },
    }
  }
  function drop(i: number, last = false) {
    const at = (e: DragEvent) => {
      const r = e.currentTarget.getBoundingClientRect()
      return i + Number(!last && e.clientY > r.top + r.height / 2)
    }
    return {
      onDragOver: (e: DragEvent) => {
        if (dragging.current === null) return
        e.preventDefault()
        mark(at(e))
      },
      onDrop: (e: DragEvent) => {
        e.preventDefault()
        if (dragging.current !== null) insert(dragging.current, at(e))
        mark(-1)
        dragging.current = null
      },
    }
  }
  function frame(child: ReactNode, i: number) {
    const b = layout.blocks[i]
    return (
      <div
        className={'edit-block ' + (i === selected ? 'picked ' : '') + (target === i ? 'before' : '')}
        {...drag(i)}
        {...drop(i)}
        onClick={() => focus(i)}
        role="button"
        aria-label={`${tr('选择')} ${tr(blocks[b.kind][0])} ${i + 1}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            focus(i)
          }
        }}
      >
        <div inert>{child}</div>
        <span>
          <GripVertical size={15} />
          {tr(blocks[b.kind][0])}
        </span>
      </div>
    )
  }
  function group(title: string, items: object) {
    return (
      <>
        <h3>{tr(title)}</h3>
        <div className="palette">
          {keys(items)
            .filter((k) => (tr(blocks[k][0]) + k).toLowerCase().includes(filter.toLowerCase()))
            .map((k) => (
              <button key={k} {...drag(k)} onClick={() => insert(k, layout.blocks.length)} data-add={k}>
                <GripVertical />
                {tr(blocks[k][0])}
                <Plus />
              </button>
            ))}
        </div>
      </>
    )
  }
  const right = panel === '属性',
    close = () => show(''),
    name = layout.id === 'custom' ? 'Studio' : layout.id
  return (
    <main className="editor">
      <header className="ed-top">
        <a className="icon-btn" href="#gallery" aria-label={tr('返回图库')}>
          <ArrowLeft />
        </a>
        <a className="brand" href="#gallery">
          <img src="./mark.svg" alt="" />
        </a>
        <label className="ed-template">
          {layout.name}
          <ChevronDown size={16} />
          <select
            aria-label={tr('切换模板')}
            value={base.id}
            onChange={(e) => {
              location.hash = '#edit/' + (e.target.value === 'custom' ? 'blank' : e.target.value)
            }}
          >
            <option value="custom">{tr('自由搭建')} </option>
            {templates.map((t) => (
              <option value={t.id} key={t.id}>
                {t.id}　{tr(t.name)}
              </option>
            ))}
          </select>
        </label>
        <span className="divider" />
        <button
          className="icon-btn"
          title={tr('撤销')}
          disabled={!past.length}
          onClick={() => history(true)}
        >
          <Undo2 />
        </button>
        <button
          className="icon-btn"
          title={tr('重做')}
          disabled={!future.length}
          onClick={() => history(false)}
        >
          <Redo2 />
        </button>
        <div className="spacer" />
        <a className="ed-ad" href="https://ruodao.com" target="_blank" rel="noopener noreferrer">
          {tr('广告')} · ruodao.com
        </a>
        <small>{tr('本地草稿')} </small>
        <button className="ui-btn" onClick={() => show('preview')}>
          <Eye />
          {tr('预览')}{' '}
        </button>
        <button className="ui-btn primary" onClick={() => show('export')}>
          <Code2 />
          {tr('导出')}{' '}
        </button>
      </header>
      <div className="ed-content">
        <aside className={'ed-left ' + (['组件', '图层'].includes(panel) ? 'visible' : '')}>
          <div className="ed-tabs">
            {views.slice(0, 2).map((x, i) => (
              <button
                key={x}
                aria-pressed={panel === x || (panel === '属性' && !i)}
                onClick={() => open(x)}
              >
                {i ? <Layers /> : <LayoutGrid />}
                {tr(x)}
              </button>
            ))}
            <button aria-label={tr('收起')} className="narrow" onClick={() => open('')}>
              <X />
            </button>
          </div>
          {panel === '图层' ? (
            <div className="ed-list">
              {layout.blocks.map((b, i) => (
                <button
                  key={i}
                  {...drag(i)}
                  {...drop(i)}
                  className={(selected === i ? 'on ' : '') + (target === i ? 'before' : '')}
                  onClick={() => {
                    focus(i)
                    reveal(i)
                  }}
                >
                  <GripVertical /> {i + 1}. {tr(blocks[b.kind][0])}
                </button>
              ))}
            </div>
          ) : (
            <>
              <input
                className="ed-field"
                placeholder={tr('查找组件或区块')}
                value={filter}
                onChange={(e) => search(e.target.value)}
              />
              {group('基础组件', primitives)}
              {group('页面区块', sections)}
            </>
          )}
        </aside>
        <div className="ed-center">
          <header>
            <Devices value={layout.device} onChange={(device) => apply({ ...layout, device })} />
            <button className="icon-btn" title={tr('恢复初始布局')} onClick={() => show('reset')}>
              <RotateCcw />
            </button>
          </header>
          <div ref={stage} className="ed-scroll">
            <div className={'sheet ' + (mobile ? 'sm' : '')}>
              <Scaled width={mobile ? 390 : 1200} live>
                <Page layout={layout} wrap={frame} />
              </Scaled>
              <div
                className={'ed-end ' + (target === layout.blocks.length ? 'before' : '')}
                {...drop(layout.blocks.length, true)}
              >
                <Plus size={18} />
                {tr('拖入组件，或点按组件添加')}{' '}
              </div>
            </div>
          </div>
          <div className="ed-tabs narrow">
            {views.map((x, i) => (
              <button key={x} aria-pressed={panel === x} onClick={() => open(panel === x ? '' : x)}>
                {[<Box />, <Layers />, <SlidersHorizontal />][i]}
                {tr(x)}
              </button>
            ))}
          </div>
        </div>
        <aside className={'ed-right ' + (right ? 'visible' : '')}>
          <h2>
            {tr('页面设置')}{' '}
            <button className="icon-btn narrow" aria-label={tr('收起属性')} onClick={() => open('')}>
              <X />
            </button>
          </h2>
          <label>
            {tr('项目名称')}{' '}
            <input
              className="ed-field"
              value={layout.name}
              onChange={(e) => apply({ ...layout, name: e.target.value })}
            />
          </label>
          <label>
            {tr('主题色')}{' '}
            <span className="color-picker">
              <input
                type="color"
                value={layout.accent}
                onChange={(e) => apply({ ...layout, accent: e.target.value })}
              />
              {layout.accent}
            </span>
          </label>
          {current && (
            <>
              <h2>
                {tr(blocks[current.kind][0])}
                <code>{current.kind}</code>
              </h2>
              <div className="ed-controls">
                <button
                  title={tr('上移')}
                  disabled={!selected}
                  onClick={() => insert(selected, selected - 1)}
                >
                  <ArrowUp />
                </button>
                <button
                  title={tr('下移')}
                  disabled={selected === layout.blocks.length - 1}
                  onClick={() => insert(selected, selected + 2)}
                >
                  <ArrowDown />
                </button>
                <button title={tr('复制区块')} onClick={() => insert(current, selected + 1)}>
                  <Copy />
                </button>
                <button
                  title={tr('删除区块')}
                  onClick={() =>
                    apply({ ...layout, blocks: layout.blocks.filter((_, i) => i !== selected) })
                  }
                >
                  <Trash2 />
                </button>
              </div>
              {current.kind in primitives && (
                <div className="ed-layout">
                  <label>
                    {tr('桌面宽度')}{' '}
                    <select
                      className="ed-field"
                      value={current.span ?? 2}
                      onChange={(e) => patch({ span: e.target.value === '1' ? 1 : 2 })}
                    >
                      <option value={2}>{tr('整行')} </option>
                      <option value={1}>{tr('半行')} </option>
                    </select>
                  </label>
                  <label>
                    {tr('对齐')}{' '}
                    <select
                      className="ed-field"
                      value={current.align ?? 'start'}
                      onChange={(e) => patch({ align: e.target.value as Block['align'] })}
                    >
                      <option value="start">{tr('靠左')} </option>
                      <option value="center">{tr('居中')} </option>
                      <option value="end">{tr('靠右')} </option>
                    </select>
                  </label>
                </div>
              )}
              <label>
                {tr('标题 / 文案')}{' '}
                <textarea
                  className="ed-field"
                  rows={2}
                  value={current.title}
                  onChange={(e) => patch({ title: e.target.value })}
                />
              </label>
              {(blocks[current.kind][2] || current.text) && (
                <label>
                  {['goods', 'article'].includes(current.kind)
                    ? tr('图片标识，用逗号分隔')
                    : tr('内容 / 选项')}
                  <textarea
                    className="ed-field"
                    rows={3}
                    value={current.text}
                    onChange={(e) => patch({ text: e.target.value })}
                  />
                </label>
              )}
              {['hero', 'cover', 'story', 'products', 'journal', 'login', 'contact', 'booking'].includes(
                current.kind,
              ) && (
                <label>
                  {tr('操作按钮')}{' '}
                  <input
                    className="ed-field"
                    value={current.action}
                    onChange={(e) => patch({ action: e.target.value })}
                  />
                </label>
              )}
              {['hero', 'cover', 'story', 'products', 'journal', 'login'].includes(current.kind) && (
                <label>
                  {tr('主图')}{' '}
                  <select
                    className="ed-field"
                    value={current.image || ''}
                    onChange={(e) => patch({ image: e.target.value })}
                  >
                    <option value="">{tr('默认')} </option>
                    {images.map((x) => (
                      <option key={x}>{tr(x)}</option>
                    ))}
                  </select>
                </label>
              )}
            </>
          )}
          <p>{tr('拖动调整顺序，或选中区块后使用上移、下移。点击预览体验交互。')} </p>
          <a className="ed-blank" href="#edit/blank">
            {tr('打开自由画布')}{' '}
          </a>
        </aside>
      </div>
      {popup === 'reset' && (
        <Modal title={tr('恢复初始布局？')} close={close}>
          <p>{tr('当前草稿将恢复为初始状态，本次编辑内可以撤销。')} </p>
          <button
            className="ui-btn primary"
            onClick={() => {
              apply(base, 0)
              close()
              notify(tr('已恢复初始布局'))
            }}
          >
            {tr('恢复')}{' '}
          </button>
        </Modal>
      )}
      {popup === 'preview' && (
        <Modal title={layout.name} wide close={close}>
          <div className="preview-body">
            <View layout={layout} />
          </div>
        </Modal>
      )}
      {popup === 'export' && (
        <Modal title={tr('导出搭建结果')} close={close}>
          <p>
            {tr(
              '将组件包下载到 React 19 项目，运行 npm install ./ruodao-ui.tgz，再将 App.tsx 放进源码目录。',
            )}{' '}
          </p>
          <pre>{source(layout)}</pre>
          <CopyButton text={source(layout)} />
          <CopyButton
            label={tr('复制给 AI')}
            text={promptFor(layout) + tr('\n以以下配置为准。\n') + JSON.stringify(layout)}
          />
          <button className="ui-btn primary" onClick={() => download('App.tsx', source(layout))}>
            <Download />
            App.tsx
          </button>
          <button
            className="ui-btn"
            onClick={() => download(name + '.json', JSON.stringify(layout, null, 2))}
          >
            <Download />
            JSON
          </button>
          <a className="ui-btn" href="./ruodao-ui.tgz" download>
            <Download />
            {tr('组件包')}{' '}
          </a>
        </Modal>
      )}
    </main>
  )
}
