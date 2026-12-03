import type { Metadata } from 'next'
import { isLanguage } from '@/i18n/routing'
import { pageMetadata } from '@/seo/metadata'

export { default } from '../../anti-aging/page'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return (isLanguage(lang) && pageMetadata('/anti-aging', lang)) || {}
}
