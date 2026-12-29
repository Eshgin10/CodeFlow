import { Infinity as InfinityIcon } from '@untitledui/icons'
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
              <InfinityIcon size={90} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
