import { ArrowRight, BookOpen01, CheckCircle, FileCode01, RefreshCw01, ShieldTick, XClose } from '@untitledui/icons'
import { useRef, useState } from 'react'
import './CaseStudies.css'

const examples = [
  {
    title: 'The missing orders',
    summary: 'Trace a checkout bug across three files.',
    art: (
      <span className="case-files">
        {['cart.ts', 'checkout.ts', 'orders.ts'].map(file =>
          <span key={file}><FileCode01 size={22} />{file}</span>
        )}
      </span>
    ),
    problem: 'A buyer pays for a cart, but the order page shows an empty list. The payment request succeeds, so the checkout logs look normal.',
    approach: 'Follow the cart from checkout to order creation. CodeFlow flags a shared array that gets cleared as soon as the payment completes.',
    change: 'Copy the list when creating the order. A regression test can now clear the cart and check that the order still contains both items.',
    code: 'const order = { items: [...cart.items] }'
  },
  {
    title: 'A safer code review',
    summary: 'Catch a race between two search requests.',
    art: (
      <span className="case-review">
        <ShieldTick size={54} />
        <span>Review complete</span>
      </span>
    ),
    problem: 'A search for “blue” sometimes shows results for “bl”. Two requests are in flight, and the older one can finish last.',
    approach: 'During review, CodeFlow points out that both responses update the same list. Assign each query an ID and only display results for the latest one.',
    change: 'Simulate a slow first request and a fast second request. The late response now leaves the newer results on screen.',
    code: 'if (id === latestId) show(results)'
  },
  {
    title: 'API docs in sync',
    summary: 'Fix an outdated TypeScript example.',
    art: (
      <span className="case-sync">
        <span className="case-sync-source">
          <span><FileCode01 size={19} />upload.ts</span>
          <code>upload(file, <b>options</b>)</code>
        </span>
        <span className="case-sync-guide">
          <span><BookOpen01 size={19} />API docs<CheckCircle size={18} /></span>
          <code>{'{ compress: true }'}</code>
        </span>
        <RefreshCw01 size={42} />
      </span>
    ),
    problem: 'A release changes the upload function to take an options object. The quickstart still passes a boolean, so its example fails to compile.',
    approach: 'Compare the exported TypeScript signature with the example in the guide. CodeFlow suggests replacing the boolean with a named option.',
    change: 'Run the revised snippet through the type checker alongside the source. It now matches the public API, and future mismatches can fail the build.',
    code: 'await upload(file, { compress: true })'
  }
]

export default function CaseStudies() {
  const panel = useRef(null)
  const [selected, setSelected] = useState(0)
  const study = examples[selected]
  return (
    <section className="case-studies" id="cases" aria-labelledby="cases-title">
      <div className="case-inner">
        <h2 id="cases-title">Case studies</h2>
        <p>Three example projects. <strong>See how CodeFlow helps</strong> track down a bug, review a change, and keep docs current.</p>
        <div className="case-grid">
          {examples.map((item, index) => (
            <button key={item.title} type="button" className="case-card" aria-haspopup="dialog"
              onClick={() => { setSelected(index); panel.current.showModal() }}>
              <span className="case-art" aria-hidden="true">{item.art}</span>
              <span className="case-caption"><strong>{item.title}</strong>{item.summary}</span>
              {index < examples.length - 1 && <span className="case-arrow" aria-hidden="true">
                <ArrowRight size={19} />
              </span>}
            </button>
          ))}
        </div>
      </div>
      <dialog className="case-dialog" ref={panel} aria-labelledby="case-name">
        <form method="dialog"><button aria-label="Close case study"><XClose size={20} /></button></form>
        <small>Example project 0{selected + 1} / 03</small>
        <h3 id="case-name">{study.title}</h3>
        <p>{study.problem}</p>
        <h4>How CodeFlow helps</h4>
        <p>{study.approach}</p>
        <code>{study.code}</code>
        <h4>Checking the fix</h4>
        <p>{study.change}</p>
      </dialog>
    </section>
  )
}
