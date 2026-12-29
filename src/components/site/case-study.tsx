'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { RfpLetter } from '@/components/stageshow/RfpLetter'
import { BpSegmented } from '@/components/stageshow/BpSegmented'
import { BpDetailsRow } from '@/components/stageshow/BpDetailsRow'
import { BpNextAvailable } from '@/components/stageshow/BpNextAvailable'
import { BpRepeat } from '@/components/stageshow/BpRepeat'
import { BpProviderDates } from '@/components/stageshow/BpProviderDates'
import { BpOldDialog } from '@/components/stageshow/BpOldDialog'
import { BpFinal } from '@/components/stageshow/BpFinal'
import { EaiNavigation } from '@/components/stageshow/EaiNavigation'
import { EaiResult } from '@/components/stageshow/EaiResult'
import { EaiSettingsDialog } from '@/components/stageshow/EaiSettingsDialog'
import { EaiOnward } from '@/components/stageshow/EaiOnward'
import { SeekAllTab } from '@/components/stageshow/SeekAllTab'
import { SeekCards } from '@/components/stageshow/SeekCards'
import { SeekConnect } from '@/components/stageshow/SeekConnect'
import { RecordingReplay } from '@/components/replay/RecordingReplay'
import { Funnel, type FunnelData } from '@/components/site/funnel'
import { Contents } from '@/components/site/contents'
import { RichText } from '@/components/site/reference'
import { Phone } from '@/components/stageshow/kit/phone'
import { Compare } from '@/components/site/compare'
import { COL, GREY, Headline, INK, LINE, Mat, Rows, SHELL, Shell, WIDE } from '@/components/site/style'

// The short case study, in the draft's design: enough to get someone interested, built round three
// things: the impact, the craft, and what AI let me do that I couldn't before (where it applies;
// the pre-AI work leads on growth or craft). The text keeps to the 540px column; the work runs
// wider (up to 720) so it leads. Content in content/short-studies.ts, styles from ./style.

// The Stageshow scenes a moment can show, by name
const SCENES = {
  'rfp-letter': () => <RfpLetter bare />,
  'seek-all-tab': () => <SeekAllTab bare />,
  'seek-cards': () => <SeekCards bare />,
  'seek-connect': () => <SeekConnect bare />,
  'bp-segmented': () => <BpSegmented />,
  'bp-details-row': () => <BpDetailsRow />,
  'bp-next-available': () => <BpNextAvailable />,
  'bp-repeat': () => <BpRepeat />,
  'bp-provider-dates': () => <BpProviderDates />,
  'bp-old-dialog': () => <BpOldDialog />,
  'bp-final': () => <BpFinal />,
  'eai-result': () => <EaiResult />,
  'eai-navigation-problem': () => <EaiNavigation mode="problem" />,
  'eai-navigation-answer': () => <EaiNavigation mode="answer" />,
  'eai-settings-problem': () => <EaiSettingsDialog mode="problem" />,
  'eai-settings-answer': () => <EaiSettingsDialog mode="answer" />,
  'eai-onward-problem': () => <EaiOnward mode="problem" />,
  'eai-onward-answer': () => <EaiOnward mode="answer" />,
}

type Still = { src: string; title?: string; note?: string; width?: number; height?: number }
// A slide: an image, or a live page (src or live), with an optional label; href opens the real thing
type Slide = { src?: string; live?: string; title?: string; note?: string; href?: string }
type Region = { x: number; y: number; width: number; height: number }
export type Media =
  | { replay: string; region?: Region; phone?: boolean; ground?: boolean; width?: number; height?: number } // an HTML replay, sharp at any size. phone: a phone-sized recording, shown in an iPhone on the grey (region crops off its own status bar). ground: the recording paints its own grey page, so it fills the shell with no white panel round it
  | { video: string; ratio: number; fill?: boolean; window?: boolean; poster?: string } // the pre-AI work, which only exists as video. Below 1, a phone; fill: the clip itself edge to edge, no device (a posted clip); window: a whole app, framed as a window on the grey (AppWindow). poster: shown until it plays, and instead of it for reduced motion; with a poster it plays only while on screen
  | { stills: (string | Still)[] } // a few stills side by side, two to a row; with a title (and note), labelled under each
  | { carousel: Slide[]; ratio: number; size?: 'large' | 'small'; bare?: boolean } // a row to swipe through: large shows one and a peek of the next, small two at a time. bare: each slide is its own picture (posts in mixed formats), standing on the grey with no card
  | { scene: keyof typeof SCENES } // a Stageshow scene
  | { image: string; ratio: number } // a cut-out still (phones on a transparent ground), standing on the grey
  | { funnel: FunnelData } // the interactive funnel: first release, or after the fixes
  | { before: string; after: string } // two phone recordings side by side: the original, then the fix
  | { live: string; ratio: number; title: string; mat?: boolean; design?: number } // a live HTML page (a shader running for real), framed; mat for a tool on the grey. design: lay the page out at this width and scale it down to fit, so a desktop page keeps its desktop layout (click in and scroll)
  | { board: string; alt: string; width?: number; height?: number } // one board or still (a design file's frame), in the shell

