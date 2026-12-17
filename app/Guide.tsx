import { useText, useLang } from '../ui/locale.js'
import { Download, ArrowUpRight, FileJson, BookOpen } from 'lucide-react'
import { CopyButton } from './shared.js'
import { templates } from '../ui/index.js'
export function Guide() {
  const tr = useText()

  const en = useLang()
  const prompt = tr(
    '请读取 ruodaoUI 的 AI.md 和模板清单，为我的项目选择适合的 PC 与手机模板。先说明编号与理由，再按原有设计变量和组件实现。若我指定了编号，优先使用指定模板。保留可访问性、空态、错误和加载反馈。',
  )
  return (
    <main className="doc shell">
      <h1>{tr('AI 开发文档')} </h1>
      <p>{tr('把使用说明和组件包放进项目，AI 就能按编号选择模板、修改区块并接入业务。')} </p>
      <div className="chips">
        <a className="ui-btn primary" download href={en ? './AI.en.md' : './AI.md'}>
          <BookOpen />
          {tr('下载 AI.md')}{' '}
        </a>
        <a className="ui-btn" download href="./ruodao-ui.tgz">
          <Download />
          {tr('下载组件包')}{' '}
        </a>
        <a className="ui-btn" download href={en ? './registry.en.json' : './registry.json'}>
          <FileJson />
          {tr('模板清单')}{' '}
        </a>
        <a className="ui-btn" download href="./M-008.zip">
          <Download />
          {tr('M-008 微信小程序')}{' '}
        </a>
      </div>
      <h2>{tr('01　安装组件包')} </h2>
      <p>{tr('将 ruodao-ui.tgz 放在 React 19 项目根目录，在该目录运行')} </p>
      <pre>npm install ./ruodao-ui.tgz</pre>
      <h2>{tr('02　给 AI 一段任务说明')} </h2>
      <pre>{prompt}</pre>
      <CopyButton text={prompt} label={tr('复制任务说明')} />
      <h2>{tr('03　按编号选择')} </h2>
      <p>{tr('使用 PC-002 创建桌面数据工作台，M-002 对应手机布局。点击编号查看交互示例。')} </p>
      <pre>{`import { getTemplate, Page } from 'ruodao-ui'\nimport 'ruodao-ui/style.css'\n\nconst layout = getTemplate('PC-002', '${en ? 'en' : 'zh-CN'}')\nlayout.blocks[0].title = '${en ? 'Revenue this month' : '本月营收'}'\nexport default function App(){\n  return <Page layout={layout} onAction={(action) => console.log(action)} />\n}`}</pre>
      <div className="directory">
        {templates
          .filter((t) => t.device === 'PC')
          .map((t) => (
            <div className="suggestion" key={t.id}>
              <span>{tr(t.name)}</span>
              {['PC', 'M'].map((d) => {
                const id = d + t.id.slice(2)
                return (
                  <a key={d} href={'#preview/' + id}>
                    {id} <ArrowUpRight />
                  </a>
                )
              })}
            </div>
          ))}
      </div>
    </main>
  )
}
