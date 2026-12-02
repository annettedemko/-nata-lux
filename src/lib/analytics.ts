/**
 * Google Analytics 4, loaded ONLY after consent (§ 25 TDDDG, Art. 6 Abs. 1 lit. a DSGVO).
 *
 * Nothing is requested from Google servers before the visitor clicks
 * "Akzeptieren" (or enables analytics in the cookie settings): the gtag.js
 * script tag is injected at that moment, not in the page <head>.
 */

export const GA_ID = 'G-9WW8PXXRQ0'
const SCRIPT_ID = 'ga-gtag-js'

type Gtag = (...args: unknown[]) => void
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: Gtag
  [key: `ga-disable-${string}`]: boolean | undefined
}

const win = () => (typeof window === 'undefined' ? null : (window as unknown as AnalyticsWindow))

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem('cookie-analytics') === 'true'
  } catch {
    return false
  }
}

export function isAnalyticsLoaded(): boolean {
  return !!win()?.document.getElementById(SCRIPT_ID)
}

/** Inject gtag.js and start tracking. Call only after the visitor consented. */
export function loadAnalytics(): void {
  const w = win()
  if (!w) return
  w[`ga-disable-${GA_ID}`] = false

  if (isAnalyticsLoaded()) {
    w.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    return
  }

  w.dataLayer = w.dataLayer || []
  // gtag must push the `arguments` object itself, not an array
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments)
  }
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  w.gtag('js', new Date())
  w.gtag('config', GA_ID, { anonymize_ip: true })

  const script = w.document.createElement('script')
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  w.document.head.appendChild(script)
}

/** Stop tracking and remove GA cookies after consent is withdrawn. */
export function revokeAnalytics(): void {
  const w = win()
  if (!w) return
  w[`ga-disable-${GA_ID}`] = true
  w.gtag?.('consent', 'update', { analytics_storage: 'denied' })

  const host = w.location.hostname
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`]
  for (const cookie of w.document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const d of domains) {
        w.document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
      }
    }
  }
}

/** Report a client-side navigation (Next.js does not reload the page). */
export function trackPageView(path: string): void {
  const w = win()
  if (!w?.gtag || !isAnalyticsLoaded() || w[`ga-disable-${GA_ID}`]) return
  w.gtag('event', 'page_view', {
    page_path: path,
    page_location: w.location.href,
    page_title: w.document.title,
  })
}
