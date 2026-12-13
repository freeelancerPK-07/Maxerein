'use client'

import { useCallback, useEffect, useState } from 'react'
import { useLenisScroll } from '../../hooks/useLenisScroll'
import { ScrollProgress } from '../ui/ScrollProgress'
import { Preloader } from '../sections/Preloader'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'

export function ClientShell({ children }) {
  useLenisScroll()

  const [showPreloader, setShowPreloader] = useState(false)

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('maxrein_preloader_seen') === 'true'
      if (!seen) setShowPreloader(true)
    } catch {
      setShowPreloader(false)
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem('maxrein_preloader_seen', 'true')
    } catch {
      // Ignore storage errors
    }
    setShowPreloader(false)
  }, [])

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-ink">
      {showPreloader ? <Preloader onComplete={handlePreloaderComplete} /> : null}
      <ScrollProgress />
      <Navbar />
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  )
}

export default ClientShell
