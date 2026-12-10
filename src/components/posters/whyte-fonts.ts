import { Cormorant_Garamond, EB_Garamond, Noto_Sans_Ogham } from 'next/font/google'

// Loaded in a server-safe module (not a client component) so next/font can fetch at build time.
export const whyteGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const whyteCormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const whyteOgham = Noto_Sans_Ogham({
  subsets: ['ogham'],
  weight: '400',
  display: 'swap',
})