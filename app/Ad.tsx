import { ArrowUpRight } from 'lucide-react'
import { useText } from '../ui/locale.js'

export function AdBar() {
  const tr = useText()
  return (
    <aside className="adbar" aria-label={tr('广告')}>
      <div className="shell">
        <a href="https://ruodao.com" target="_blank" rel="noopener noreferrer">
          <span className="ad-tag">{tr('广告')}</span>
          <strong>若道 ruodao.com</strong>
          <span className="ad-copy">{tr('AI 创作与 GEO 内容平台')}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}