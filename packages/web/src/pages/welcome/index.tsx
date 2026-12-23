import { useEffect, useState } from 'react'
import { TryDemoModal } from '@/pages/demo/try-demo-modal'
import { WelcomeCta } from './welcome-cta'
import { WelcomeFeatures } from './welcome-features'
import { WelcomeFooter } from './welcome-footer'
import { WelcomeHero } from './welcome-hero'
import { WelcomeNav } from './welcome-nav'
import { WelcomeStats } from './welcome-stats'

export default function WelcomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'InboxFM Connect — AI-first workflow automation'
    return () => {
      document.title = previousTitle
    }
  }, [])

  const handleOpenDemo = () => {
    setIsDemoModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WelcomeNav onTryDemo={handleOpenDemo} />
      <main>
        <WelcomeHero onTryDemo={handleOpenDemo} />
        <WelcomeStats />
        <WelcomeFeatures />
        <WelcomeCta onTryDemo={handleOpenDemo} />
      </main>
      <WelcomeFooter />
      <TryDemoModal open={isDemoModalOpen} onOpenChange={setIsDemoModalOpen} />
    </div>
  )
}
