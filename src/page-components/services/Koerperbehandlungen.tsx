'use client'

import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Koerperbehandlungen = () => {
  const { t, language } = useLanguage();

  const treatments = [
    {
      title: language === 'de' ? 'RF-Vakuum' : language === 'ru' ? 'RF-вакуум' : 'RF-вакуум',
      description: language === 'de'
        ? 'Radiofrequenz mit Vakuum für ein strafferes, glatteres Hautbild'
        : language === 'ru' ? 'Радиочастоты с вакуумом для более подтянутой и гладкой кожи'
        : 'Радіочастоти з вакуумом для більш підтягнутої та гладкої шкіри',
      icon: Star,
      href: '/services/koerperbehandlungen/rf-vakuum',
      image: '/rf-vakuum-koerperbehandlung-muenchen.webp',
    },
    {
      title: language === 'de' ? 'Kavitation' : language === 'ru' ? 'Кавитация' : 'Кавітація',
      description: language === 'de'
        ? 'Ultraschall-Kavitation zur Unterstützung der Körperformung an Bauch, Gesäß und Oberschenkeln'
        : language === 'ru' ? 'Ультразвуковая кавитация для моделирования фигуры в области живота, ягодиц и бёдер'
        : 'Ультразвукова кавітація для моделювання фігури в ділянці живота, сідниць та стегон',
      icon: Zap,
      href: '/services/koerperbehandlungen/kavitation',
      image: '/koerperbehandlung-muenchen.jpeg',
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/nata-lux-beauty-studio-muenchen.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-gold/10 mb-6">
            <Star className="w-10 h-10 text-brand-gold" />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-brand-espresso mb-6">
            {language === 'de' ? 'Körperbehandlungen' : language === 'ru' ? 'Процедуры для тела' : 'Процедури для тіла'}
          </h1>
          <p className="text-xl text-brand-gold font-heading mb-4">
            {language === 'de' ? 'RF-Vakuum und Kavitation für Body Contouring' : language === 'ru' ? 'RF-вакуум и кавитация для контурирования тела' : 'RF-вакуум та кавітація для контурування тіла'}
          </p>
          <p className="text-lg text-brand-coffee/80 max-w-2xl mx-auto leading-relaxed">
            {language === 'de'
              ? 'Moderne Körperbehandlungen für ein strafferes Hautbild, ein milderes Erscheinungsbild von Cellulite (Orangenhaut) und die Unterstützung der Figurformung. Nicht-invasive kosmetische Methoden für eine schönere Silhouette.'
              : language === 'ru' ? 'Современные процедуры для тела: более подтянутый вид кожи, менее заметная «апельсиновая корка» и поддержка моделирования фигуры. Неинвазивные косметические методы для красивого силуэта.'
              : 'Сучасні процедури для тіла: більш підтягнутий вигляд шкіри, менш помітна «апельсинова шкірка» та підтримка моделювання фігури. Неінвазивні косметичні методи для гарного силуету.'}
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16 max-w-4xl mx-auto">
          {treatments.map((treatment, index) => (
            <div key={treatment.title} className="animate-slide-up h-full flex" style={{ animationDelay: `${index * 50}ms` }}>
              <ServiceCard {...treatment} />
            </div>
          ))}
        </div>

        {/* About Section */}
        <section className="glass rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-heading font-semibold text-brand-espresso mb-4">
            {language === 'de' ? 'Was sind Körperbehandlungen?' : language === 'ru' ? 'Что такое процедуры для тела?' : 'Що таке процедури для тіла?'}
          </h2>
          <p className="text-brand-coffee/80 leading-relaxed mb-4">
            {language === 'de'
              ? 'Unsere kosmetischen Körperbehandlungen nutzen moderne Technologien wie RF-Vakuum und Kavitation, um Problemzonen am Körper gezielt zu pflegen und zu formen – ohne Operation und in der Regel ohne Ausfallzeiten.'
              : language === 'ru' ? 'Наши косметические процедуры используют современные технологии RF-вакуум и кавитацию для целенаправленного ухода за проблемными зонами тела и их моделирования — без операций и, как правило, без периода восстановления.'
              : 'Наші косметичні процедури використовують сучасні технології RF-вакуум та кавітацію для цілеспрямованого догляду за проблемними зонами тіла та їх моделювання — без операцій і, як правило, без періоду відновлення.'}
          </p>
          <p className="text-brand-coffee/80 leading-relaxed">
            {language === 'de'
              ? 'Ob ein glatter wirkendes Hautbild bei Orangenhaut, ein strafferes Hautgefühl oder Figurformung – unsere Behandlungen können Sie auf dem Weg zu einer schöneren, strafferen Silhouette an Bauch, Gesäß, Oberschenkeln und anderen Bereichen unterstützen.'
              : language === 'ru' ? 'Более гладкий вид кожи при «апельсиновой корке», ощущение подтянутости или моделирование фигуры — наши процедуры могут помочь вам на пути к красивому, подтянутому силуэту на животе, ягодицах, бёдрах и других зонах.'
              : 'Більш гладкий вигляд шкіри при «апельсиновій шкірці», відчуття підтягнутості або моделювання фігури — наші процедури можуть допомогти вам на шляху до красивого, підтягнутого силуету на животі, сідницях, стегнах та інших зонах.'}
          </p>
        </section>

        {/* CTA */}
        <div className="bg-gold-gradient rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-heading font-semibold text-white mb-4">
            {language === 'de' ? 'Bereit für eine straffere Silhouette?' : language === 'ru' ? 'Готовы к более подтянутому силуэту?' : 'Готові до більш підтягнутого силуету?'}
          </h2>
          <p className="text-white/90 mb-6">
            {language === 'de'
              ? 'Buchen Sie eine kostenlose Beratung und starten Sie Ihre individuelle Body-Contouring-Reise.'
              : language === 'ru' ? 'Запишитесь на бесплатную консультацию и начните свой индивидуальный путь body-contouring.'
              : 'Запишіться на безкоштовну консультацію та розпочніть свій індивідуальний шлях body-contouring.'}
          </p>
          <Button
            size="lg"
            className="bg-white hover:bg-brand-cream text-brand-espresso font-medium rounded-xl px-8 py-6"
            asChild
          >
            <a href="https://wa.me/4917677267269" target="_blank" rel="noopener noreferrer">
              {language === 'de' ? 'Beratung anfragen' : language === 'ru' ? 'Запросить консультацию' : 'Запросити консультацію'}
            </a>
          </Button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Koerperbehandlungen;
