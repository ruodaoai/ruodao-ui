import { useText } from './locale.js'
import { useState, type ComponentProps, type ReactNode } from 'react'
import { CheckCircle2, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Block } from './registry.js'
export function Button({ className = '', type = 'button', ...p }: ComponentProps<'button'>) {
  return <button type={type} className={'rd-btn ' + className} {...p} />
}
export function Input(p: ComponentProps<'input'>) {
  return <input {...p} className={'rd-input ' + (p.className || '')} />
}
export function Select(p: ComponentProps<'select'>) {
  return <select {...p} className={'rd-input ' + (p.className || '')} />
}
export function Switch({ children, ...p }: ComponentProps<'input'>) {
  return (
    <label className="rd-line">
      <input {...p} className="rd-switch" type="checkbox" role="switch" />
      {children}
    </label>
  )
}
export function Checkbox({ children, ...p }: ComponentProps<'input'>) {
  return (
    <label className="rd-line">
      <input {...p} type="checkbox" />
      {children}
    </label>
  )
}
export function Slider(p: ComponentProps<'input'>) {
  return <input {...p} type="range" />
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="rd-badge">{children}</span>
}
export function Card(p: ComponentProps<'div'>) {
  return <div {...p} className={'rd-card ' + (p.className || '')} />
}
export function Alert({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rd-alert" role="status">
      <CheckCircle2 size={20} />
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
    </div>
  )
}
export function Avatar({ name }: { name: string }) {
  return (
    <span className="rd-avatar" aria-label={name}>
      {name.slice(0, 1).toUpperCase()}
    </span>
  )
}
export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="rd-card">
      <summary>
        {title}
        <ChevronDown size={16} />
      </summary>
      {children}
    </details>
  )
}
export function Progress({ value, title }: { value: number; title: string }) {
  return (
    <label>
      {title} · {value}%<progress max={100} value={value} />
    </label>
  )
}
export function Tabs({
  items,
  value,
  onChange,
}: {
  items: string[]
  value: number
  onChange: (index: number) => void
}) {
  return (
    <div className="rd-tabs">
      {items.map((item, i) => (
        <button key={i} aria-pressed={value === i} onClick={() => onChange(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}
export function Pagination({
  count,
  value,
  onChange,
}: {
  count: number
  value: number
  onChange: (index: number) => void
}) {
  const tr = useText()

  return (
    <div className="rd-line">
      <Button aria-label={tr('上一页')} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <ChevronLeft size={16} />
      </Button>
      {value} / {count}
      <Button aria-label={tr('下一页')} disabled={value >= count} onClick={() => onChange(value + 1)}>
        <ChevronRight size={16} />
      </Button>
    </div>
  )
}
export function Primitive({
  block: { kind, title, text },
  act,
}: {
  block: Block
  act: (label: string) => void
}) {
  const [index, set] = useState(0),
    n = Math.min(100, Math.max(1, parseInt(text) || 1))
  switch (kind) {
    case 'button':
      return <Button onClick={() => act(title)}>{title}</Button>
    case 'input':
      return (
        <label>
          {title}
          <Input placeholder={text} />
        </label>
      )
    case 'select':
      return (
        <label>
          {title}
          <Select>
            {text.split(',').map((t, i) => (
              <option key={i}>{t}</option>
            ))}
          </Select>
        </label>
      )
    case 'switch':
      return <Switch defaultChecked>{title}</Switch>
    case 'checkbox':
      return <Checkbox defaultChecked>{title}</Checkbox>
    case 'slider':
      return (
        <label>
          {title}
          <Slider key={n} defaultValue={n} />
        </label>
      )
    case 'tabs':
      return <Tabs items={title.split(',')} value={index} onChange={set} />
    case 'badge':
      return <Badge>{title}</Badge>
    case 'avatar':
      return (
        <div className="rd-line">
          <Avatar name={title} />
          <div>
            {title}
            <small>{text}</small>
          </div>
        </div>
      )
    case 'progress':
      return <Progress title={title} value={n} />
    case 'alert':
      return <Alert title={title}>{text}</Alert>
    case 'card':
      return (
        <Card>
          <strong>{title}</strong>
          <p>{text}</p>
        </Card>
      )
    case 'accordion':
      return <Accordion title={title}>{text}</Accordion>
    case 'pagination':
      return (
        <div aria-label={title}>
          <Pagination count={n} value={Math.min(index + 1, n)} onChange={(p) => set(p - 1)} />
        </div>
      )
  }
}
