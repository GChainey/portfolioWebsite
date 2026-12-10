'use client'

import { useEffect, useState, type ReactNode } from 'react'

/** Renders children only after mount so distortion-waves (injected styles) never SSR/hydrate. */
export function DistortionWaveMount({ fallback, children }: { fallback: ReactNode; children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted ? children : fallback
}