'use client'

import Navbar from '../components/navigation/Navbar'
import Hero from '../components/hero/Hero'
import Introduction from '../components/introduction/Introduction'
import Services from '../components/services/Services'
import Solutions from '../components/solutions/Solutions'
import AIPlayground from '../components/ai-preview/AIPlayground'
import TechnologyShowcase from '../components/technology/TechnologyShowcase'
import FeaturedProject from '../components/projects/FeaturedProject'
import HowWeWork from '../components/process/HowWeWork'
import WhyVira from '../components/why-vira/WhyVira'
import ContactCTA from '../components/contact/ContactCTA'
import Footer from '../components/footer/Footer'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[100vh]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Introduction />
        <Services />
        <Solutions />
        <AIPlayground />
        <TechnologyShowcase />
        <FeaturedProject />
        <HowWeWork />
        <WhyVira />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}
