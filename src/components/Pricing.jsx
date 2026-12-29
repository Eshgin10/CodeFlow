import { CheckCircle, Phone, ArrowRight } from '@untitledui/icons'
import './Pricing.css'
import { useState, useEffect } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const PricingCard = ({ title, description, price, period, features, ctaText, isHighlighted, isEnterprise }) => {
  return (
    <div className={`pricing-card ${isHighlighted ? 'pricing-card-highlighted' : ''}`}>
      <div className="pricing-card-header">
        <h3 className="pricing-card-title">{title}</h3>
        <p className="pricing-card-desc">{description}</p>
      </div>
      
      <div className="pricing-card-price">
        {price ? (
          <>
            <div className="pricing-amount">{price}</div>
            <div className="pricing-period">{period}</div>
          </>
        ) : (
          <div className="pricing-quote">Get quote</div>
        )}
      </div>

      <div className="pricing-card-divider"></div>

      <ul className="pricing-features">
        {features.map((feature, idx) => (
          <li key={idx} className="pricing-feature">
            <CheckCircle className="pricing-check" size={20} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button className="pricing-cta">
        <span>{ctaText}</span>
        {isEnterprise ? (
          <Phone className="pricing-phone-icon" size={20} />
        ) : (
          <ArrowRight className="pricing-btn-icon" size={20} />
        )}
      </button>
    </div>
  )
}

const Pricing = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(max-width: 768px)').matches
  })
  const [sectionRef, isVisible] = useIntersectionObserver({ trackOnce: !isSmallScreen })
  const [isYearly, setIsYearly] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return
    }

    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const handleChange = event => setIsSmallScreen(event.matches)

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }

    mediaQuery.addListener(handleChange)
    return () => mediaQuery.removeListener(handleChange)
  }, [])

  const plans = [
    {
      title: 'Starter',
      description: 'Perfect for individual developers',
      price: isYearly ? '$9' : '$12',
      period: isYearly ? 'per month, billed yearly' : 'per month',
      features: [
        'AI-powered code suggestions',
        'Basic context awareness',
        'Up to 500 completions/month',
        'Standard support',
        'Community access'
      ],
      ctaText: 'Start free trial',
      isHighlighted: false
    },
    {
      title: 'Growth',
      description: 'For growing teams',
      price: isYearly ? '$29' : '$39',
      period: isYearly ? 'per user/month, billed yearly' : 'per user/month',
      features: [
        'Everything in Starter',
        'Advanced contextual suggestions',
        'Unlimited completions',
        'Automated documentation',
        'Intelligent debugging',
        'Code review automation',
        'Priority support',
        'Team analytics'
      ],
      ctaText: 'Start free trial',
      isHighlighted: true
    },
    {
      title: 'Enterprise',
      description: 'Custom solutions at scale',
      price: null,
      period: 'Custom pricing',
      features: [
        'Everything in Growth',
        'Self-hosted deployment',
        'Custom AI model training',
        'Advanced security & compliance',
        'Dedicated support',
        'SLA guarantee',
        'Custom integrations',
        'Onboarding & training'
      ],
      ctaText: 'Contact sales',
      isHighlighted: false,
      isEnterprise: true
    }
  ]

  return (
    <section 
      ref={sectionRef}
      id="pricing" 
      className="pricing-section"
    >
      <div className="pricing-container">
        <div className={`pricing-intro animate-header ${isVisible ? 'animate-in' : ''}`}>
          <h2 className="pricing-main-title">Simple, transparent pricing</h2>
          <p className="pricing-subtitle">Choose the plan that fits your team's needs. All plans include a 14-day free trial.</p>
        </div>

        <div className={`pricing-toggle-wrapper animate-item ${isVisible ? 'animate-in' : ''}`}>
          <button 
            className={`pricing-toggle-btn ${isYearly ? 'active' : ''}`}
            onClick={() => setIsYearly(true)}
          >
            <span>Yearly</span>
            <span className="pricing-badge">Save 25%</span>
          </button>
          <button 
            className={`pricing-toggle-btn ${!isYearly ? 'active' : ''}`}
            onClick={() => setIsYearly(false)}
          >
            Monthly
          </button>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, idx) => (
            <div key={idx} className={`animate-item-scale ${isVisible ? 'animate-in' : ''}`}>
              <PricingCard {...plan} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

