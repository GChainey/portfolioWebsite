'use client'

import { useEffect, useRef, useState } from 'react'
import { useMotionValue, useSpring, useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  duration?: number
  className?: string
  prefix?: string
  suffix?: string
}

export function AnimatedCounter({ value, duration = 2, className, prefix = '', suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState('0')

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  })

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplay(Math.round(latest).toLocaleString())
    })
    return unsubscribe
  }, [springValue])

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  return (
    <span ref={ref} className={`inline-grid tabular-nums ${className ?? ''}`}>
      <span className="col-start-1 row-start-1 invisible select-none" aria-hidden="true">
        {prefix}{value.toLocaleString()}{suffix}
      </span>
      <span className="col-start-1 row-start-1 text-right">
        {prefix}{display}{suffix}
      </span>
    </span>
  )
}
