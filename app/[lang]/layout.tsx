import type { ReactNode } from 'react'

// Russian (/ru/...) and Ukrainian (/ua/...) versions of every page.
// Each page re-uses the German page component; the language comes from the URL
// (see LanguageContext), metadata from src/seo/metadata.ts.
export const dynamicParams = false

export function generateStaticParams() {
  return [{ lang: 'ru' }, { lang: 'ua' }]
}

export default function LanguageLayout({ children }: { children: ReactNode }) {
  return children
}
