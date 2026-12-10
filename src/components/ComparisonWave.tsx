'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { DistortionWave } from 'distortion-waves'
import { DistortionWaveMount } from '@/components/DistortionWaveMount'

type Side = { label: string; lines: string[]; now: boolean }

function ComparisonCard({ label, lines, now }: Side) {
  return (
    <div
      className={`rounded-2xl p-5 min-h-[8.5rem] ${now ? '' : 'border border-border'}`}
      style={{ background: now ? 'var(--mat, #EEF0F3)' : 'var(--background)' }}
    >
      <p className={`mb-3 text-sm font-medium ${now ? 'text-foreground' : 'text-muted'}`}>{label}</p>
      <ul className="space-y-2">
        {lines.map((line) => (
          <li key={line} className={`text-[15px] leading-[23px] ${now ? 'text-foreground' : 'text-muted'}`}>
            {line}
          </li>
        ))}
      </ul>
    </div>
  )
}

function WaveToggle({
  buttonRef,
  revealed,
  beforeLabel,
  afterLabel,
  onToggle,
}: {
  buttonRef: RefObject<HTMLButtonElement>
  revealed: boolean
  beforeLabel: string
  afterLabel: string
  onToggle: () => void
}) {
  return (
    <div className="pointer-events-none flex justify-center p-4">
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        className="pointer-events-auto rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-accent hover:text-accent"
        aria-pressed={revealed}
        aria-label={revealed ? `Show ${beforeLabel}` : `Show ${afterLabel}`}
      >
        {revealed ? beforeLabel : afterLabel}
      </button>
    </div>
  )
}

/** Before/now copy shown in one slot; a wave carries the old wording into the new on tap or first scroll-in. */
export function ComparisonWave({
  beforeLabel,
  afterLabel,
  sides,
}: {
  beforeLabel: string
  afterLabel: string
  sides: [Side, Side]
}) {
  const [revealed, setRevealed] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const scrolledRef = useRef(false)

  const [before, after] = sides

  useEffect(() => {
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const toggle = useCallback(() => {
    setRevealed((v) => !v)
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || scrolledRef.current) return
        scrolledRef.current = true
        window.setTimeout(() => setRevealed(true), 400)
      },
      { threshold: 0.55 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduceMotion])

  const toggleProps = {
    buttonRef,
    revealed,
    beforeLabel,
    afterLabel,
    onToggle: toggle,
  }

  if (reduceMotion) {
    return (
      <div ref={containerRef} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ComparisonCard {...before} />
        <ComparisonCard {...after} />
      </div>
    )
  }

  const staticView = (
    <>
      <ComparisonCard {...(revealed ? after : before)} />
      <WaveToggle {...toggleProps} />
    </>
  )

  return (
    <div ref={containerRef} className="relative">
      <DistortionWaveMount fallback={staticView}>
        <DistortionWave
          revealed={revealed}
          type="vertical"
          source={buttonRef}
          palette="mono"
          cornerRadius={16}
          reducedMotion="system"
          onFinish={setRevealed}
          style={{
            width: '100%',
            borderRadius: 16,
            overflow: 'hidden',
            background: 'var(--background)',
          }}
          overlay={
            <div className="pointer-events-none flex justify-center p-4">
              <WaveToggle {...toggleProps} />
            </div>
          }
          revealedContent={<ComparisonCard {...after} />}
        >
          <ComparisonCard {...before} />
        </DistortionWave>
      </DistortionWaveMount>
    </div>
  )
}