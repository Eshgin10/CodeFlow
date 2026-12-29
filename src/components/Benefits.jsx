import { ZapFast, FileCheck02, Fingerprint04, Rocket02, LinkBroken02, Diamond01 } from '@untitledui/icons'
import { useState, useEffect } from 'react'
import './Benefits.css'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const BenefitCard = ({ icon, title, description }) => {
  return (
    <div className="benefit-card">
      <div className="benefit-icon">
        {icon}
      </div>
      <h3 className="benefit-title">{title}</h3>
      <p className="benefit-desc">{description}</p>
    </div>
  )
}

const Benefits = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(max-width: 768px)').matches
  })
  const [sectionRef, isVisible] = useIntersectionObserver({ trackOnce: !isSmallScreen })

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

  return (
    <section 
      ref={sectionRef}
      id="benefits" 
      className="benefits-section"
    >
      <div className="benefits-container">
        <div className={`benefits-intro animate-header ${isVisible ? 'animate-in' : ''}`}>
          <h2 className="benefits-main-headline">Why Choose CodeFlow</h2>
          <p className="benefits-secondary-text">
            Powerful features designed to accelerate your development workflow and boost your productivity
          </p>
        </div>

        <div className="benefits-grid">
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<ZapFast />}
            title="Lightning Fast Performance"
            description="Get instant AI-powered suggestions as you type, with zero lag or interruption to your coding flow."
            />
          </div>
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<FileCheck02 />}
            title="Context-Aware Intelligence"
            description="Our AI understands your entire project architecture, providing suggestions that fit your codebase perfectly."
            />
          </div>
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<Fingerprint04 />}
            title="Privacy & Security First"
            description="Your code stays private. All processing happens locally on your machine with enterprise-grade security."
            />
          </div>
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<Rocket02 />}
            title="3x Faster Development"
            description="Ship features faster with intelligent autocomplete, automated documentation, and smart debugging tools."
            />
          </div>
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<LinkBroken02 />}
            title="Seamless Integration"
            description="Works with your favorite IDEs and tools. Get started in minutes with our simple setup process."
            />
          </div>
          <div className={`animate-item ${isVisible ? 'animate-in' : ''}`}>
            <BenefitCard
            icon={<Diamond01 />}
            title="Premium Support"
            description="Access our expert team 24/7 with priority support, dedicated onboarding, and regular updates."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits

