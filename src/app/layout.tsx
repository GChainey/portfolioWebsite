import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Caveat } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from '@/context/ThemeContext'
import { FeatureFlagProvider } from '@/context/FeatureFlagContext'
import { FeatureFlagDrawer } from '@/components/FeatureFlagDrawer'
import { AgentationProvider } from '@/components/AgentationProvider'
import { ScrollToTop } from '@/components/ScrollToTop'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-signature',
})

// The browser's bar matches the page: the site is day mode only
export const viewport: Viewport = { themeColor: '#ffffff' }

export const metadata: Metadata = {
  title: 'Gareth Chainey | Product Designer × AI',
  description: 'Gareth Chainey, an Aussie product designer in New York. I design by building: working prototypes, made with AI, that help small teams win big deals.',
}

// Applies URL-driven classes (html.v2, html.colour-lights) and homepage spacing CSS vars
// (?sec=, ?intro=, ?cards=, ?w=) synchronously before first paint so static pages don't
// reflow after hydration.
const PREPAINT_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search),r=document.documentElement,v=q.get('v'),v2=v==='2';if(v!=='1'&&v!=='2'&&${JSON.stringify(process.env.NODE_ENV === 'development')}){var s=localStorage.getItem('featureFlags');if(s){var f=JSON.parse(s);if(f.v2)v2=true;if(f.colourLights)r.classList.add('colour-lights');}}if(v2)r.classList.add('v2');var sp=[['sec','--sec',80,400],['intro','--intro',24,160],['cards','--cards',16,320],['w','--card-w',540,900]];for(var i=0;i<sp.length;i++){var k=sp[i];if(q.has(k[0])){var n=Number(q.get(k[0]));if(n>=k[2]&&n<=k[3])r.style.setProperty(k[1],n+'px');}}}catch(e){}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Day mode and amber only: one opinionated look, no theme menu
  return (
    <html lang="en" className={`accent-amber ${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body className={`${mono.variable} ${caveat.variable} antialiased`}>
        <ThemeProvider>
          <FeatureFlagProvider>
            <ScrollToTop />
            {children}
            <FeatureFlagDrawer />
          </FeatureFlagProvider>
        </ThemeProvider>
        <AgentationProvider />
        <Analytics />
      </body>
    </html>
  )
}
