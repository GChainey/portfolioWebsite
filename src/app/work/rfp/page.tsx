'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { RecordingReplay } from '@/components/replay/RecordingReplay'
import { CompareTab } from '@/components/site/CompareTab'
import { Live } from '@/components/site/case-study'
import { COL, EMAIL, GREY, Headline, INK, LINE, Moment, Rows, SHELL, WIDE } from '@/components/site/style'


// A short case study in the homepage's narrow design (/work/rfp): enough of the work to get someone
// interested and no more. The claim, the result, three moments that show it (a Stageshow scene and
// two replays) and what happened. The text keeps to the 540px column; the artefacts run wider
// (up to 720) so the work leads. Styles and Moment from components/site/style.

export default function RfpCaseStudy() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[15px] leading-[22px]" style={{ color: INK }}>
      {/* 96px between sections; text sits 48px above the asset it introduces, so it reads with it */}
      <main className="mx-auto flex max-w-[588px] flex-col gap-24 px-6 pb-24 pt-16 [&>section+figure]:-mt-12">
        <header className="flex items-start justify-between">
          <Link href="/" className="transition-opacity hover:opacity-70">← Gareth Chainey</Link>
          <span style={{ color: GREY }}>Enterprise AI, 2025</span>
        </header>

        <section className="flex flex-col gap-8">
          <Headline as="h1" lead="One designer answered a state government tender with a working product." rest="Up against vendors with whole teams." />
          <Rows rows={[['My role', 'Sole designer. I designed and built it'], ['Deals won since', '$2 million'], ['Designers', '1, where it took 3 to 5']]} />
        </section>

        <SectionReel />

        {/* Gareth (2026-12-02): requirements kept changing, so three working prototypes, one per tender, beat
            one Figma prototype with seeded data. Recorded from DesignConfigurator #83 (scripts/replays/rfp.mjs) */}
        <section className="flex flex-col gap-4">
          <Headline lead="The requirements kept changing." rest="A Figma prototype with seeded data would have been hard to keep up. Building with AI, I kept three working prototypes, one for each tender: a local council, the state and Poland." />
        </section>

        {/* The client sweep (prototypes/client-sweep, the Command variant), built into public/case-studies/rfp/sweep and
            running live: the nav collapsed, the next tender typed, then a skeleton and a glimm band reveal its data
            (Gareth, 2026-12-02: "bring that back") */}
        <Moment mat line="One product, three tenders, each with its own data.">
          <Live src="/case-studies/rfp/sweep/index.html?embed=1&v=3" ratio={16 / 10} design={880} title="DAISY switching between three tenders: Cumberland Council, NSW Planning and Polska" />
        </Moment>

        <section className="flex flex-col gap-4">
          <Headline lead="Why it worked: people could use it, not just look at it." rest="Issues raised across the workflow, on documents and forms, come together in one letter to the applicant." />
        </section>

        {/* DesignConfigurator 2107ded (GChainey/rfi-source-links): every issue links back to its source */}
        <Moment mat line="Tick an issue into the letter, then open it to see where it was raised.">
          <RecordingReplay src="/replays/rfp/rfi-source.json" bare />
        </Moment>

        <section className="flex flex-col gap-4">
          <Headline lead="Answers you can check." rest="Ask the case a question. The answer says which document it came from, and opens it at the page." />
        </section>

        <Moment mat line="An answer with its sources, one click from the cited page.">
          <RecordingReplay src="/replays/rfp/chat-sources.json" bare />
        </Moment>

        <section className="flex flex-col gap-4">
          <Headline lead="Every council writes to its own standard." rest="A live AI model takes what an officer types and rewrites it the way that council writes." />
        </section>

        {/* The standard as DAISY holds it (DesignConfigurator src/data/council-writing-standard.ts): the model gets
            it with every rewrite. Gareth (2026-12-02): show a glimpse of the council's preferred way of writing */}
        <Moment mat line="A glimpse of the council’s standard. The model is given it with every rewrite.">
          <CouncilStandard />
        </Moment>

        <Moment mat line="An officer’s rough notes, rewritten to that standard.">
          <RecordingReplay src="/replays/rfp/spot-rewrite-fast.json" region={{ x: 802, y: 117, width: 555, height: 336 }} bare />
        </Moment>

        <section className="flex flex-col gap-4">
          <Headline lead="What happened next." rest="The prototype outlived the tender." />
          <Rows rows={[['Engineering', 'Still building on it, no hand-off']]} />
        </section>

        <footer className="flex flex-col gap-4 border-t pt-8" style={{ borderColor: LINE }}>
          <Headline lead="The rest is better as a conversation." rest={<>Write to me at <a href={`mailto:${EMAIL}`} className="underline decoration-[#c8c8c8] underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current">{EMAIL}</a>.</>} />
          <Link href="/" className="self-start transition-opacity hover:opacity-70" style={{ color: GREY }}>← Back to the work</Link>
        </footer>
      </main>
      <CompareTab />
    </div>
  )
}

// Cumberland City Council's report standard, as the rewrite is given it: each rule with how it reads on the page
const STANDARD: [string, string][] = [
  ['Flowing paragraphs, not lists', 'Complete sentences, not bullet points'],
  ['Third person, formal', '“The proposal seeks…”  “Council considers…”'],
  ['Plain English, Australian spelling', '“two storey”, “metres”'],
  ['Every fact kept, nothing added', 'No new measurements, clauses or findings'],
  ['Instruments named in full', '“Cumberland Local Environmental Plan 2021”'],
]

