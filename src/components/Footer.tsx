'use client'

import { useState } from 'react'
import { Link } from '@/components/LinkAdapter'
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { CookieSettings } from './CookieSettings';

export const Footer = () => {
  const { t, language } = useLanguage();
  const [showCookieSettings, setShowCookieSettings] = useState(false);

  const tr = (de: string, ru: string, ua: string) =>
    language === 'de' ? de : language === 'ru' ? ru : ua;

  // Labels include the alternative names clients search for
  const serviceLinks = [
    { to: '/services/wimpernverlaengerung', label: t('lashesbrows.extensions') },
    {
      to: '/services/wimpern-augenbrauen-laminierung',
      label: tr('Lash Lifting / Wimpernwelle & Augenbrauen-Laminierung', 'Ламинирование и лифтинг ресниц и бровей', 'Ламінування та ліфтинг вій і брів'),
    },
    { to: '/services/powder-brows', label: tr('Powder Brows / Augenbrauen-Pigmentierung', 'Пудровые брови / перманент бровей', 'Пудрові брови / перманент брів') },
    { to: '/services/aquarell-lips', label: t('pmu.lips') },
    { to: '/services/wimpernkranz', label: t('pmu.eyeliner') },
    { to: '/services/pmu-remover', label: tr('PMU- & Tattoo-Entfernung mit Remover', 'Удаление перманента и тату ремувером', 'Видалення перманенту та тату ремувером') },
    { to: '/laser', label: t('laser.triwave') },
    { to: '/services/apparative-anti-aging', label: t('antiaging.devices') },
    { to: '/services/apparative-anti-aging/biostrom', label: tr('Biostrom / Microstrom', 'Биотоки / микротоки', 'Біоструми / мікроструми') },
    { to: '/services/koerperbehandlungen', label: t('antiaging.body') },
    { to: '/massagen', label: tr('Massagen & Lymphdrainage', 'Массажи и лимфодренаж', 'Масажі та лімфодренаж') },
    { to: '/services/gesichtsreinigung', label: t('antiaging.facial') },
    { to: '/prices#facial-care', label: tr('Gesichtsmassage', 'Массаж лица', 'Масаж обличчя') },
    { to: '/prices#facial-care', label: tr('Peelings (Enzym, Säure, Pro Glow)', 'Пилинги (энзимный, кислотный, Pro Glow)', 'Пілінги (ензимний, кислотний, Pro Glow)') },
    { to: '/services/phonophorese', label: t('antiaging.phonophoresis') },
    { to: '/services/microneedling', label: t('antiaging.microneedling') },
    {
      to: '/services/darsonval-haare',
      label: tr('Darsonval & Kopfhautpflege bei Haarausfall', 'Дарсонваль и уход при выпадении волос', 'Дарсонваль і догляд при випадінні волосся'),
    },
  ];

  return (
    <footer className="bg-brand-latte/90 backdrop-blur-md border-t border-brand-gold/10 relative z-10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 md:gap-8">
          {/* Brand */}
          <div className="xl:col-span-1">
            <h3 className="text-xl md:text-2xl font-heading font-semibold text-brand-espresso mb-4">
              NATA LUX
            </h3>
            <p className="text-brand-coffee/70 mb-4">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Dienstleistungen */}
          <div className="xl:col-span-2">
            <h4 className="text-lg font-heading font-semibold text-brand-espresso mb-4">
              {t('nav.services')}
            </h4>
            <ul className="space-y-2 text-sm grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-x-4">
              {serviceLinks.map(({ to, label }) => (
                <li key={to + label}>
                  <Link
                    to={to}
                    className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Schulung */}
          <div className="xl:col-span-1">
            <h4 className="text-lg font-heading font-semibold text-brand-espresso mb-4">
              {t('nav.training')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/training"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  {language === 'de' ? 'Schulungsangebot' : language === 'ru' ? 'Программы обучения' : 'Програми навчання'}
                </Link>
              </li>
              <li>
                <Link
                  to="/training#wimpern"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  {language === 'de' ? 'Wimpernverlängerung' : language === 'ru' ? 'Наращивание ресниц' : 'Нарощування вій'}
                </Link>
              </li>
              <li>
                <Link
                  to="/training#pmu"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  {language === 'de' ? 'Permanent Make-up' : language === 'ru' ? 'Перманентный макияж' : 'Перманентний макіяж'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kosmetik */}
          <div className="xl:col-span-1">
            <h4 className="text-lg font-heading font-semibold text-brand-espresso mb-4">
              {t('categories.shop')}
            </h4>
            <p className="text-brand-coffee/70 text-sm mb-3">
              {t('categories.shop.desc')}
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center text-sm font-medium text-brand-gold hover:text-brand-gold/80 transition-colors"
            >
              {language === 'de' ? 'Zum Shop' : language === 'ru' ? 'В магазин' : 'До магазину'}
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Contact */}
          <div className="xl:col-span-1">
            <h4 className="text-lg font-heading font-semibold text-brand-espresso mb-4">
              {t('nav.contact')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Elsässer+Straße+33+81667+München"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  NataLux Studio<br />
                  Elsässer Straße 33<br />
                  81667 München-Haidhausen
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                <a
                  href="tel:+4917677267269"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  +49 176 77267269
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
                <a
                  href="mailto:natalux878@gmail.com"
                  className="text-brand-coffee/70 hover:text-brand-gold transition-colors"
                >
                  natalux878@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="xl:col-span-1">
            <h4 className="text-lg font-heading font-semibold text-brand-espresso mb-4">
              {t('footer.hours')}
            </h4>
            <ul className="space-y-2 text-brand-coffee/70 text-sm">
              <li>{t('footer.hours.weekdays')}</li>
              <li>{t('footer.hours.saturday')}</li>
              <li>{t('footer.hours.sunday')}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-brand-coffee/60 text-sm">
            © {new Date().getFullYear()} NATA LUX. {language === 'de' ? 'Alle Rechte vorbehalten.' : language === 'ru' ? 'Все права защищены.' : 'Всі права захищені.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
            <Link
              to="/impressum"
              className="text-brand-coffee/60 hover:text-brand-gold transition-colors"
            >
              {t('footer.impressum')}
            </Link>
            <Link
              to="/datenschutz"
              className="text-brand-coffee/60 hover:text-brand-gold transition-colors"
            >
              {t('footer.privacy')}
            </Link>
            <Link
              to="/agb"
              className="text-brand-coffee/60 hover:text-brand-gold transition-colors"
            >
              {t('footer.terms')}
            </Link>
            <Link
              to="/widerruf"
              className="text-brand-coffee/60 hover:text-brand-gold transition-colors"
            >
              {language === 'de' ? 'Widerrufsbelehrung' : language === 'ru' ? 'Право на отзыв' : 'Право на відкликання'}
            </Link>
            <button
              onClick={() => setShowCookieSettings(true)}
              className="text-brand-coffee/60 hover:text-brand-gold transition-colors"
            >
              {language === 'de' ? 'Cookie-Einstellungen' : language === 'ru' ? 'Настройки Cookie' : 'Налаштування Cookie'}
            </button>
          </div>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      <CookieSettings isOpen={showCookieSettings} onClose={() => setShowCookieSettings(false)} />
    </footer>
  );
};
