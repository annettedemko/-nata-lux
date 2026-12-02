'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackPageView } from '@/lib/analytics'
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LanguageProvider } from "@/contexts/LanguageContext"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { FloatingButtons } from "@/components/FloatingButtons"
import { InstagramSection } from "@/components/InstagramSection"
import { PageParallaxBackground } from "@/components/PageParallaxBackground"
import { GoldenCursor } from "@/components/GoldenCursor"
import { ScrollToTop } from "@/components/ScrollToTop"
import { CookieConsent } from "@/components/CookieConsent"
import { Providers } from './providers'
import { usePageTitle } from '@/hooks/usePageTitle'
import { BreadcrumbInjector } from '@/components/BreadcrumbInjector'
import { HreflangTags } from '@/components/HreflangTags'

function PageTitleUpdater() {
  usePageTitle()
  return null
}

/** Sends a GA page_view on client-side navigation (no-op without consent) */
function AnalyticsPageViews() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)
  useEffect(() => {
    // The first page view is sent by gtag 'config' when analytics loads
    if (lastPath.current !== null && lastPath.current !== pathname) {
      trackPageView(pathname)
    }
    lastPath.current = pathname
  }, [pathname])
  return null
}

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <LanguageProvider>
          <PageTitleUpdater />
          <AnalyticsPageViews />
          <HreflangTags />
          <BreadcrumbInjector />
          <ScrollToTop />
          <PageParallaxBackground>
            <div className="flex flex-col min-h-screen m-0 p-0">
              <Header />
              <main className="flex-grow m-0 p-0 pt-16 md:pt-20">
                {children}
              </main>
              <InstagramSection />
              <Footer />
              <FloatingButtons />
            </div>
          </PageParallaxBackground>
          <GoldenCursor />
          <CookieConsent />
        </LanguageProvider>
      </TooltipProvider>
    </Providers>
  )
}