export type Block =
  | { moment: Media; line: string; was?: { media: Media; line: string } } // was: the old design at this point, one click away (Now | Before)
  | { lead: string; rest?: string; body?: string; rows?: [string, string][]; list?: string[]; id?: string }

export type Study = {
  slug: string
  label: string // what the work is called
  meta: string // company, year
  lead: string // the claim, ink
  rest: string // the rest of it, grey
  role?: string // what I did, first in the facts: a hiring manager's first question
  rows?: [string, string][] // the facts under the headline, the impact first: no big number
  blocks: Block[]
}

function Video({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  // With a poster: play only while on screen, and never for reduced motion (the poster stands in)
  useEffect(() => {
    const el = ref.current
    if (!el || !poster) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause() }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [poster])
  if (!poster) return <video src={src} autoPlay muted loop playsInline preload="metadata" className="block h-full w-full object-cover" />
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className="block h-full w-full object-cover" />
}

// The iPhone 18 Pro from the Stageshow kit (Apple's geometry: titanium band, Dynamic Island, its own
// status bar), its outer width ÷ height
const IPHONE_RATIO = (402 + 26) / (874 + 26)

// A phone-sized recording in the iPhone, the recording filling the whole screen: its own status bar
// sits under the Dynamic Island, so a sheet's dimming covers it as iOS does
function IPhone({ src, region, width }: { src: string; region?: Region; width: number }) {
  return (
    <Phone width={width} frame="pro" status={false} className="case-phone" style={{ filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.12))' }}>
      <RecordingReplay src={src} region={region} bare />
    </Phone>
  )
}

// The phones are sized to the shell's height (24px clear above and below, and room for a label
// over a pair), so they're as big as the frame allows on any screen
function useFit(pad: number) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => setWidth(Math.round((el.clientHeight - pad) * IPHONE_RATIO))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [pad])
  return [box, width] as const
}

function PhoneReplay({ src, region }: { src: string; region?: Region }) {
  const [box, width] = useFit(48)
  return (
    <div ref={box} className="flex aspect-[5/4] items-center justify-center rounded-[20px]" style={{ background: SHELL }}>
      {width > 0 && <IPhone src={src} region={region} width={width} />}
    </div>
  )
}

// The original and the fix, side by side: two phones on one grey, each labelled
function PhonePair({ before, after }: { before: string; after: string }) {
  const [box, width] = useFit(84)
  return (
    <div ref={box} className="flex aspect-[5/4] items-center justify-center gap-6 rounded-[20px] min-[600px]:gap-12" style={{ background: SHELL }}>
      {width > 0 && [['Before', before], ['After', after]].map(([label, src]) => (
        <div key={label} className="flex flex-col items-center gap-3">
          <span className="text-[13px] leading-[20px]" style={{ color: GREY }}>{label}</span>
          <IPhone src={src} width={Math.min(width, 280)} />
        </div>
      ))}
    </div>
  )
}

// A whole app as a window on the grey: its own title bar, a small radius, a soft shadow, an even gutter
function AppWindow({ children }: { children: ReactNode }) {
  return (
    // On a phone the scene's compact design is already a small window on grey, so the outer window steps
    // aside (no window inside a window)
    <div className="case-window overflow-hidden rounded-[20px] min-[600px]:p-10" style={{ background: SHELL }}>
      <div className="min-[600px]:overflow-hidden min-[600px]:rounded-[12px] min-[600px]:bg-white min-[600px]:[box-shadow:0_0_0_1px_#EBEBEB,0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-20px_rgba(0,0,0,0.18)]">
        <div className="hidden h-7 items-center gap-1.5 px-3 min-[600px]:flex" style={{ background: '#FAFAFA', borderBottom: `1px solid ${LINE}` }}>
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full" style={{ background: '#DADADA' }} />)}
        </div>
        <div data-ss-fill>{children}</div>
      </div>
    </div>
  )
}

