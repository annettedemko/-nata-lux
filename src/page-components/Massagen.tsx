'use client'

import { Link } from '@/components/LinkAdapter'
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Heart, Zap, Waves, Activity, Sparkles, TrendingDown, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import DikidiConsentDialog, { useDikidiConsent } from '@/components/DikidiConsentDialog';
import { PremiumGallery } from '@/components/PremiumGallery';

const Massagen = () => {
  const { language } = useLanguage();
  const { isDialogOpen, openDikidi, closeDialog } = useDikidiConsent();

  const massageTypes = [
    {
      icon: Waves,
      title: language === 'de' ? 'Lymphdrainage-Massage (kosmetisch)' : language === 'ru' ? 'Лимфодренажный аппаратный массаж (косметический)' : 'Лімфодренажний апаратний масаж (косметичний)',
      description: language === 'de'
        ? 'Kosmetische apparative Lymphdrainage-Massage in München für ein angenehm leichtes Körpergefühl. Eine wohltuende Wellness-Massage, die zum Wohlbefinden beitragen kann — in der Regel gut verträglich. Kein Ersatz für eine ärztlich verordnete manuelle Lymphdrainage.'
        : language === 'ru'
        ? 'Косметический аппаратный лимфодренажный массаж для приятного ощущения лёгкости в теле. Расслабляющий wellness-массаж, который может способствовать хорошему самочувствию, — как правило, хорошо переносится. Не заменяет медицинский мануальный лимфодренаж, назначенный врачом.'
        : 'Косметичний апаратний лімфодренажний масаж для приємного відчуття легкості в тілі. Розслаблюючий wellness-масаж, який може сприяти гарному самопочуттю, — як правило, добре переноситься. Не замінює медичний мануальний лімфодренаж, призначений лікарем.',
      href: '/services/koerperbehandlungen/rf-vakuum',
      linkText: language === 'de' ? 'Mehr über RF-Vakuum' : language === 'ru' ? 'Подробнее о RF-вакууме' : 'Детальніше про RF-вакуум',
    },
    {
      icon: Activity,
      title: language === 'de' ? 'Anti-Cellulite Massage' : language === 'ru' ? 'Антицеллюлитный аппаратный массаж' : 'Антицелюлітний апаратний масаж',
      description: language === 'de'
        ? 'Anti-Cellulite-Massage München mit RF-Technologie und Vakuum. Gezielte kosmetische Massage, die das Erscheinungsbild von Orangenhaut mildern kann. Für ein glatter wirkendes Hautbild — erste sichtbare Veränderungen können sich nach einigen Sitzungen zeigen.'
        : language === 'ru'
        ? 'Целенаправленный косметический антицеллюлитный массаж с RF-технологией и вакуумом. Может сделать «апельсиновую корку» менее заметной. Первые видимые изменения возможны после нескольких сеансов.'
        : 'Цілеспрямований косметичний антицелюлітний масаж з RF-технологією та вакуумом. Може зробити «апельсинову шкірку» менш помітною. Перші видимі зміни можливі після кількох сеансів.',
      href: '/services/koerperbehandlungen/rf-vakuum',
      linkText: language === 'de' ? 'Mehr über RF-Vakuum' : language === 'ru' ? 'Подробнее о RF-вакууме' : 'Детальніше про RF-вакуум',
    },
    {
      icon: Zap,
      title: language === 'de' ? 'Bodyforming Massage' : language === 'ru' ? 'Аппаратный массаж для коррекции фигуры' : 'Апаратний масаж для корекції фігури',
      description: language === 'de'
        ? 'Bodyforming Behandlung München — apparative Massage zur Unterstützung der Figurformung. Body-Contouring mit Kavitation und Vakuum, das helfen kann, die Silhouette an Bauch, Hüften und Oberschenkeln zu modellieren.'
        : language === 'ru'
        ? 'Аппаратный массаж для поддержки моделирования фигуры. Коррекция контуров с помощью кавитации и вакуума, которая может помочь смоделировать силуэт на животе, бёдрах и ногах.'
        : 'Апаратний масаж для підтримки моделювання фігури. Корекція контурів за допомогою кавітації та вакууму, яка може допомогти змоделювати силует на животі, стегнах та ногах.',
      href: '/services/koerperbehandlungen/kavitation',
      linkText: language === 'de' ? 'Mehr über Kavitation' : language === 'ru' ? 'Подробнее о кавитации' : 'Детальніше про кавітацію',
    },
    {
      icon: Sparkles,
      title: language === 'de' ? 'Straffende Massage' : language === 'ru' ? 'Аппаратный подтягивающий массаж' : 'Апаратний підтягуючий масаж',
      description: language === 'de'
        ? 'Hautstraffende Massage München mit Radiofrequenz. Pflegende Anti-Aging Massage für den ganzen Körper — für ein straffer und frischer wirkendes Hautbild. Straffende Massage München, die das Hautbild sichtbar verfeinern kann.'
        : language === 'ru'
        ? 'Подтягивающий массаж тела с помощью радиочастот. Ухаживающий Anti-Aging массаж для всего тела — для более упругого и свежего вида кожи. Первые видимые изменения возможны после нескольких сеансов.'
        : 'Підтягуючий масаж тіла за допомогою радіочастот. Доглядовий Anti-Aging масаж для всього тіла — для більш пружного та свіжого вигляду шкіри. Перші видимі зміни можливі після кількох сеансів.',
      href: '/services/koerperbehandlungen/rf-vakuum',
      linkText: language === 'de' ? 'Mehr über RF-Vakuum' : language === 'ru' ? 'Подробнее о RF-вакууме' : 'Детальніше про RF-вакуум',
    },
    {
      icon: TrendingDown,
      title: language === 'de' ? 'Silhouette modellieren' : language === 'ru' ? 'Массаж для моделирования силуэта' : 'Масаж для моделювання силуету',
      description: language === 'de'
        ? 'Figurformung Behandlung München — die apparative Massage kann helfen, die Körperkonturen gezielt zu modellieren. Kombination aus RF-Radiofrequenz Massage, Vakuum Massage und Kavitation zur Unterstützung der Figurformung an Bauch, Taille und Hüften.'
        : language === 'ru'
        ? 'Аппаратный массаж может помочь целенаправленно смоделировать контуры тела. Комбинация RF-радиочастот, вакуумного массажа и кавитации для поддержки моделирования фигуры на животе, талии и бёдрах.'
        : 'Апаратний масаж може допомогти цілеспрямовано змоделювати контури тіла. Комбінація RF-радіочастот, вакуумного масажу та кавітації для підтримки моделювання фігури на животі, талії та стегнах.',
      href: '/services/koerperbehandlungen/kavitation',
      linkText: language === 'de' ? 'Mehr über Kavitation' : language === 'ru' ? 'Подробнее о кавитации' : 'Детальніше про кавітацію',
    },
  ];

  const benefits = language === 'de' ? [
    'Wohltuende Lymphdrainage-Massage für ein leichteres Körpergefühl',
    'Kann das Erscheinungsbild von Cellulite mildern',
    'Unterstützung der Figurformung',
    'Für ein strafferes, fester wirkendes Hautbild',
    'Bodyforming und Konturierung',
    'Belebt und erfrischt die Haut',
    'Entspannung und Wohlbefinden',
    'Erste sichtbare Veränderungen nach wenigen Sitzungen möglich',
  ] : language === 'ru' ? [
    'Расслабляющий лимфодренажный массаж для ощущения лёгкости',
    'Может сделать целлюлит менее заметным',
    'Поддержка моделирования фигуры',
    'Более подтянутый и упругий вид кожи',
    'Бодиформинг и контурирование',
    'Освежает и тонизирует кожу',
    'Расслабление и хорошее самочувствие',
    'Первые видимые изменения возможны уже после нескольких сеансов',
  ] : [
    'Розслаблюючий лімфодренажний масаж для відчуття легкості',
    'Може зробити целюліт менш помітним',
    'Підтримка моделювання фігури',
    'Більш підтягнутий і пружний вигляд шкіри',
    'Бодіформінг та контурування',
    'Освіжає та тонізує шкіру',
    'Розслаблення та гарне самопочуття',
    'Перші видимі зміни можливі вже після кількох сеансів',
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
        <div className="container mx-auto px-4 max-w-6xl">

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-gold/10 mb-6">
              <Heart className="w-10 h-10 text-brand-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-brand-espresso mb-6">
              {language === 'de' ? 'Apparative Massagen München' : language === 'ru' ? 'Аппаратные массажи в Мюнхене' : 'Апаратні масажі в Мюнхені'}
            </h1>
            <p className="text-xl text-brand-gold font-heading mb-4">
              {language === 'de' ? 'Lymphdrainage-Massage · Anti-Cellulite · Bodyforming · Straffende Massage · Figurformung' : language === 'ru' ? 'Лимфодренажный массаж · Антицеллюлитный · Бодиформинг · Подтягивающий массаж · Моделирование фигуры' : 'Лімфодренажний масаж · Антицелюлітний · Бодіформінг · Підтягуючий масаж · Моделювання фігури'}
            </p>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? 'Professionelle apparative Massagen mit RF-Technologie, Vakuum und Infrarot. Wohltuende kosmetische Behandlungen: Lymphdrainage-Massage, ein glatter wirkendes Hautbild bei Orangenhaut, Figurformung und ein frischeres Hautbild.'
                : language === 'ru'
                ? 'Профессиональные аппаратные массажи с RF-технологией, вакуумом и инфракрасным светом. Приятные косметические процедуры: лимфодренажный массаж, более гладкий вид кожи при «апельсиновой корке», моделирование фигуры и более свежий вид кожи.'
                : 'Професійні апаратні масажі з RF-технологією, вакуумом та інфрачервоним світлом. Приємні косметичні процедури: лімфодренажний масаж, більш гладкий вигляд шкіри при «апельсиновій шкірці», моделювання фігури та свіжіший вигляд шкіри.'}
            </p>
          </motion.div>

          {/* Massage Types Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
            {massageTypes.map((massage, index) => {
              const Icon = massage.icon;
              return (
                <motion.div
                  key={massage.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                  className="glass-strong rounded-2xl p-6 md:p-8 hover-glow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-brand-gold" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-heading font-semibold text-brand-espresso">
                      {massage.title}
                    </h2>
                  </div>
                  <p className="text-brand-coffee/80 leading-relaxed mb-4">
                    {massage.description}
                  </p>
                  <Link
                    href={massage.href}
                    className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-espresso font-medium transition-colors duration-300 group/link"
                  >
                    {massage.linkText}
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Benefits Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-2xl p-8 mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6">
              {language === 'de' ? 'Vorteile der apparativen Massage' : language === 'ru' ? 'Преимущества аппаратного массажа' : 'Переваги апаратного масажу'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <span className="text-brand-coffee/80">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Price Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-2xl p-8 mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6">
              {language === 'de' ? 'Preise' : language === 'ru' ? 'Цены' : 'Ціни'}
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-brand-gold/10">
                <span className="text-brand-espresso text-lg">
                  {language === 'de' ? 'Einzelbehandlung (30 Min)' : language === 'ru' ? 'Разовая процедура (30 мин)' : 'Разова процедура (30 хв)'}
                </span>
                <span className="text-brand-gold font-heading font-semibold text-2xl">79 €</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-brand-gold/10">
                <div>
                  <span className="text-brand-espresso text-lg">
                    {language === 'de' ? 'Kurs — 10 Behandlungen' : language === 'ru' ? 'Курс — 10 процедур' : 'Курс — 10 процедур'}
                  </span>
                  <span className="ml-2 text-sm text-brand-gold font-medium">
                    {language === 'de' ? '(Ersparnis 91 €!)' : language === 'ru' ? '(экономия 91 €!)' : '(економія 91 €!)'}
                  </span>
                </div>
                <span className="text-brand-gold font-heading font-semibold text-2xl">699 €</span>
              </div>
            </div>
            <div className="mt-6 p-4 bg-brand-gold/10 rounded-xl border border-brand-gold/20">
              <p className="text-brand-espresso font-medium text-center">
                {language === 'de'
                  ? 'Sparen Sie 91 € mit dem 10er-Kurs!'
                  : language === 'ru'
                  ? 'Сэкономьте 91 € с курсом из 10 процедур!'
                  : 'Заощадьте 91 € з курсом із 10 процедур!'}
              </p>
            </div>
            <p className="text-sm text-brand-coffee/60 mt-4 text-center">
              {language === 'de'
                ? 'Alle angegebenen Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.'
                : language === 'ru'
                ? 'Все указанные цены являются окончательными. Согласно § 19 UStG НДС не взимается.'
                : 'Всі зазначені ціни є остаточними. Згідно з § 19 UStG ПДВ не стягується.'}
            </p>
          </motion.section>

          {/* How it works */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-2xl p-8 mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6">
              {language === 'de' ? 'Wie funktioniert die apparative Massage?' : language === 'ru' ? 'Как работает аппаратный массаж?' : 'Як працює апаратний масаж?'}
            </h2>
            <p className="text-brand-coffee/80 leading-relaxed mb-4">
              {language === 'de'
                ? 'Unsere apparativen Massagen kombinieren drei Technologien: Radiofrequenz (RF), Vakuum-Massage und Infrarotlicht. Diese Kombination sorgt für eine intensive, wohltuende Massagewirkung — für ein leichteres Körpergefühl, zur Unterstützung der Figurformung und für ein straffer wirkendes Hautbild.'
                : language === 'ru'
                ? 'Наши аппаратные массажи сочетают три технологии: радиочастоты (RF), вакуумный массаж и инфракрасный свет. Эта комбинация даёт интенсивный и приятный массажный эффект — для ощущения лёгкости в теле, поддержки моделирования фигуры и более подтянутого вида кожи.'
                : 'Наші апаратні масажі поєднують три технології: радіочастоти (RF), вакуумний масаж та інфрачервоне світло. Ця комбінація дає інтенсивний і приємний масажний ефект — для відчуття легкості в тілі, підтримки моделювання фігури та більш підтягнутого вигляду шкіри.'}
            </p>
            <p className="text-brand-coffee/80 leading-relaxed">
              {language === 'de'
                ? 'Die Behandlung dauert 30 Minuten und ist in der Regel gut verträglich. Für ein bestmögliches Ergebnis empfehlen wir einen Kurs von 10 Behandlungen; das Ergebnis ist individuell unterschiedlich.'
                : language === 'ru'
                ? 'Процедура длится 30 минут и, как правило, хорошо переносится. Для наилучшего результата рекомендуем курс из 10 процедур; результат индивидуален.'
                : 'Процедура триває 30 хвилин і, як правило, добре переноситься. Для найкращого результату рекомендуємо курс із 10 процедур; результат індивідуальний.'}
            </p>
          </motion.section>

          {/* Technologies Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6 text-center">
              {language === 'de' ? 'Unsere Technologien' : language === 'ru' ? 'Наши технологии' : 'Наші технології'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  href: '/services/koerperbehandlungen/rf-vakuum',
                  image: '/apparative-massage-geraet.webp',
                  title: language === 'de' ? 'RF-Vakuum Massage' : language === 'ru' ? 'RF-Вакуумный массаж' : 'RF-Вакуумний масаж',
                  desc: language === 'de'
                    ? 'Radiofrequenz + Vakuum als Lymphdrainage-Massage, für ein glatter wirkendes Hautbild bei Orangenhaut und ein strafferes Hautbild am Körper'
                    : language === 'ru'
                    ? 'Радиочастоты + вакуум: лимфодренажный массаж, более гладкий вид кожи при «апельсиновой корке» и более подтянутый вид кожи тела'
                    : 'Радіочастоти + вакуум: лімфодренажний масаж, більш гладкий вигляд шкіри при «апельсиновій шкірці» та більш підтягнутий вигляд шкіри тіла',
                },
                {
                  href: '/services/koerperbehandlungen/kavitation',
                  image: '/ultraschall-kavitation-muenchen.jpeg',
                  title: language === 'de' ? 'Kavitation' : language === 'ru' ? 'Кавитация' : 'Кавітація',
                  desc: language === 'de'
                    ? 'Ultraschall-Kavitation zur Unterstützung von Figurformung und Bodyforming'
                    : language === 'ru'
                    ? 'Ультразвуковая кавитация для моделирования фигуры и бодиформинга'
                    : 'Ультразвукова кавітація для моделювання фігури та бодіформінгу',
                },
              ].map((tech) => (
                <Link
                  key={tech.href}
                  href={tech.href}
                  className="glass-strong rounded-2xl overflow-hidden hover-glow group block transition-all duration-300"
                >
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <Image
                      src={tech.image}
                      alt={tech.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-brand-espresso mb-2 group-hover:text-brand-gold transition-colors">
                      {tech.title}
                    </h3>
                    <p className="text-sm text-brand-coffee/70 mb-3">{tech.desc}</p>
                    <span className="inline-flex items-center gap-1 text-brand-gold text-sm font-medium">
                      {language === 'de' ? 'Mehr erfahren' : language === 'ru' ? 'Подробнее' : 'Детальніше'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>

          {/* Gallery */}
          <PremiumGallery
            images={[
              '/massage-behandlung-1.webp',
              '/massage-behandlung-2.webp',
              '/massage-behandlung-3.webp',
              '/massage-behandlung-4.webp',
              '/massage-behandlung-5.webp',
              '/massage-behandlung-6.jpg',
              '/massage-behandlung-7.webp',
              '/massage-ergebnis.webp',
            ]}
            title={language === 'de' ? 'Unsere Behandlungen' : language === 'ru' ? 'Наши процедуры' : 'Наші процедури'}
          />

          {/* SEO Keywords Section */}
          {language === 'de' && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-2xl p-8 mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6">
                Apparative Massage München — Alle Behandlungen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-brand-coffee/70 text-sm leading-relaxed">
                <div>
                  <h3 className="font-semibold text-brand-espresso text-base mb-2">Lymphdrainage München</h3>
                  <p>Lymphdrainage-Massage München — kosmetische apparative Lymphdrainage-Massage für ein angenehm leichtes Körpergefühl und mehr Wohlbefinden. Wohltuende Wellness-Lymphdrainage in unserem Kosmetikstudio in Haidhausen (keine ärztlich verordnete manuelle Lymphdrainage).</p>
                </div>
                <div>
                  <h3 className="font-semibold text-brand-espresso text-base mb-2">Anti-Cellulite München</h3>
                  <p>Anti Cellulite Massage München — kosmetische Massage mit RF und Vakuum. Cellulite Massage München für ein glatter wirkendes Hautbild. Das Erscheinungsbild von Cellulite (Orangenhaut) mildern — kosmetische Behandlung in München.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-brand-espresso text-base mb-2">Bodyforming & Figurformung</h3>
                  <p>Bodyforming Massage München und Bodyforming Behandlung München. Massage zur Unterstützung der Figurformung München, Body-Contouring Behandlung München. Figurformung Behandlung München mit moderner Technologie.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-brand-espresso text-base mb-2">Straffende & Anti-Aging Massage</h3>
                  <p>Straffende Massage München — hautstraffende Massage mit Radiofrequenz für ein straffer wirkendes Hautbild. Anti Aging Massage München, pflegende Körperbehandlung München. RF Radiofrequenz Massage und Vakuum Massage München.</p>
                </div>
              </div>
            </motion.section>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gold-gradient rounded-2xl p-8 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-white mb-4">
              {language === 'de' ? 'Jetzt Termin buchen!' : language === 'ru' ? 'Запишитесь сейчас!' : 'Запишіться зараз!'}
            </h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              {language === 'de'
                ? 'Kostenlose Beratung inklusive. Erleben Sie die Wirkung der apparativen Massage — für eine definiertere Silhouette und ein strafferes Hautbild.'
                : language === 'ru'
                ? 'Бесплатная консультация включена. Ощутите эффект аппаратного массажа — для более очерченного силуэта и подтянутой на вид кожи.'
                : 'Безкоштовна консультація включена. Відчуйте ефект апаратного масажу — для більш окресленого силуету та підтягнутої на вигляд шкіри.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={openDikidi}
                size="lg"
                className="bg-white hover:bg-brand-cream text-brand-espresso font-medium rounded-xl px-8 py-6 cursor-pointer"
              >
                {language === 'de' ? 'Termin buchen' : language === 'ru' ? 'Записаться' : 'Записатися'}
              </Button>
              <Button
                size="lg"
                className="bg-white/20 hover:bg-white/30 text-white font-medium rounded-xl px-8 py-6 border border-white/30"
                asChild
              >
                <a href="https://wa.me/4917677267269" target="_blank" rel="noopener noreferrer">
                  {language === 'de' ? 'WhatsApp schreiben' : language === 'ru' ? 'Написать в WhatsApp' : 'Написати в WhatsApp'}
                </a>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>

      <DikidiConsentDialog isOpen={isDialogOpen} onClose={closeDialog} />
    </div>
  );
};

export default Massagen;
