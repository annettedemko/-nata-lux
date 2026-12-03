'use client'

import { usePathname } from 'next/navigation'
import { BreadcrumbSchema } from './BreadcrumbSchema'
import { PAGE_SEO } from '@/seo/metadata'
import { absoluteUrl, getLangFromPath, stripLang } from '@/i18n/routing'

const HOME_NAMES = { de: 'Startseite', ru: 'Главная', ua: 'Головна' } as const

const SEGMENT_NAMES: Record<string, string> = {
  about: 'Über uns',
  contact: 'Kontakt',
  prices: 'Preise',
  services: 'Behandlungen',
  shop: 'Shop',
  laser: 'Laser',
  training: 'Schulungen',
  'permanent-makeup': 'Permanent Make-up',
  'anti-aging': 'Anti-Aging',
  'lashes-brows': 'Lash & Brow',
  massagen: 'Massagen',
  impressum: 'Impressum',
  datenschutz: 'Datenschutz',
  agb: 'AGB',
  widerruf: 'Widerruf',
  // Service subpages
  wimpernverlaengerung: 'Wimpernverlängerung',
  'wimpern-augenbrauen-laminierung': 'Laminierung',
  'powder-brows': 'Powder Brows',
  'aquarell-lips': 'Aquarell Lips',
  wimpernkranz: 'Wimpernkranz',
  'pmu-remover': 'PMU Remover',
  gesichtsreinigung: 'Gesichtsreinigung',
  microneedling: 'Microneedling',
  phonophorese: 'Phonophorese',
  'darsonval-haare': 'Darsonval Haare',
  'apparative-anti-aging': 'Apparatives Anti-Aging',
  'rf-lifting': 'RF-Lifting',
  lichttherapie: 'Lichttherapie',
  biostrom: 'Biostrom',
  ultraschall: 'Ultraschall',
  koerperbehandlungen: 'Körperbehandlungen',
  'rf-vakuum': 'RF-Vakuum',
  kavitation: 'Kavitation',
  // Shop subpages
  renew: 'RENEW',
  whitening: 'Whitening',
  'golden-age': 'Golden Age',
  'anti-age': 'Anti Age',
  retinol: 'Retinol',
  'biorepair-pro': 'Biorepair Pro',
  'dermo-control': 'Dermo Control',
  propioguard: 'Propioguard',
  peelings: 'Peelings',
  masks: 'Masken',
  'basic-care': 'Basic Care',
  'sun-protection': 'Sonnenschutz',
  'sensitive-skin': 'Sensitive Skin',
  hydration: 'Hydration',
  aqualia: 'Aqualia',
  'vitamin-c': 'Vitamin C',
  professional: 'Professional',
  'problem-skin': 'Problem Skin',
  'renew-bio-repair-pro': 'RENEW Bio Repair Pro',
}

export function BreadcrumbInjector() {
  const pathname = usePathname()
  const lang = getLangFromPath(pathname)
  const basePath = stripLang(pathname).replace(/\/$/, '') || '/'

  if (basePath === '/') return null

  const segments = basePath.split('/').filter(Boolean)
  const items: { name: string; url: string }[] = [{ name: HOME_NAMES[lang], url: absoluteUrl('/', lang) }]

  let currentPath = ''
  for (const segment of segments) {
    currentPath += `/${segment}`
    // RU/UA: short page name from the localized title ("Цены – Nata Lux Мюнхен" -> "Цены")
    const localized = lang !== 'de' ? PAGE_SEO[currentPath]?.titles[lang]?.split(' – ')[0] : undefined
    const name = localized || SEGMENT_NAMES[segment] || segment
    items.push({ name, url: absoluteUrl(currentPath, lang) })
  }

  return <BreadcrumbSchema items={items} />
}