// A live page in an iframe: the real thing, sharp at any size. Loads when near the screen.
export function Live({ src, ratio, title, design }: { src: string; ratio: number; title: string; design?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el || !design) return
    const fit = () => setScale(el.clientWidth / design)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [design])
  if (!design) return <iframe src={src} title={title} loading="lazy" className="block w-full border-0" style={{ aspectRatio: ratio }} />
  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: ratio }}>
      {scale > 0 && (
        <iframe src={src} title={title} loading="lazy" className="absolute left-0 top-0 block border-0"
          style={{ width: design, height: design / ratio, transform: `scale(${scale})`, transformOrigin: '0 0' }} />
      )}
    </div>
  )
}

// A row to swipe through (native scroll snap, so a trackpad or a finger just works), with arrows and
// a count for a mouse. Large: one slide and a peek of the next; small: two at a time
function Carousel({ slides, ratio, size = 'large', bare = false }: { slides: Slide[]; ratio: number; size?: 'large' | 'small'; bare?: boolean }) {
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const step = () => {
    const el = track.current
    const first = el?.firstElementChild as HTMLElement | null
    return first ? first.offsetWidth + 12 : 0
  }
  const go = (dir: number) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    track.current?.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' })
  }
  const onScroll = () => {
    const el = track.current
    if (!el) return
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setAt(end ? slides.length - (size === 'small' ? 2 : 1) : Math.round(el.scrollLeft / Math.max(1, step())))
  }
  const last = slides.length - (size === 'small' ? 2 : 1)
  const width = size === 'small' ? 'calc((100% - 12px) / 2)' : 'calc(100% - 64px)'
  return (
    <div className="rounded-[20px] py-3 min-[600px]:py-6" style={{ background: SHELL }}>
      <div ref={track} onScroll={onScroll} className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-3 [scrollbar-width:none] min-[600px]:px-6 min-[600px]:[scroll-padding-inline:24px] [scroll-padding-inline:12px] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => {
          const art = s.live
            ? <iframe src={s.live} title={s.title ?? ''} loading="lazy" className="block h-full w-full border-0" />
            // eslint-disable-next-line @next/next/no-img-element
            : <img src={s.src} alt={s.title ?? ''} loading="lazy" draggable={false} className={bare ? 'block max-h-full max-w-full' : 'block h-full w-full object-contain'} />
          return (
            <figure key={i} className="flex shrink-0 snap-start flex-col gap-2" style={{ width }}>
              <div className={bare ? 'flex min-h-0 items-center justify-center overflow-hidden' : 'overflow-hidden rounded-[10px] bg-white'} style={{ aspectRatio: ratio, boxShadow: bare ? undefined : `0 0 0 1px ${LINE}` }}>
                {s.href ? <a href={s.href} target="_blank" rel="noreferrer" className="block h-full w-full">{art}</a> : art}
              </div>
              {s.title && (
                <figcaption className="flex items-baseline gap-2 px-1 text-[13px] leading-[20px]">
                  {s.href
                    ? <a href={s.href} target="_blank" rel="noreferrer" className="shrink-0 underline decoration-[#c8c8c8] underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current" style={{ color: INK }}>{s.title} ↗</a>
                    : <span className="shrink-0" style={{ color: INK }}>{s.title}</span>}
                  {s.note && <span className="truncate" style={{ color: GREY }}>{s.note}</span>}
                </figcaption>
              )}
            </figure>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-end gap-2 px-3 min-[600px]:px-6">
        <span className="mr-1 text-[13px] tabular-nums leading-[20px]" style={{ color: GREY }}>{Math.min(at, last) + 1} / {last + 1}</span>
        {[-1, 1].map((dir) => (
          <button key={dir} type="button" onClick={() => go(dir)} disabled={dir < 0 ? at <= 0 : at >= last} aria-label={dir < 0 ? 'Previous' : 'Next'}
            className="flex size-8 items-center justify-center rounded-full bg-white transition-[transform,opacity] duration-150 ease-out active:scale-[0.97] disabled:opacity-40"
            style={{ boxShadow: `0 0 0 1px ${LINE}`, color: INK }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={dir < 0 ? 'M8.5 3 4.5 7l4 4' : 'M5.5 3l4 4-4 4'} /></svg>
          </button>
        ))}
      </div>
    </div>
  )
}

function Art({ media }: { media: Media }) {
  if ('live' in media) {
    if (media.mat) return <Mat><Live src={media.live} ratio={media.ratio} title={media.title} design={media.design} /></Mat>
    return <div className="overflow-hidden rounded-[20px]" style={{ background: SHELL }}><Live src={media.live} ratio={media.ratio} title={media.title} design={media.design} /></div>
  }
  // eslint-disable-next-line @next/next/no-img-element
  if ('board' in media) return <Shell><img src={media.board} alt={media.alt} width={media.width} height={media.height} style={media.width && media.height ? { aspectRatio: `${media.width} / ${media.height}` } : undefined} className="block h-auto w-full" /></Shell>
  if ('carousel' in media) return <Carousel slides={media.carousel} ratio={media.ratio} size={media.size} bare={media.bare} />
  if ('funnel' in media) return <Funnel data={media.funnel} />
  if ('before' in media) return <PhonePair before={media.before} after={media.after} />
  if ('image' in media) return (
    <div className="rounded-[20px] p-3 min-[600px]:p-6" style={{ background: SHELL }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={media.image} alt="" className="block w-full" style={{ aspectRatio: media.ratio }} />
    </div>
  )
  if ('replay' in media && media.phone) return <PhoneReplay src={media.replay} region={media.region} />
  if ('replay' in media && media.ground) return <div className="overflow-hidden rounded-[24px]" style={{ background: SHELL }}><RecordingReplay src={media.replay} region={media.region} width={media.width} height={media.height} bare /></div>
  if ('replay' in media) return <Mat><RecordingReplay src={media.replay} region={media.region} width={media.width} height={media.height} bare /></Mat>
  if ('scene' in media) {
    const Scene = SCENES[media.scene]
    // A whole app (the Enterprise AI scenes) is a window with its own title bar, floating on the grey with an
    // even gutter: nothing is cropped and its corners are its own (Gareth picked "Window" from /draft/eai-frames,
    // 2026-11-23: a full app needs the context; a bleed crop is for small details). Phones keep their framing
    if (media.scene.startsWith('eai-')) return <AppWindow><Scene /></AppWindow>
    return <Shell scene><div data-ss-fill><Scene /></div></Shell>
  }
  if ('video' in media) {
    if (media.window) return <AppWindow><div style={{ aspectRatio: media.ratio }}><Video src={media.video} poster={media.poster} /></div></AppWindow>
    if (media.fill) return <div className="overflow-hidden rounded-[20px]" style={{ aspectRatio: media.ratio, background: SHELL }}><Video src={media.video} /></div>
    // A phone recording stands on the grey, the height of a landscape clip. The recording is the
    // phone, bezel and all, on black: round it to the bezel's corners so the black doesn't show
    if (media.ratio < 1) return (
      <div className="relative aspect-[16/10] rounded-[20px]" style={{ background: SHELL }}>
        <div className="absolute inset-y-6 left-1/2 -translate-x-1/2 overflow-hidden" style={{ aspectRatio: media.ratio, borderRadius: '15% / 7.2%' }}><Video src={media.video} /></div>
      </div>
    )
    return <Mat><div style={{ aspectRatio: media.ratio }}><Video src={media.video} /></div></Mat>
  }
  return (
    // Stills paint their own grey ground, so they sit straight on the shell: no card round each
    <div className="grid grid-cols-2 gap-3 rounded-[20px] p-3" style={{ background: SHELL }}>
      {media.stills.map((s) => {
        const item = typeof s === 'string' ? { src: s } : s
        const ratio = item.width && item.height ? { aspectRatio: `${item.width} / ${item.height}` } : undefined
        if (!item.title) {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.src} src={item.src} alt="" width={item.width} height={item.height} style={ratio} className="block h-auto w-full" />
          )
        }
        return (
          <figure key={item.src} className="flex flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.title} width={item.width} height={item.height} style={ratio} className="block h-auto w-full rounded-[6px]" />
            <figcaption className="px-1 pb-1 text-[13px] leading-[20px]"><span style={{ color: INK }}>{item.title}</span>{item.note && <span style={{ color: GREY }}> {item.note}</span>}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}

// A moment: the work, wider than the text, one grey line under it on the column. With `was`, a
// small Now | Before | Compare switch sits under the work: the new design shows first and the old
// one is a click away, so the page scans as the good work (Gareth, 2026-11-16). Compare lays the
// old over the new with a wipe to drag across (components/site/compare)
type View = 'Now' | 'Before' | 'Compare'
function Moment({ media, line, was }: { media: Media; line: string; was?: { media: Media; line: string } }) {
  const [view, setView] = useState<View>('Now')
  // The frame keeps the new design's height when it shows the old one, so the page doesn't jump
  const frame = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  const pick = (v: View) => { if (v !== 'Now' && frame.current && view === 'Now') setHeight(frame.current.offsetHeight); setView(v) }
  const before = view === 'Before' && was
  const shown = before ? was : { media, line }
  return (
    <figure className="flex flex-col gap-3" style={{ marginInline: `calc((${COL} - ${WIDE}) / 2)` }}>
      <div ref={frame} key={view} className="flex animate-[moment-in_200ms_ease-out] flex-col justify-center rounded-[20px]"
        style={before ? { minHeight: height, background: SHELL } : undefined}>
        {view === 'Compare' && was
          ? (
            <div className="overflow-hidden rounded-[20px]">
              <Compare
                after={<Art media={media} />}
                before={<div className="flex h-full flex-col justify-center rounded-[20px]" style={{ background: SHELL }}><Art media={was.media} /></div>}
              />
            </div>
          )
          : <Art media={shown.media} />}
      </div>
      <figcaption className="flex flex-col items-start gap-2 self-center text-[13px] leading-[20px] sm:flex-row sm:justify-between sm:gap-4" style={{ width: COL, color: GREY }}>
        <span className="text-pretty">{shown.line}</span>
        {was && (
          <span role="tablist" aria-label="Now, before, or compare the two" className="grid shrink-0 grid-cols-3 rounded-full p-0.5" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
            {(['Now', 'Before', 'Compare'] as const).map((t) => {
              const on = t === view
              return (
                <button key={t} role="tab" aria-selected={on} onClick={() => pick(t)}
                  className="rounded-full px-3 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]"
                  style={{ background: on ? INK : 'transparent', color: on ? '#fff' : GREY }}>{t}</button>
              )
            })}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

// A section's id: the one it was given (links point at those), else its headline as a slug
const slug = (t: string) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)

export function CaseStudy({ study }: { study: Study }) {
  const sections = study.blocks.flatMap((b) => 'lead' in b ? [{ id: b.id ?? slug(b.lead), label: b.lead.replace(/\.$/, '') }] : [])
  const blocks: ReactNode[] = study.blocks.map((b, i) => 'moment' in b
    ? <Moment key={i} media={b.moment} line={b.line} was={b.was} />
    : (
      <section key={i} id={b.id ?? slug(b.lead)} className="flex scroll-mt-16 flex-col gap-4">
        <Headline lead={b.lead} rest={b.rest} stacked />
        {b.body && <p className="text-pretty"><RichText text={b.body} /></p>}
        {b.rows && <Rows rows={b.rows} />}
        {b.list && <ul className="flex list-disc flex-col gap-2 pl-5 text-pretty marker:text-[#666666]">{b.list.map((li) => <li key={li}><RichText text={li} /></li>)}</ul>}
      </section>
    ))
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[15px] leading-[22px]" style={{ color: INK }}>
      {/* 96px between sections; text sits 48px above the asset it introduces, so it reads with it */}
      <main className="mx-auto flex max-w-[588px] flex-col gap-24 px-6 pb-24 pt-16 [&>section+figure]:-mt-12">
        <header className="flex items-start justify-between gap-4">
          <Link href="/" className="transition-opacity hover:opacity-70">← Gareth Chainey</Link>
          <span className="text-right" style={{ color: GREY }}>{study.label}, {study.meta}</span>
        </header>

        <section id="study-top" className="flex flex-col gap-8">
          <Headline as="h1" lead={study.lead} rest={study.rest} stacked />
          {(study.role || study.rows) && <Rows rows={[...(study.role ? [['My role', study.role] as [string, string]] : []), ...(study.rows ?? [])]} />}
        </section>

        {blocks}
      </main>
      <Contents sections={sections} after="study-top" />
      {/* The recordings carry their own status bar and safe area: the kit's would double them */}
      <style dangerouslySetInnerHTML={{ __html: '.case-phone .ss-phone__content{padding-top:0!important}.case-phone .ss-phone__home{display:none}@keyframes moment-in{from{opacity:0}to{opacity:1}}@media (min-width:600px){.case-window .eaw-win{border-radius:0!important;box-shadow:none!important}}' }} />
    </div>
  )
}
