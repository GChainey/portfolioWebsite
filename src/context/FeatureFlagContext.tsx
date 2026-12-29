'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { usePathname } from 'next/navigation'

type SignatureVariant = 'off' | 'clippath' | 'penflow'
// How the homepage shows the products and case studies. tiles is live; the carousels and the
// five showcase variants (components/showcase) are parked here to compare
export const HOME_LAYOUTS = ['carousel', 'tiles', 'autoplay', 'coverflow', 'scrolly', 'billboard', 'wall'] as const
export type HomeLayout = (typeof HOME_LAYOUTS)[number]
// The homepage under the hero: 'vertical' and 'horizontal' are the Paper frames "website vertical
// scroll all" and "website section horizontal scroll" (components/HomeSections); 'website' is the
// first frame (one picture per piece); 'list' is the earlier Visuals list; 'showcase' is the frame
// "website · products hero + 3 details" (components/HomeShowcase): a piece big, three details under it;
// 'strip' is every piece in one sideways strip, after nickpyl.space (components/HomeStrip)
export type HomeDesign = 'website' | 'list' | 'vertical' | 'horizontal' | 'showcase' | 'strip'
export type CarouselFit = 'full' | 'bleed' | 'cards'

interface FeatureFlags {
  sectionTitleBorders: boolean
  particleField: boolean
  feedPage: boolean
  signature: boolean
  signatureVariant: SignatureVariant
  signatureSize: number
  warmth: boolean
  colourLights: boolean
  homeLayout: HomeLayout
  panels: boolean // the boxed look: a ruled column, every section between hairlines
  v2: boolean // the simplified design (globals.css, html.v2): six type steps, two weights, one grey, three corners
  homeDesign: HomeDesign
  carouselFit: CarouselFit // horizontal design: full window, a sliver of bleed, or cards
}

interface FeatureFlagContextType {
  flags: FeatureFlags
  setFlag: <K extends keyof FeatureFlags>(key: K, value: FeatureFlags[K]) => void
  isDrawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const defaultFlags: FeatureFlags = {
  sectionTitleBorders: true,
  particleField: false,
  feedPage: false,
  signature: false,
  signatureVariant: 'off',
  signatureSize: 36,
  warmth: false,
  colourLights: false,
  homeLayout: 'tiles',
  panels: true,
  v2: false,
  homeDesign: 'showcase',
  carouselFit: 'bleed',
}

const FeatureFlagContext = createContext<FeatureFlagContextType | undefined>(undefined)

export function FeatureFlagProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState<FeatureFlags>(defaultFlags)
  const [isDrawerOpen, setDrawerOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [paramsLoaded, setParamsLoaded] = useState(false)
  // ?panels=off or on, and ?v=2 or 1, for this visit only (not saved)
  const [panelsParam, setPanelsParam] = useState<boolean | null>(null)
  const [v2Param, setV2Param] = useState<boolean | null>(null)
  const [designParam, setDesignParam] = useState<HomeDesign | null>(null)
  const [fitParam, setFitParam] = useState<CarouselFit | null>(null)

  // Load flags from localStorage on mount. Only the dev server has the drawer that sets them, so
  // the live site keeps to the defaults (a flag saved on an older version can't change the design)
  useEffect(() => {
    const stored = process.env.NODE_ENV === 'development' ? localStorage.getItem('featureFlags') : null
    if (stored) {
      try {
        setFlags({ ...defaultFlags, ...JSON.parse(stored) })
      } catch {
        // ignore parse errors
      }
    }
    setLoaded(true)
  }, [])

  // The URL's choices, read on every page change, not just the first load: the provider stays
  // mounted across links, so the launchpad's cards (/?design=strip and so on) would otherwise all
  // open whichever design was picked first. A choice not in the URL keeps the one already made
  const pathname = usePathname()
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const panels = params.get('panels')
    if (panels === 'off' || panels === 'on') setPanelsParam(panels === 'on')
    const v = params.get('v')
    if (v === '1' || v === '2') setV2Param(v === '2')
    const design = params.get('design')
    if (design === 'website' || design === 'list' || design === 'vertical' || design === 'horizontal' || design === 'showcase' || design === 'strip') setDesignParam(design)
    const fit = params.get('fit')
    if (fit === 'full' || fit === 'bleed' || fit === 'cards') { setFitParam(fit); if (!design) setDesignParam('horizontal') }
    // The narrow homepage is a version of the showcase, whatever design this browser last picked
    if (params.get('width') === 'narrow' && !design) setDesignParam('showcase')
    setParamsLoaded(true)
  }, [pathname])

  // Save flags to localStorage when they change, once the stored ones are in (saving before that
  // would write the defaults over them)
  useEffect(() => {
    if (loaded) localStorage.setItem('featureFlags', JSON.stringify(flags))
  }, [flags, loaded])

  const picked = { ...flags, ...(panelsParam === null ? {} : { panels: panelsParam }), ...(v2Param === null ? {} : { v2: v2Param }), ...(designParam === null ? {} : { homeDesign: designParam }), ...(fitParam === null ? {} : { carouselFit: fitParam }) }
  // Only the list design has panel lines
  const shown = picked.homeDesign !== 'list' ? { ...picked, panels: false } : picked

  // The simplified design is CSS on html.v2 (globals.css). Wait until URL params and stored
  // flags are read so the pre-paint inline script's class isn't stripped before hydration settles.
  useEffect(() => {
    if (!loaded || !paramsLoaded) return
    document.documentElement.classList.toggle('v2', shown.v2)
  }, [shown.v2, loaded, paramsLoaded])

  // Window buttons in colour, styled in globals.css
  useEffect(() => {
    if (!loaded) return
    document.documentElement.classList.toggle('colour-lights', flags.colourLights)
  }, [flags.colourLights, loaded])

  // Listen for Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setDrawerOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const setFlag = <K extends keyof FeatureFlags>(key: K, value: FeatureFlags[K]) => {
    setFlags((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <FeatureFlagContext.Provider value={{ flags: shown, setFlag, isDrawerOpen, setDrawerOpen }}>
      {children}
    </FeatureFlagContext.Provider>
  )
}

export function useFeatureFlags() {
  const context = useContext(FeatureFlagContext)
  if (!context) {
    throw new Error('useFeatureFlags must be used within a FeatureFlagProvider')
  }
  return context
}
