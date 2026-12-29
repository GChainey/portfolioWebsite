'use client'

import { useEffect, useRef, useState } from 'react'
import { REPLAY_CSS } from './replayStyles'
import { Subtitle, lineAt, type Note } from './Subtitle'
import { MediaFrame, Backdrop } from '@/components/ClipFrame'

// A recording of a prototype that plays as the real UI, not as video. The recording is rrweb
// data (the page's DOM, CSS and every change, made by .context/replay-tools), and the replayer
// rebuilds it in a sandboxed iframe: text is drawn by the browser, so it is sharp at any size
// and its colours are exact. No app code ships, only the rendered page.
//
// It loads when it comes near the screen, loops, and pauses off screen. People who prefer less
// motion see its last frame. With a title, each loop says what it shows first, the way Cursor's
// feature reels do: the title alone on white, which lifts away to the clip.

type Region = { x: number; y: number; width: number; height: number }

interface RecordingReplayProps {
  src: string // /replays/... JSON from the recorder
  // Spotlight: show only this part of the screen, as a card on the backdrop, with no window
  region?: Region
  aspectRatio?: string
  // Known native recording dimensions, to reserve exact aspect ratio before the JSON finishes fetching
  width?: number
  height?: number
  // Narration, as a subtitle over the bottom of the clip: each line starts `at` seconds into the
  // recording
  notes?: Note[]
  bar?: boolean // the window's bar of dots. Off for a hero, which reads better without it
  title?: string // shown on its own before each loop
  bare?: boolean // just the clip, no mat or window round it: the caller frames it
}

const CARD = 1600 // ms the title holds before the clip
const CARD_OUT = 450 // ms for it to lift away

// Known dimensions for recordings whose native canvas differs from the 1280×800 default,
// so aspect ratio and scale are exact on frame 0 before the replay JSON loads.
const REPLAY_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/replays/bestpractice/before.json': { width: 720, height: 800 },
  '/replays/bestpractice/final.json': { width: 960, height: 704 },
  '/replays/bestpractice/injury-claim.json': { width: 960, height: 704 },
  '/replays/bestpractice/provider-dates.json': { width: 960, height: 704 },
  '/replays/bestpractice/repeat.json': { width: 960, height: 704 },
  '/replays/bestpractice/unavailable.json': { width: 960, height: 704 },
  '/replays/compare/configurator.json': { width: 1600, height: 1000 },
  '/replays/compare/rfi.json': { width: 1440, height: 900 },
  '/replays/configurator/brand.json': { width: 1600, height: 1000 },
  '/replays/configurator/edit.json': { width: 1600, height: 1000 },
  '/replays/configurator/four-steps.json': { width: 1600, height: 1000 },
  '/replays/configurator/jev-match.json': { width: 1600, height: 1000 },
  '/replays/configurator/models.json': { width: 1600, height: 1000 },
  '/replays/configurator/overview.json': { width: 1600, height: 1000 },
  '/replays/configurator/process-card.json': { width: 1600, height: 1000 },
  '/replays/configurator/qr.json': { width: 1600, height: 1000 },
  '/replays/configurator/real-data.json': { width: 1600, height: 1000 },
  '/replays/configurator/show-prompt.json': { width: 1600, height: 1000 },
  '/replays/eai-settings/before-levels.json': { width: 1440, height: 900 },
  '/replays/eai-settings/before-parts.json': { width: 1440, height: 900 },
  '/replays/eai-settings/dialog.json': { width: 1440, height: 900 },
  '/replays/eai-settings/features.json': { width: 1440, height: 900 },
  '/replays/eai-settings/nested.json': { width: 1440, height: 900 },
  '/replays/products/dispatch-app.json': { width: 1440, height: 900 },
  '/replays/products/thesis-app.json': { width: 1440, height: 900 },
  '/replays/rfp/chat-sources.json': { width: 1440, height: 900 },
  '/replays/rfp/overview-v5.json': { width: 1440, height: 900 },
  '/replays/rfp/rfi-source.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-ask.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-rewrite-fast.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-rewrite.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-rfi.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-scenario.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-suggest.json': { width: 1440, height: 900 },
  '/replays/rfp/spot-warsaw.json': { width: 1440, height: 900 },
  '/replays/rfp/ssd-case.json': { width: 1440, height: 900 },
  '/replays/rfp/tenancy-switch.json': { width: 1440, height: 900 },
  '/replays/seek/all-tab.json': { width: 390, height: 844 },
  '/replays/seek/cards-after.json': { width: 390, height: 844 },
  '/replays/seek/cards-before.json': { width: 390, height: 844 },
  '/replays/seek/cards.json': { width: 390, height: 844 },
  '/replays/seek/connect-after.json': { width: 390, height: 844 },
  '/replays/seek/connect-before.json': { width: 390, height: 844 },
  '/replays/seek/hero.json': { width: 390, height: 844 },
  '/replays/seek/release.json': { width: 390, height: 844 },
  '/replays/website/first-prototype.json': { width: 1440, height: 900 },
  '/replays/website/round-1.json': { width: 1440, height: 900 },
  '/replays/website/site.json': { width: 1440, height: 900 },
}

function initialDimensions(src: string, width?: number, height?: number) {
  if (width && height) return { width, height }
  const cleanSrc = src.split('?')[0]
  return REPLAY_DIMENSIONS[cleanSrc] ?? { width: 1280, height: 800 }
}

