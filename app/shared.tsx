import { useText } from '../ui/locale.js'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy, Monitor, Smartphone, X } from 'lucide-react'
import { Page, type Layout, type Device } from '../ui/index.js'
export function useLocal<T>(key: string, def: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? 'null') ?? def
    } catch {
      return def
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      notify('浏览器存储不可用，刷新前请导出')
    }
  }, [key, value])
  return [value, set] as const
}
export function notify(message: string) {
  window.dispatchEvent(new CustomEvent('toast', { detail: message }))
}
export function Toast() {
  const [msg, set] = useState('')
  useEffect(() => {
    let timer = 0
    function receive(e: Event) {
      set((e as CustomEvent).detail)
      clearTimeout(timer)
      timer = window.setTimeout(() => set(''), 2400)
    }
    window.addEventListener('toast', receive)
    return () => {
      window.removeEventListener('toast', receive)
      clearTimeout(timer)
    }
  }, [])
  return msg ? (
    <div role="status" className="toast">
      {msg}
    </div>
  ) : null
}
export function CopyButton({
  text,
  label = '复制代码',
  primary = false,
}: {
  text: string
  label?: string
  primary?: boolean
}) {
  const tr = useText()

  const [copied, set] = useState(false),
    [manual, show] = useState(false)
  return (
    <>
      <button
        className={'ui-btn ' + (primary ? 'primary' : '')}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            set(true)
            setTimeout(() => set(false), 1800)
          } catch {
            show(true)
          }
        }}
      >
        {copied ? <Check /> : <Copy />}
        {copied ? tr('已复制') : tr(label)}
      </button>
      {manual && (
        <Modal title={tr('请手动复制')} close={() => show(false)}>
          <textarea autoFocus readOnly onFocus={(e) => e.target.select()} value={text} />
        </Modal>
      )}
    </>
  )
}
export function Devices({ value, onChange }: { value: Device; onChange: (device: Device) => void }) {
  const tr = useText()

  return (
    <div className="devices">
      {(['PC', 'M'] as const).map((d) => (
        <button key={d} aria-pressed={d === value} onClick={() => onChange(d)}>
          {d === 'PC' ? <Monitor /> : <Smartphone />}
          {d === 'PC' ? tr('PC 端') : tr('手机端')}
        </button>
      ))}
    </div>
  )
}
export function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  wide?: boolean
}) {
  const tr = useText()

  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      className={'modal ' + (wide ? 'wide' : '')}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <section>
        <div className="modal-title">
          <strong>{title}</strong>
          <button className="icon-btn" aria-label={tr('关闭')} onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  )
}

export function Scaled({
  width,
  children,
  live = false,
}: {
  width: number
  children: ReactNode
  live?: boolean
}) {
  const frame = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = frame.current!,
      c = canvas.current!
    function size() {
      const scale = el.clientWidth / width
      c.style.transform = `scale(${scale})`
      if (live) el.style.height = Math.ceil(c.offsetHeight * scale) + 'px'
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(el)
    if (live) ro.observe(c)
    return () => ro.disconnect()
  }, [width, live])
  return (
    <div className={'scaled ' + (live ? 'live' : '')} ref={frame}>
      <div ref={canvas} style={{ width }}>
        {children}
      </div>
    </div>
  )
}
export function View({ layout, small = false }: { layout: Layout; small?: boolean }) {
  const m = layout.device === 'M'
  return small ? (
    <div className={'mini ' + (m ? 'phone' : '')} inert>
      <Scaled width={m ? 390 : 1200}>
        <Page layout={layout} />
      </Scaled>
    </div>
  ) : (
    <div className={'fullview ' + (m ? 'mobile' : '')}>
      <Page key={layout.id} layout={layout} />
    </div>
  )
}
export function download(name: string, value: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([value], { type: 'text/plain;charset=utf-8' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
