'use client'

import { usePathname } from 'next/navigation'
import { stripLang } from '@/i18n/routing'

export const PageParallaxBackground = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()
  const basePath = stripLang(pathname)
  const isHomePage = basePath === '/' || basePath === ''
  const isServicesPage = basePath === '/services' || basePath === '/services/'

  // Выбираем картинку фона в зависимости от страницы
  const backgroundImage = isServicesPage ? 'url(/beauty-services-hintergrund.webp)' : 'url(/beauty-studio-hintergrund.webp)'

  return (
    <div className="relative min-h-screen">
      {/* Стабильный фон для всех страниц кроме главной */}
      {!isHomePage && (
        <div key={pathname} className="fixed inset-0 z-0">
          <div
            className="absolute inset-0 bg-no-repeat"
            style={{
              backgroundImage,
              backgroundAttachment: 'fixed',
              backgroundSize: isServicesPage ? '120%' : 'cover',
              backgroundPosition: isServicesPage ? 'center top 100px' : 'center top -10%',
              opacity: isServicesPage ? '0.25' : '1',
            }}
          />
          {/* Градиентный оверлей для лучшей читаемости */}
          {!isServicesPage && (
            <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/30 via-brand-cream/10 to-brand-cream/30" />
          )}
        </div>
      )}

      {/* На главной странице фон НЕ используется - везде видео Marble.mp4 */}

      {/* Контент страницы - скользит поверх стабильного фона */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
