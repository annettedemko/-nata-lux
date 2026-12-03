/**
 * Language URLs: German at the root (/prices/), Russian under /ru (/ru/prices/),
 * Ukrainian under /ua (/ua/prices/). The URL is the single source of truth
 * for the page language, so search engines index every language separately.
 */

export type Language = 'de' | 'ru' | 'ua'

export const LANGUAGES: Language[] = ['de', 'ru', 'ua']
/** Languages that live under a URL prefix */
export const PREFIXED_LANGUAGES = ['ru', 'ua'] as const

export const BASE_URL = 'https://munich-beauty.de'

/** ISO 639-1 code for <html lang> / hreflang (Ukrainian = "uk") */
export const htmlLang = (lang: Language) => (lang === 'ua' ? 'uk' : lang)

export const ogLocale = (lang: Language) =>
  lang === 'de' ? 'de_DE' : lang === 'ru' ? 'ru_RU' : 'uk_UA'

export function isLanguage(value: unknown): value is Language {
  return value === 'de' || value === 'ru' || value === 'ua'
}

/** Language of a pathname: "/ru/prices/" -> "ru", "/prices/" -> "de" */
export function getLangFromPath(pathname: string | null | undefined): Language {
  const first = (pathname || '/').split('/')[1]
  return first === 'ru' || first === 'ua' ? first : 'de'
}

/** Pathname without language prefix: "/ru/prices/" -> "/prices/", "/ru" -> "/" */
export function stripLang(pathname: string | null | undefined): string {
  const path = pathname || '/'
  const stripped = path.replace(/^\/(ru|ua)(?=\/|$)/, '')
  return stripped === '' ? '/' : stripped
}

/**
 * Internal path for a language. Leaves external links, anchors, mailto/tel
 * and static files untouched. Keeps query string and hash.
 */
export function localizePath(path: string, lang: Language): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const match = path.match(/^([^?#]*)(.*)$/)
  const pathname = match?.[1] ?? path
  const suffix = match?.[2] ?? ''
  // Static assets (images, PDFs, ...) are not localized
  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) return path
  const base = stripLang(pathname)
  if (lang === 'de') return base + suffix
  return (base === '/' ? `/${lang}/` : `/${lang}${base}`) + suffix
}

/** Absolute URL of a route (registry key like "/prices") in a language, with trailing slash */
export function absoluteUrl(route: string, lang: Language): string {
  const path = route === '/' ? '' : route
  const prefix = lang === 'de' ? '' : `/${lang}`
  return `${BASE_URL}${prefix}${path}/`
}

/** hreflang map for a route (registry key), used in metadata and the sitemap */
export function languageAlternates(route: string): Record<string, string> {
  return {
    de: absoluteUrl(route, 'de'),
    ru: absoluteUrl(route, 'ru'),
    uk: absoluteUrl(route, 'ua'),
    'x-default': absoluteUrl(route, 'de'),
  }
}