type Recording = { meta: { width: number; height: number; duration: number; mouse?: boolean }; events: unknown[] }

export function RecordingReplay({ src, region, aspectRatio, width, height, notes, bar = true, title, bare = false }: RecordingReplayProps) {
  const box = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState(() => initialDimensions(src, width, height))
  const [mouse, setMouse] = useState(false)
  const [scale, setScale] = useState(0)
  const player = useRef<{ play: (t?: number) => void; pause: (t?: number) => void; destroy: () => void; getCurrentTime: () => number } | null>(null)
  const [line, setLine] = useState(0)
  const visible = useRef(false)
  const [card, setCard] = useState(!!title)
  const carding = useRef(!!title)
  const cardTimer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    setSize(initialDimensions(src, width, height))
  }, [src, width, height])

  const view = region ?? { x: 0, y: 0, width: size.width, height: size.height }

  // Fit the recording (or its region) to the box
  useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => setScale(el.clientWidth / view.width)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [view.width])

  // Load and play when near the screen; pause when it leaves
  useEffect(() => {
    const el = box.current
    if (!el) return
    let cancelled = false
    // The title, then the clip from the start. Without a title, straight to the clip
    const fromTop = (r: NonNullable<typeof player.current>) => {
      clearTimeout(cardTimer.current)
      if (!title) { r.play(0); return }
      carding.current = true
      setCard(true)
      r.pause(0)
      cardTimer.current = setTimeout(() => {
        carding.current = false
        setCard(false)
        if (visible.current && player.current === r) r.play(0)
      }, CARD)
    }
    const start = async () => {
      if (player.current) { if (carding.current) fromTop(player.current); else player.current.play(); return }
      const [{ Replayer }, rec] = await Promise.all([
        import('@rrweb/replay'),
        // In development, always the file on disk: re-recorded clips keep their names
        fetch(src, { cache: process.env.NODE_ENV === 'development' ? 'no-store' : 'default' }).then((r) => r.json() as Promise<Recording>),
      ])
      if (cancelled || !root.current) return
      setSize({ width: rec.meta.width, height: rec.meta.height })
      setMouse(!!rec.meta.mouse)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const r = new Replayer(rec.events as any, {
        root: root.current,
        mouseTail: false,
        showWarning: false,
        triggerFocus: false,
        UNSAFE_replayCanvas: false,
      })
      // Loop, after a beat on the last frame so its line can be read
      r.on('finish', () => { setTimeout(() => { if (visible.current && player.current === r) fromTop(r) }, notes ? 2200 : 0) })
      player.current = r
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { carding.current = false; setCard(false); r.pause(rec.meta.duration) }
      else if (visible.current) fromTop(r)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
      if (entry.isIntersecting) start()
      else player.current?.pause()
    }, { rootMargin: '200px 0px' })
    io.observe(el)
    return () => { cancelled = true; clearTimeout(cardTimer.current); io.disconnect(); player.current?.destroy(); player.current = null }
  }, [src, title, notes])

  // Follow the replay's clock for the subtitle
  useEffect(() => {
    if (!notes) return
    const id = setInterval(() => { if (player.current) setLine(lineAt(notes, player.current.getCurrentTime() / 1000)) }, 200)
    return () => clearInterval(id)
  }, [notes])

  const stage = (
    <div ref={box} className="relative w-full overflow-hidden bg-white [container-type:inline-size]" style={{ aspectRatio: aspectRatio ?? `${view.width} / ${view.height}` }}>
      <style dangerouslySetInnerHTML={{ __html: REPLAY_CSS }} />
      <div
        ref={root}
        className={`rr-stage ${mouse ? 'rr-mouse' : ''} absolute left-0 top-0 origin-top-left`}
        style={{ width: size.width, height: size.height, transform: `scale(${scale}) translate(${-view.x}px, ${-view.y}px)`, opacity: scale ? 1 : 0 }}
      />
      {/* The title on white, first. It lifts away, a little blurred, to the clip under it */}
      {title && (
        <div
          aria-hidden={!card}
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white px-[10%] text-center"
          style={{
            opacity: card ? 1 : 0, transform: `translateY(${card ? 0 : -10}px)`, filter: `blur(${card ? 0 : 5}px)`,
            transition: `opacity ${CARD_OUT}ms ease-out, transform ${CARD_OUT}ms cubic-bezier(.23,1,.32,1), filter ${CARD_OUT}ms ease-out`,
          }}
        >
          <p className="text-balance text-[clamp(18px,4cqw,44px)] font-medium leading-[1.15] tracking-[-0.03em] text-zinc-950">{title}</p>
        </div>
      )}
    </div>
  )

  // The subtitle sits under the window, on the backdrop, so it never covers the app
  const subtitle = notes && (
    <div className="mt-3 flex justify-center sm:mt-6">
      <Subtitle notes={notes} line={line} className="px-3 py-1 text-xs sm:px-5 sm:py-2 sm:text-sm" />
    </div>
  )

  if (bare) return stage

  return (
    <figure className="my-8 not-prose">
      {region ? (
        <Backdrop className="flex flex-col items-center justify-center p-6 sm:p-12">
          <div className="w-full overflow-hidden rounded-xl shadow-2xl ring-1 ring-black/10">{stage}</div>
          {subtitle}
        </Backdrop>
      ) : (
        <MediaFrame bar={bar} after={subtitle}>{stage}</MediaFrame>
      )}
    </figure>
  )
}
