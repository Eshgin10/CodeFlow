import { Code02, Cursor03, FileCode01, Stars01, CornerUpLeft, Check, ArrowRight } from '@untitledui/icons'
import { useState } from 'react'
import './CTA.css'

function Pointer({ label }) {
  return <span className="editor-pointer" aria-hidden="true"><Cursor03 /><small>{label}</small></span>
}

function ReviewDemo() {
  const [fixed, setFixed] = useState(false)
  const retries = 0
  const result = fixed ? (retries ?? 3) : (retries || 3)

  return (
    <div className="sample-review" aria-label="Interactive code review example" role="group">
      <div className="sample-title">
        <span className="editor-dots" aria-hidden="true" />
        <span className="editor-tab"><FileCode01 size={16} />config.js</span>
        <span className="editor-presence" aria-hidden="true"><Code02 size={26} /><Stars01 size={26} /></span>
        <span>Live demo</span>
      </div>
      <pre><code>{[
        <><b>const</b> config = {'{'}</>,
        <>  <mark>retries: <em>0</em></mark><Pointer label="You" /></>,
        '};',
        '',
        <><b>function</b> <i>getLimit</i>(config) {'{'}</>,
        <>  <b>const</b> limit =</>,
        <>    <mark>config.retries {fixed ? '??' : '||'} <em>3</em></mark>;<Pointer label="CodeFlow" /></>,
        '  return limit;',
        '}',
        '',
        <><b>const</b> limit = <i>getLimit</i>(config);</>
      ].map((line, index) => (
        <span className="editor-line" key={index}><span aria-hidden="true">{index + 1}</span>{line}</span>
      ))}</code></pre>

      <div className="sample-feedback" aria-live="polite">
        <strong>
          <Stars01 size={20} />
          {fixed ? 'Fix applied' : 'CodeFlow suggestion'}
        </strong>
        <p>{fixed ? 'Zero stays zero. Only null or undefined will trigger the default.' : 'The default overrides zero. Use ?? to keep retries disabled.'}</p>
      </div>
      <div className="sample-controls">
        <output>Retry limit <b>{result}</b></output>
        <button type="button" onClick={() => setFixed(value => !value)}>
          {fixed ? 'Undo fix' : 'Apply fix'}
          {fixed ? <CornerUpLeft size={17} /> : <Check size={17} />}
        </button>
      </div>
    </div>
  )
}

export default function CTA() {
  return (
    <section id="contact" className="cta-section" aria-labelledby="cta-title">
      <div className="cta-box">
        <div className="cta-copy">
          <h2 id="cta-title">Catch the bug<br />before you ship.</h2>
          <p>Get a second pair of eyes on every pull request. Try CodeFlow free for 14 days.</p>
          <a href="#pricing">
            Compare plans
            <ArrowRight size={20} />
          </a>
        </div>
        <ReviewDemo />
      </div>
    </section>
  )
}
