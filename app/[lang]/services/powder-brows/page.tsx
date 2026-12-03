import type { Metadata } from 'next'
import { isLanguage } from '@/i18n/routing'
import { pageMetadata } from '@/seo/metadata'

export { default } from '../../../services/powder-brows/page'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return (isLanguage(lang) && pageMetadata('/services/powder-brows', lang)) || {}
}