function CouncilStandard() {
  return (
    <div className="flex flex-col gap-5 p-5 text-[14px] leading-[21px] min-[600px]:p-8">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/case-studies/rfp/sweep/logos/Cumberland_City_Council_mark.svg" alt="" className="size-7" />
        <div className="flex flex-col">
          <span className="font-medium">Cumberland City Council</span>
          <span className="text-[13px] leading-[18px]" style={{ color: GREY }}>Assessment report standard</span>
        </div>
      </div>
      <dl className="flex flex-col">
        {STANDARD.map(([rule, eg]) => (
          <div key={rule} className="grid gap-1 border-t py-3 min-[600px]:grid-cols-[1fr_1.2fr] min-[600px]:gap-6" style={{ borderColor: LINE }}>
            <dt>{rule}</dt>
            <dd style={{ color: GREY }}>{eg}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

// The hero: each section's snippet from further down, one after another on one mat, with the
// section it comes from named under it. A chapter can be picked; it moves on by itself while in view.
const SWEEP = '/case-studies/rfp/sweep/index.html?embed=1&v=3'
const REWRITE = { x: 802, y: 117, width: 555, height: 336 }
const CHAPTERS: { title: string; secs: number; node: ReactNode }[] = [
  { title: 'The requirements kept changing.', secs: 14, node: <Card><Live src={SWEEP} ratio={16 / 10} design={880} title="DAISY switching between three tenders" /></Card> },
  { title: 'People could use it, not just look at it.', secs: 11, node: <Card><RecordingReplay src="/replays/rfp/rfi-source.json" bare /></Card> },
  { title: 'Answers you can check.', secs: 12.5, node: <Card><RecordingReplay src="/replays/rfp/chat-sources.json" bare /></Card> },
  { title: 'Every council writes to its own standard.', secs: 4, node: <Fit width={560}><Card><CouncilStandard /></Card></Fit> },
  { title: 'Every council writes to its own standard.', secs: 10, node: <Card><RecordingReplay src="/replays/rfp/spot-rewrite-fast.json" region={REWRITE} bare /></Card> },
]
// The chapters as the reader sees them: the standard and its rewrite are one
const NAMES = Array.from(new Set(CHAPTERS.map((c) => c.title)))

function Card({ children }: { children: ReactNode }) {
  return <div className="w-full overflow-hidden rounded-[10px] bg-white" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>{children}</div>
}

// Lays a fixed-width piece out at its own size and scales it down to fit the box
function Fit({ width, children }: { width: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  useEffect(() => {
    const fit = () => {
      if (!box.current || !inner.current) return
      setK(Math.min(1, box.current.clientWidth / width, box.current.clientHeight / inner.current.offsetHeight))
    }
    fit()
    const ro = new ResizeObserver(fit)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={box} className="flex size-full items-center justify-center">
      <div ref={inner} style={{ width, flexShrink: 0, transform: `scale(${k})` }}>{children}</div>
    </div>
  )
}

function SectionReel() {
  const [i, setI] = useState(0)
  const [run, setRun] = useState(0) // bumps to replay a chapter from its start
  const [inView, setInView] = useState(false)
  const fig = useRef<HTMLElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    if (fig.current) io.observe(fig.current)
    return () => io.disconnect()
  }, [])
  // Back in view: the chapter starts again
  useEffect(() => { if (inView) setRun((r) => r + 1) }, [inView])
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => { setI((n) => (n + 1) % CHAPTERS.length); setRun((r) => r + 1) }, CHAPTERS[i].secs * 1000)
    return () => clearTimeout(t)
  }, [i, run, inView])

  const chapter = CHAPTERS[i]
  const at = NAMES.indexOf(chapter.title)
  const pick = (n: number) => { setI(CHAPTERS.findIndex((c) => c.title === NAMES[n])); setRun((r) => r + 1) }
  // The bar under a chapter fills over all of its scenes
  const total = (n: number) => CHAPTERS.filter((c) => c.title === NAMES[n]).reduce((t, c) => t + c.secs, 0)
  const before = CHAPTERS.slice(0, i).filter((c) => c.title === chapter.title).reduce((t, c) => t + c.secs, 0)

  return (
    <figure ref={fig} className="flex flex-col gap-4" style={{ marginInline: `calc((${COL} - ${WIDE}) / 2)` }}>
      <div className="rounded-[24px] p-3 min-[600px]:p-8" style={{ background: SHELL }}>
        <div className="relative flex items-center justify-center" style={{ aspectRatio: '16 / 10' }}>
          <div key={`${i}-${run}`} className="flex size-full items-center justify-center">{chapter.node}</div>
        </div>
      </div>
      <div className="grid gap-3 self-center" style={{ width: COL, gridTemplateColumns: `repeat(${NAMES.length}, 1fr)` }}>
        {NAMES.map((name, n) => (
          <button key={name} type="button" onClick={() => pick(n)} aria-label={name} aria-current={n === at} className="group flex flex-col gap-2 text-left">
            <span className="relative h-[2px] w-full overflow-hidden rounded-full" style={{ background: LINE }}>
              <span
                key={n === at ? `${i}-${run}` : 'idle'}
                className="absolute inset-0 origin-left"
                style={{
                  background: INK,
                  transform: `scaleX(${n < at ? 1 : 0})`,
                  animation: n === at && inView ? `rfp-fill ${total(n)}s linear forwards` : undefined,
                  animationDelay: n === at ? `-${before}s` : undefined,
                }}
              />
            </span>
            <span className="text-[13px] leading-[18px] transition-colors duration-150 group-hover:text-[#181818]" style={{ color: n === at ? INK : GREY }}>{name}</span>
          </button>
        ))}
      </div>
      <style>{`@keyframes rfp-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </figure>
  )
}
