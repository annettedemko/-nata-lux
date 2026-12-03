'use client'

import NextLink from 'next/link'
import { ComponentProps, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { localizePath } from '@/i18n/routing'

// Адаптер для React Router Link, который работает с Next.js Link.
// Accepts `to` (React Router style) or `href` (Next.js style).
// Internal links automatically stay in the current language: on /ru pages
// "/prices" becomes "/ru/prices". Pass `lang` to link to another language.
type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & {
  to?: string
  href?: string
  lang?: 'de' | 'ru' | 'ua'
  children: ReactNode
}

export function Link({ to, href, lang, children, ...props }: LinkProps) {
  const { language } = useLanguage()
  const target = localizePath(to ?? href ?? '/', lang ?? language)
  return (
    <NextLink href={target} {...props}>
      {children}
    </NextLink>
  )
}
