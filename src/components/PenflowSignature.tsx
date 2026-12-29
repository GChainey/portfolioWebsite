'use client'

import { useRef, useState, useEffect } from 'react'
import { useInView } from 'motion/react'
import dynamic from 'next/dynamic'
import { useFeatureFlags } from '@/context/FeatureFlagContext'
import { useTheme } from '@/context/ThemeContext'

const Penflow = dynamic(
  () => import('penflow/react').then((mod) => mod.Penflow),
  { ssr: false }
)

interface PenflowSignatureProps {
  className?: string
  delay?: number
}

export function PenflowSignature({ className = '' }: PenflowSignatureProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [color, setColor] = useState('#fafafa')
  const { flags } = useFeatureFlags()
  const { resolvedMode } = useTheme()

  useEffect(() => {
    const fg = getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim()
    if (fg) setColor(fg)
  }, [resolvedMode])

  // Matches Penflow's canvas height formula: max(size * lineHeight + size * 0.28 * 1.35, size * 1.7)
  const reservedHeight = Math.ceil(flags.signatureSize * (1.8 + 0.28 * 1.35))

  return (
    <div ref={ref} className={className} style={{ minHeight: reservedHeight }}>
      {isInView && (
        <Penflow
          text="Gareth Chainey"
          fontUrl="/fonts/BrittanySignatureScript.ttf"
          color={color}
          size={flags.signatureSize}
          speed={1.2}
          lineHeight={1.8}
          quality="snappy"
          seed="gareth"
        />
      )}
    </div>
  )
}
