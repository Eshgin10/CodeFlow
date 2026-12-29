import { useState } from 'react'
import './CTA.css'

function ReviewDemo() {
  const [fixed, setFixed] = useState(false)
  const retries = 0
  const result = fixed ? (retries ?? 3) : (retries || 3)

  return (
    <div className="sample-review" aria-label="Interactive code review example" role="group">
      <div className="sample-title">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H4v18h16V8l-5-5H8ZM14 3v6h6M8 13h8M8 17h5" />
        </svg>
        config.js <span>Interactive demo</span>
      </div>
      <pre><code><span>1</span><b>const</b> retries = <em>0</em>;<br />
        <span>2</span><b>const</b> limit = retries <mark>{fixed ? '??' : '||'}</mark> <em>3</em>;</code></pre>
      <div className="sample-feedback" aria-live="polite">
        <strong>
          <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 2Q11 12 21 13Q11 14 10 24Q9 14 0 13Q9 12 10 2M19 0Q19 5 24 5Q19 5 19 10Q19 5 14 5Q19 5 19 0"/>
          </svg>
          {fixed ? 'Fix applied' : 'CodeFlow suggestion'}
        </strong>
        <p>{fixed ? 'Zero stays zero. Only null or undefined will trigger the default.' : 'The default overrides zero. Use ?? to keep retries disabled.'}</p>
      </div>
      <div className="sample-controls">
        <output>Retry limit <b>{result}</b></output>
        <button type="button" onClick={() => setFixed(value => !value)}>
          {fixed ? 'Undo fix' : 'Apply fix'}
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={fixed ? 'M8 3L3 8l5 5M3 8h9a5 5 0 010 10' : 'M3 10l5 5L17 5'} />
          </svg>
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
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M2 10H17M11 4L17 10L11 16"/>
            </svg>
          </a>
        </div>
        <ReviewDemo />
      </div>
    </section>
  )
}
