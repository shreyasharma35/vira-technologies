import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import ContactHero from '../../components/contact-page/ContactHero'
import ContactInfoAndForm from '../../components/contact-page/ContactInfoAndForm'
import ContactProcessAndFAQ from '../../components/contact-page/ContactProcessAndFAQ'

export const metadata: Metadata = {
  title: 'Contact Us — Vira Technologies',
  description:
    'Connect with Vira Technologies for custom software development, AI integration, web and mobile apps, automation, and cloud solutions.',
}

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <ContactHero />
        <ContactInfoAndForm />
        <ContactProcessAndFAQ />
      </main>
      <Footer />
    </div>
  )
}
