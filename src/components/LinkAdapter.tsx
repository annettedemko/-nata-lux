'use client'

import NextLink from 'next/link'
import { ComponentProps, ReactNode } from 'react'

// Адаптер для React Router Link, который работает с Next.js Link.
// Accepts `to` (React Router style) or `href` (Next.js style).
type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & { to?: string; href?: string; children: ReactNode }

export function Link({ to, href, children, ...props }: LinkProps) {
  return (
    <NextLink href={to ?? href ?? '/'} {...props}>
      {children}
    </NextLink>
  )
}
