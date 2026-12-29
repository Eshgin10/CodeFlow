import './PlanStats.css'

export default function PlanStats() {
  return (
    <section className="plan-stats" id="numbers" aria-labelledby="numbers-title">
      <div className="stats-layout">
        <h2 id="numbers-title">CodeFlow<br />by the numbers</h2>
        <p>Start with a <strong>free trial.</strong> Move to unlimited completions when your team needs more.</p>
        <dl>
          <div>
            <dt>Monthly completion limit on Starter</dt>
            <dd>500</dd>
          </div>
          <div>
            <dt>Savings on Starter with annual billing</dt>
            <dd>25<span>%</span></dd>
          </div>
          <div>
            <dt>Free trial on every plan</dt>
            <dd>14 <span className="stats-unit">days</span></dd>
          </div>
          <div>
            <dt>Unlimited completions on Growth</dt>
            <dd aria-hidden="true">
              <svg width="90" height="48" viewBox="0 0 90 48" fill="none" stroke="currentColor" strokeWidth="6">
                <path d="M45 24C35 10 30 5 22 5a19 19 0 0 0 0 38c8 0 13-5 23-19C55 10 60 5 68 5a19 19 0 0 1 0 38c-8 0-13-5-23-19Z"/>
              </svg>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
