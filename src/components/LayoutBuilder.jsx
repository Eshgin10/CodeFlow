import { Code02, FileCode01, BookOpen01, GitBranch01, CheckCircle, AlertCircle } from '@untitledui/icons'
import './LayoutBuilder.css'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const languages = [
  'python', 'react', 'typescript', 'rust', 'nodedotjs', 'go',
  'github', 'javascript', 'vuedotjs', 'swift', 'html5', 'docker'
]

function Suggestion() {
  return (
    <div className="cf-matrix">
      <div className="cf-tiles">
        {languages.map(icon => <span key={icon}>
          <svg viewBox="0 0 24 24"><use href={import.meta.env.BASE_URL + 'stack.svg#' + icon} /></svg>
        </span>)}
      </div>
      <Code02 className="cf-terminal" size={78} />
    </div>
  )
}

const sources = [
  ['typescript', '#3178c6', 36, 44], ['javascript', '#fff', 36, 156],
  ['guide', '#70caff', 444, 44], ['branch', '#e0ecff', 444, 156]
]

function Documentation() {
  return (
    <svg className="cf-network" viewBox="0 0 480 200" fill="none">
      {sources.map(([name,color,x,y], i) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <g transform={`scale(${x < 240 ? 1 : -1} ${y < 100 ? 1 : -1})`}>
            <path id={'doc-route-' + i} d="M23 0H70Q82 0 82 12V28Q82 40 94 40H168" stroke="#506181"/>
            <circle r="3" fill="#91d9ff" className="cf-signal">
              <animateMotion dur="3s" begin={-i * .71 + 's'} repeatCount="indefinite">
                <mpath href={'#doc-route-' + i}/>
              </animateMotion>
            </circle>
          </g>
          {x < 240 ? (
            <g>
              <rect x="-20" y="-20" width="40" height="40" rx="3" fill={i === 0 ? 'white' : '#102348'}/>
              <use href={import.meta.env.BASE_URL + 'stack.svg#' + name} x="-20" y="-20" width="40" height="40" fill={color}/>
            </g>
          ) : (
            <g>
              <circle r="23" fill={color} fillOpacity=".12" stroke={color} strokeOpacity=".36"/>
              {name === 'guide' ? <BookOpen01 x="-12" y="-12" size={24} color={color} /> : <GitBranch01 x="-12" y="-12" size={24} color={color} />}
            </g>
          )}
        </g>
      ))}
      <g transform="translate(240 100)">
        <circle r="71" fill="#377bff" fillOpacity=".08" stroke="#407ffb" strokeOpacity=".26"/>
        <circle r="58" fill="#142442" stroke="#3465ad"/>
        <g className="cf-orbit">
          <circle cx="58" r="4" fill="#88ceff"/>
          <circle cx="-71" r="3" fill="#5795ff"/>
        </g>
        <circle r="34" fill="#276bff"/>
        <FileCode01 x="-18" y="-18" size={36} color="white" />
      </g>
    </svg>
  )
}

function Debugging() {
  return (
    <div className="cf-issues">
      {['Missing null check', 'Unused import', 'Async timeout', 'Invalid return type'].map((issue,i) =>
        <div key={issue}>
          <span>{i === 2 ? <AlertCircle size={18} /> : <CheckCircle size={18} />}</span>
          <div>{issue}<small>{['user.ts:42','index.ts:8','api.ts:26','cart.ts:91'][i]}</small></div>
          <b>{i === 2 ? 'Tracing' : 'Fixed'}</b>
        </div>
      )}
    </div>
  )
}

const checks = [[52,18],[62,21],[46,12],[74,17],[55,14],[84,20],[71,18],[90,24],[63,14],[81,17],[69,10],[87,20]]
function Review() {
  return (
    <div className="cf-report">
      <div className="cf-key"><strong>Review activity</strong><span>Passed</span><span>Flagged</span></div>
      <div className="cf-bars">
        {checks.map(([total,flagged],i) =>
          <span key={i} style={{height:total+'%', '--order':i}}>
            <i style={{height:flagged+'%'}} />
          </span>
        )}
        <div className="cf-callout">Pull request #128<strong>18 of 20 checks passed</strong></div>
      </div>
    </div>
  )
}

const features = [
  ['Contextual Code Suggestions', 'Get completions that follow the patterns and naming conventions in your codebase.', <Suggestion />],
  ['Automated Documentation', 'Keep function descriptions and examples in sync as your code changes.', <Documentation />],
  ['Intelligent Debugging', 'Trace errors across files and find the line that needs a fix.', <Debugging />, 'debugging'],
  ['Code Review Automation', 'Check every pull request against your team’s standards and see what needs attention before merging.', <Review />, 'review']
]

export default function LayoutBuilder() {
  const [ref, visible] = useIntersectionObserver({ trackOnce: false, threshold: 0, rootMargin: '80px' })
  return (
    <section ref={ref} id="features" className={'cf-features' + (visible ? ' in-view' : '')} aria-labelledby="features-title">
      <h2 id="features-title">Features</h2>
      <p>How we keep you in flow while coding</p>
      <div className="cf-grid">
        {features.map(([title, copy, visual, id]) =>
          <article key={title} id={id}>
            <h3>{title}</h3>
            <p>{copy}</p>
            <div className="cf-art" aria-hidden="true">{visual}</div>
          </article>
        )}
      </div>
    </section>
  )
}
