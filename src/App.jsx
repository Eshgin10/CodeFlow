import Hero from './components/Hero'
import Guide from './components/Guide'
import LayoutBuilder from './components/LayoutBuilder'
import Testimonials from './components/Testimonials'
import Benefits from './components/Benefits'
import CaseStudies from './components/CaseStudies'
import Pricing from './components/Pricing'
import PlanStats from './components/PlanStats'
import CTA from './components/CTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Hero />
      <Guide />
      <LayoutBuilder />
      <Benefits />
      <CaseStudies />
      <Testimonials />
      <PlanStats />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
