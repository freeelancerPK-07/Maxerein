'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'

export function Preloader({ onComplete }) {
  const containerRef = useRef(null)
  const curtainRef = useRef(null)
  const counterRef = useRef(null)
  const barRef = useRef(null)
  const [isDone, setIsDone] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setIsDone(true)
        onComplete?.()
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counter = { value: 0 }
        const tl = gsap.timeline({
          onComplete: () => {
            setIsDone(true)
            onComplete?.()
          },
        })

        tl.to(counter, {
          value: 100,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(
                Math.round(counter.value)
              ).padStart(2, '0')
            }
          },
        })

        tl.to(
          barRef.current,
          {
            scaleX: 1,
            duration: 1.35,
            ease: 'power2.inOut',
          },
          0
        )

        tl.to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '+=0.15'
        )
      })
    },
    { scope: containerRef }
  )

  if (isDone) return null

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 pointer-events-auto">
      <div
        ref={curtainRef}
        role="status"
        aria-label="Loading Maxrein Software Solutions"
        className="flex h-full w-full flex-col justify-between bg-bg px-6 py-8 md:px-12 md:py-12 will-change-transform"
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted">
          <span className="font-display font-medium text-ink">Maxrein</span>
          <span>Software Solutions</span>
        </div>

        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Initializing experience
            </span>
            <div className="font-display text-6xl font-semibold tracking-tight text-ink tabular-nums md:text-8xl">
              <span ref={counterRef}>00</span>
              <span className="text-accent">%</span>
            </div>
          </div>

          <div className="h-px w-full overflow-hidden bg-border">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0 bg-accent will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Preloader
