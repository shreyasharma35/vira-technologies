import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import AIHero from '../../components/ai-playground-page/AIHero'
import AIWorkspace from '../../components/ai-playground-page/AIWorkspace'
import AIBusinessSections from '../../components/ai-playground-page/AIBusinessSections'

export const metadata: Metadata = {
  title: 'AI Playground — Vira Technologies',
  description:
    'Explore interactive AI product previews developed by Vira Technologies: AI Business Assistant, Content Generator, Idea Generator, and Chatbot Experience.',
}

export default function AIPlaygroundPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <AIHero />
        <AIWorkspace />
        <AIBusinessSections />
      </main>
      <Footer />
    </div>
  )
}
