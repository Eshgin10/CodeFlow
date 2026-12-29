import { LinkExternal01 } from '@untitledui/icons'
import './Footer.css'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const Footer = () => {
  const [sectionRef, isVisible] = useIntersectionObserver()

  return (
    <footer 
      ref={sectionRef}
      className="footer"
    >
      <div className="footer-container">
        <div className={`footer-grid animate-header ${isVisible ? 'animate-in' : ''}`}>
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">CodeFlow</div>
            <p className="footer-tagline">
              AI-powered code assistance that understands your entire codebase.
            </p>
            <a className="footer-source" href="https://github.com/Eshgin10/CodeFlow">
              View on GitHub <LinkExternal01 size={17} />
            </a>
          </div>

          {/* Quick Links Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#features" className="footer-link">Features</a></li>
              <li><a href="#benefits" className="footer-link">Benefits</a></li>
              <li><a href="#cases" className="footer-link">Case studies</a></li>
              <li><a href="#numbers" className="footer-link">By the numbers</a></li>
              <li><a href="#pricing" className="footer-link">Pricing</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">Company</h3>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">Testimonials</a></li>
              <li><a href="#contact" className="footer-link">Try the demo</a></li>
              <li><a href="#" className="footer-link">Blog</a></li>
              <li><a href="#" className="footer-link">Careers</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">Resources</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Documentation</a></li>
              <li><a href="#" className="footer-link">API Reference</a></li>
              <li><a href="#" className="footer-link">Support</a></li>
              <li><a href="#" className="footer-link">Community</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">Legal</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Security</a></li>
              <li><a href="#" className="footer-link">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} CodeFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

