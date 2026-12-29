import { FileCode01, Stars01, CornerUpLeft, Check, ArrowRight } from '@untitledui/icons'
import { useState } from 'react'
import './CTA.css'

function ReviewDemo() {
  const [fixed, setFixed] = useState(false)
  const retries = 0
  const result = fixed ? (retries ?? 3) : (retries || 3)

  return (
    <div className="sample-review" aria-label="Interactive code review example" role="group">
      <div className="sample-title">
        <FileCode01 size={18} />
        config.js <span>Interactive demo</span>
      </div>
      <pre><code><span>1</span><b>const</b> retries = <em>0</em>;<br />
        <span>2</span><b>const</b> limit = retries <mark>{fixed ? '??' : '||'}</mark> <em>3</em>;</code></pre>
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
