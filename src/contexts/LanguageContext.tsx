'use client'

import { createContext, useContext, ReactNode, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getLangFromPath, htmlLang, localizePath, stripLang, type Language } from '@/i18n/routing';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  de: {
    // Navigation
    'nav.services': 'Dienstleistungen',
    'nav.training': 'Schulung',
    'nav.prices': 'Preise',
    'nav.kosmetik': 'Kosmetik',
    'nav.about': 'Über mich',
    'nav.portfolio': 'Portfolio',
    'nav.reviews': 'Bewertungen',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontakt',

    // Hero
    'hero.title': 'Aesthetic Studio München – NATA LUX',
    'hero.subtitle': 'Premium Beauty Studio in München – Hochwertige Behandlungen für natürliche Schönheit',
    'hero.services': 'Lash&Brow · Permanent Make-up · Laser · Anti-Aging · Massagen',
    'hero.subtitle1': 'Moderne Ästhetik mit natürlichen Ergebnissen.',
    'hero.subtitle2': 'Beratung inklusive.',
    'hero.cta.book': 'Termin buchen',
    'hero.cta.whatsapp': 'WhatsApp schreiben',
    'hero.cta.prices': 'Preisliste',

    // Services
    'services.title': 'Unsere Top-Dienstleistungen',
    'services.lashes.title': 'Wimpernverlängerung',
    'services.lashes.desc': 'Seidige, haltbare Wimpern in 60–90 Min. Natürliche Optik.',
    'services.pmu.title': 'Permanent Make-up',
    'services.pmu.desc': 'Augenbrauen, Lippen, Wimpernlinie. Natürlicher Look, 1-3 Jahre haltbar.',
    'services.laser.title': 'Laser Haarentfernung',
    'services.laser.desc': 'Alexandrit/Diode. Schnell & schonend. Langanhaltende Ergebnisse.',
    'services.antiaging.title': 'Anti-Aging',
    'services.antiaging.desc': 'RF, Licht, Biostrom, Ultraschall. Lifting-Effekt ohne Injektionen.',
    'services.browlamination.title': 'Augenbrauen-Laminierung',
    'services.browlamination.desc': 'Gepflegte Form, natürlicher Glanz. Bis zu 6 Wochen.',
    'services.facial.title': 'Gesichtspflege',
    'services.facial.desc': 'Tiefe Reinigung, Ernährung, Hydratation.',

    // About
    'about.title': 'Über unseren Salon',
    'about.experience': 'Erfahrung und Expertise',
    'about.experience.desc': 'Zertifizierte Fachkräfte mit langjähriger Erfahrung.',
    'about.sterility': 'Sterilität und Hygiene',
    'about.sterility.desc': 'Deutsche Standards für Sauberkeit und Sicherheit.',
    'about.equipment': 'Premium-Ausrüstung',
    'about.equipment.desc': 'Moderne deutsche Geräte für hochwertige Ergebnisse.',

    // Training
    'training.title': 'Beauty-Schulungen München — Wimpern, PMU & Zertifikat',
    'training.subtitle': 'Werden Sie ein Profi in der Beauty-Branche',
    'training.lashes': 'Wimpernverlängerung Kurs',
    'training.lashes.desc': 'Umfassendes Training von Grund auf. Zertifikat inklusive.',
    'training.pmu': 'PMU Remover Kurs',
    'training.pmu.desc': 'Schonende Entfernungstechniken. Praktische Übungen.',
    'training.advanced': 'Weiterbildung',
    'training.advanced.desc': 'Fortgeschrittene Techniken und neue Trends.',
    'training.consulting': 'Business Consulting',
    'training.consulting.desc': 'Salon-Eröffnung und Geschäftsführung in Deutschland.',
    'training.cta': 'Mehr erfahren',

    // Reviews
    'reviews.title': 'Was unsere Kunden sagen',

    // FAQ
    'faq.title': 'Häufig gestellte Fragen',

    // CTA
    'cta.questions': 'Haben Sie noch Fragen?',
    'cta.whatsapp': 'Schreiben Sie uns auf WhatsApp',

    // Footer
    'footer.hours': 'Öffnungszeiten',
    'footer.hours.weekdays': 'Mo-Fr: 10:00 - 20:00',
    'footer.hours.saturday': 'Sa: 10:00 - 18:00',
    'footer.hours.sunday': 'So: Geschlossen',
    'footer.address': 'Elsasser Straße 33, München',
    'footer.legal': 'Rechtliches',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'footer.terms': 'AGB',

    // Contact
    'contact.title': 'Kontaktieren Sie uns',
    'contact.name': 'Name',
    'contact.email': 'E-Mail',
    'contact.phone': 'Telefon',
    'contact.message': 'Nachricht',
    'contact.privacy': 'Ich akzeptiere die Datenschutzerklärung',
    'contact.submit': 'Senden',

    // Common
    'common.book': 'Termin buchen',
    'common.learnMore': 'Mehr erfahren',
    'common.viewPrices': 'Preise ansehen',

    // Search
    'search.placeholder': 'Suchen...',
    'search.noResults': 'Keine Ergebnisse gefunden',
    'search.tryOther': 'Versuchen Sie andere Suchbegriffe',

    // Service Categories (Main)
    'categories.title': 'Unsere Dienstleistungen',
    'categories.lashesbrows': 'Lash & Brow',
    'categories.lashesbrows.desc': 'Wimpernverlängerung, Laminierung, Augenbrauen-Styling',
    'categories.pmu': 'Permanent Make-up',
    'categories.pmu.desc': 'Augenbrauen, Lippen, Wimpernlinie. Natürlich & langanhaltend',
    'categories.laser': 'Laser Haarentfernung',
    'categories.laser.desc': 'Langanhaltende Haarreduktion mit modernen Lasern',
    'categories.antiaging': 'Anti-Aging & Kosmetologie',
    'categories.antiaging.desc': 'Apparative Behandlungen für Gesicht und Körper',
    'categories.massagen': 'Massagen',
    'categories.massagen.desc': 'Apparative Massagen: Lymphdrainage-Massage, Anti-Cellulite-Massage, Bodyforming',
    'categories.training': 'Schulungen',
    'categories.training.desc': 'Professionelle Ausbildung in der Beauty-Branche',
    'categories.shop': 'Kosmetik-Shop',
    'categories.shop.desc': 'Premium-Produkte für zu Hause und professionelle Anwendung',

    // Lashes & Brows subcategories
    'lashesbrows.title': 'Lash & Brow',
    'lashesbrows.subtitle': 'Perfekte Wimpern und Augenbrauen',
    'lashesbrows.extensions': 'Wimpernverlängerung',
    'lashesbrows.extensions.desc': 'Klassik, 2D, 3D, Strahlen, L-Curl, untere Wimpern',
    'lashesbrows.lashlifting': 'Wimpern Laminierung',
    'lashesbrows.lashlifting.desc': 'Natürlicher Curl und Glanz für Ihre Wimpern',
    'lashesbrows.browlifting': 'Augenbrauen Laminierung',
    'lashesbrows.browlifting.desc': 'Gepflegte Form bis zu 6 Wochen',
    'lashesbrows.browstyling': 'Augenbrauen Styling',
    'lashesbrows.browstyling.desc': 'Zupfen, Färben, Formen',

    // PMU subcategories
    'pmu.title': 'Permanent Make-up',
    'pmu.subtitle': 'Natürliche Schönheit jeden Tag',
    'pmu.brows': 'Powder Brows',
    'pmu.brows.desc': 'Pudertechnik für natürliche Augenbrauen',
    'pmu.lips': 'Aquarell Lips',
    'pmu.lips.desc': 'Aquarell & Velvet Techniken',
    'pmu.eyeliner': 'Wimpernkranz',
    'pmu.eyeliner.desc': 'Klassisch oder intensiv',
    'pmu.removal': 'PMU Remover',
    'pmu.removal.desc': '2-stufiges Verfahren: Salon + Heimpflege',

    // Laser subcategories
    'laser.title': 'Laser Haarentfernung',
    'laser.subtitle': 'Langanhaltende Ergebnisse',
    'laser.triwave': 'Laser-Haarentfernung mit Dreiwellenlaser',
    'laser.triwave.desc': 'Alexandrit + Diode + Nd:YAG. Für viele Haut- und Haartypen',
    'laser.areas': 'Behandlungsbereiche',
    'laser.areas.desc': 'Gesicht, Achseln, Arme, Beine, Bikini, Rücken, Bauch',

    // Anti-Aging subcategories
    'antiaging.title': 'Anti-Aging & Kosmetologie',
    'antiaging.subtitle': 'Für ein frischeres Hautbild – ohne Injektionen',
    'antiaging.devices': 'Apparative Anti-Aging',
    'antiaging.devices.desc': 'RF-Lifting, Lichttherapie, Biostrom, Ultraschall',
    'antiaging.body': 'Körperbehandlungen',
    'antiaging.body.desc': 'RF-Vakuum, Kavitation für Bauch, Gesäß, Oberschenkel',
    'antiaging.facial': 'Gesichtsreinigung',
    'antiaging.facial.desc': '90 Min kombiniert: Reinigung, Peeling, Masken, Darsonval',
    'antiaging.phonophoresis': 'Phonophorese',
    'antiaging.phonophoresis.desc': 'Ultraschall-Pflege mit Seren: Kollagen, Vitamine, Öle, Exosomen',
    'antiaging.microneedling': 'Microneedling',
    'antiaging.microneedling.desc': 'Gesicht, Hals, Dekolleté, Kopfhaut',
    'antiaging.darsonval': 'Darsonval für Haare',
    'antiaging.darsonval.desc': 'Kosmetische Kopfhautpflege mit Darsonval',
    'antiaging.removal': 'Hautveränderungen entfernen',
    'antiaging.removal.desc': 'Papillome, Warzen (mit Dermatologe)',

    // Training subcategories
    'training.lashes.title': 'Wimpernverlängerung Schulung',
    'training.lashes.description': 'Theorie und Praxis, Zertifikat inklusive',
    'training.pmuremoval.title': 'PMU Remover Schulung',
    'training.pmuremoval.description': 'Theorie und Praxis, Zertifikat inklusive',
    'training.business.title': 'Business Consulting',
    'training.business.description': 'Schritt-für-Schritt-Anleitung für Beauty-Business in Deutschland',

    // Shop subcategories
    'shop.title': 'Professionelle Kosmetik kaufen — RENEW München',
    'shop.subtitle': 'Premium-Produkte für zu Hause und professionelle Anwendung',
    'shop.brands': 'Unsere Marken',
    'shop.renew': 'RENEW',
    'shop.renew.desc': 'Bio-Repair Produkte für professionelle Hautpflege',
  },
  ru: {
    // Navigation
    'nav.services': 'Услуги',
    'nav.training': 'Обучение',
    'nav.prices': 'Цены',
    'nav.kosmetik': 'Косметика',
    'nav.about': 'Обо мне',
    'nav.portfolio': 'Работы',
    'nav.reviews': 'Отзывы',
    'nav.faq': 'FAQ',
    'nav.contact': 'Контакты',

    // Hero
    'hero.title': 'Aesthetic Studio München – NATA LUX',
    'hero.subtitle': 'Премиум beauty-студия в Мюнхене – качественные процедуры для естественной красоты',
    'hero.services': 'Lash&Brow · Перманент · Лазер · Anti-Aging · Массажи',
    'hero.subtitle1': 'Современная эстетика с естественными результатами.',
    'hero.subtitle2': 'Консультация включена.',
    'hero.cta.book': 'Записаться',
    'hero.cta.whatsapp': 'Написать в WhatsApp',
    'hero.cta.prices': 'Прайс-лист',

    // Services
    'services.title': 'Наши топ-услуги',
    'services.lashes.title': 'Наращивание ресниц',
    'services.lashes.desc': 'Шелковистые, стойкие ресницы за 60–90 мин. Натуральный эффект.',
    'services.pmu.title': 'Перманентный макияж',
    'services.pmu.desc': 'Брови, губы, межресничка. Натуральный вид, держится 1-3 года.',
    'services.laser.title': 'Лазерная эпиляция',
    'services.laser.desc': 'Александрит/диод. Быстро и комфортно. Долговременный результат.',
    'services.antiaging.title': 'Anti-Aging',
    'services.antiaging.desc': 'RF, свет, биотоки, УЗ. Лифтинг-эффект без инъекций.',
    'services.browlamination.title': 'Ламинирование бровей',
    'services.browlamination.desc': 'Ухоженная форма, естественный блеск. До 6 недель.',
    'services.facial.title': 'Уход за лицом',
    'services.facial.desc': 'Глубокая чистка, питание, увлажнение.',

    // About
    'about.title': 'О нашем салоне',
    'about.experience': 'Опыт и экспертиза',
    'about.experience.desc': 'Сертифицированные специалисты с многолетним опытом.',
    'about.sterility': 'Стерильность и гигиена',
    'about.sterility.desc': 'Немецкие стандарты чистоты и безопасности.',
    'about.equipment': 'Премиум-оборудование',
    'about.equipment.desc': 'Современное немецкое оборудование для качественных результатов.',

    // Training
    'training.title': 'Курсы красоты в Мюнхене — Ресницы, PMU и сертификат',
    'training.subtitle': 'Станьте профи в бьюти-индустрии',
    'training.lashes': 'Курс наращивания ресниц',
    'training.lashes.desc': 'Полное обучение с нуля. Сертификат включён.',
    'training.pmu': 'Курс удаления ПМ',
    'training.pmu.desc': 'Бережные техники удаления. Практика.',
    'training.advanced': 'Повышение квалификации',
    'training.advanced.desc': 'Продвинутые техники и новые тренды.',
    'training.consulting': 'Бизнес-консалтинг',
    'training.consulting.desc': 'Открытие и ведение салона в Германии.',
    'training.cta': 'Узнать больше',

    // Reviews
    'reviews.title': 'Что говорят наши клиенты',

    // FAQ
    'faq.title': 'Частые вопросы',

    // CTA
    'cta.questions': 'Остались вопросы?',
    'cta.whatsapp': 'Напишите в WhatsApp',

    // Footer
    'footer.hours': 'Часы работы',
    'footer.hours.weekdays': 'Пн-Пт: 10:00 - 20:00',
    'footer.hours.saturday': 'Сб: 10:00 - 18:00',
    'footer.hours.sunday': 'Вс: Выходной',
    'footer.address': 'Elsasser Straße 33, Мюнхен',
    'footer.legal': 'Правовая информация',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Конфиденциальность',
    'footer.terms': 'Условия',

    // Contact
    'contact.title': 'Свяжитесь с нами',
    'contact.name': 'Имя',
    'contact.email': 'Email',
    'contact.phone': 'Телефон',
    'contact.message': 'Сообщение',
    'contact.privacy': 'Я принимаю политику конфиденциальности',
    'contact.submit': 'Отправить',

    // Common
    'common.book': 'Записаться',
    'common.learnMore': 'Узнать больше',
    'common.viewPrices': 'Смотреть цены',

    // Search
    'search.placeholder': 'Поиск...',
    'search.noResults': 'Ничего не найдено',
    'search.tryOther': 'Попробуйте другие ключевые слова',

    // Service Categories (Main)
    'categories.title': 'Наши услуги',
    'categories.lashesbrows': 'Lash & Brow',
    'categories.lashesbrows.desc': 'Наращивание, ламинирование, оформление бровей',
    'categories.pmu': 'Перманентный макияж',
    'categories.pmu.desc': 'Брови, губы, межресничка. Натурально и долговечно',
    'categories.laser': 'Лазерная эпиляция',
    'categories.laser.desc': 'Долговременное удаление волос современными лазерами',
    'categories.antiaging': 'Anti-Aging и косметология',
    'categories.antiaging.desc': 'Аппаратные процедуры для лица и тела',
    'categories.massagen': 'Массажи',
    'categories.massagen.desc': 'Аппаратные массажи: лимфодренажный, антицеллюлитный, бодиформинг',
    'categories.training': 'Обучение',
    'categories.training.desc': 'Профессиональное обучение в бьюти-индустрии',
    'categories.shop': 'Магазин косметики',
    'categories.shop.desc': 'Премиум-продукты для дома и профессионального использования',

    // Lashes & Brows subcategories
    'lashesbrows.title': 'Lash & Brow',
    'lashesbrows.subtitle': 'Идеальные ресницы и брови',
    'lashesbrows.extensions': 'Наращивание ресниц',
    'lashesbrows.extensions.desc': 'Классика, 2D, 3D, лучики, изгиб L, нижние ресницы',
    'lashesbrows.lashlifting': 'Ламинирование ресниц',
    'lashesbrows.lashlifting.desc': 'Натуральный изгиб и блеск для ваших ресниц',
    'lashesbrows.browlifting': 'Ламинирование бровей',
    'lashesbrows.browlifting.desc': 'Ухоженная форма до 6 недель',
    'lashesbrows.browstyling': 'Оформление бровей',
    'lashesbrows.browstyling.desc': 'Коррекция, окрашивание, форма',

    // PMU subcategories
    'pmu.title': 'Перманентный макияж',
    'pmu.subtitle': 'Естественная красота каждый день',
    'pmu.brows': 'Пудровые брови',
    'pmu.brows.desc': 'Пудровая техника для естественных бровей',
    'pmu.lips': 'Акварельные губы',
    'pmu.lips.desc': 'Акварель и Вельвет техники',
    'pmu.eyeliner': 'Межресничка',
    'pmu.eyeliner.desc': 'Классическая или интенсивная',
    'pmu.removal': 'Удаление ПМ',
    'pmu.removal.desc': '2-этапная процедура: салон + домашний уход',

    // Laser subcategories
    'laser.title': 'Лазерная эпиляция',
    'laser.subtitle': 'Долговременный результат',
    'laser.triwave': 'Лазерная эпиляция на трёхволновом лазере',
    'laser.triwave.desc': 'Александрит + Диод + Nd:YAG. Для многих типов кожи и волос',
    'laser.areas': 'Зоны обработки',
    'laser.areas.desc': 'Лицо, подмышки, руки, ноги, бикини, спина, живот',

    // Anti-Aging subcategories
    'antiaging.title': 'Anti-Aging и косметология',
    'antiaging.subtitle': 'Для более свежего вида кожи — без инъекций',
    'antiaging.devices': 'Аппаратный Anti-Aging',
    'antiaging.devices.desc': 'RF-лифтинг, световая терапия, биотоки, УЗ',
    'antiaging.body': 'Процедуры для тела',
    'antiaging.body.desc': 'RF-вакуум, кавитация для живота, ягодиц, бёдер',
    'antiaging.facial': 'Чистка лица',
    'antiaging.facial.desc': '90 мин комплекс: очищение, пилинг, маски, дарсонваль',
    'antiaging.phonophoresis': 'Фонофорез',
    'antiaging.phonophoresis.desc': 'Ультразвуковой уход с сыворотками: коллаген, витамины, масла, экзосомы',
    'antiaging.microneedling': 'Микронидлинг',
    'antiaging.microneedling.desc': 'Лицо, шея, декольте, кожа головы',
    'antiaging.darsonval': 'Дарсонваль для волос',
    'antiaging.darsonval.desc': 'Косметический уход за кожей головы с дарсонвалем',
    'antiaging.removal': 'Удаление новообразований',
    'antiaging.removal.desc': 'Папилломы, бородавки (с дерматологом)',

    // Training subcategories
    'training.lashes.title': 'Курс наращивания ресниц',
    'training.lashes.description': 'Теория и практика, сертификат включен',
    'training.pmuremoval.title': 'Курс удаления ПМ',
    'training.pmuremoval.description': 'Теория и практика, сертификат включен',
    'training.business.title': 'Бизнес-консалтинг',
    'training.business.description': 'Пошаговая инструкция по открытию бьюти-бизнеса в Германии',

    // Shop subcategories
    'shop.title': 'Профессиональная косметика RENEW — купить в Мюнхене',
    'shop.subtitle': 'Премиум-продукты для дома и профессионального использования',
    'shop.brands': 'Наши бренды',
    'shop.renew': 'RENEW',
    'shop.renew.desc': 'Bio-Repair продукция для профессионального ухода',
  },
  ua: {
    // Navigation
    'nav.services': 'Послуги',
    'nav.training': 'Навчання',
    'nav.prices': 'Ціни',
    'nav.kosmetik': 'Косметика',
    'nav.about': 'Про мене',
    'nav.portfolio': 'Роботи',
    'nav.reviews': 'Відгуки',
    'nav.faq': 'FAQ',
    'nav.contact': 'Контакти',

    // Hero
    'hero.title': 'Aesthetic Studio München – NATA LUX',
    'hero.subtitle': 'Преміум beauty-студія в Мюнхені – якісні процедури для природної краси',
    'hero.services': 'Lash&Brow · Перманент · Лазер · Anti-Aging · Масажі',
    'hero.subtitle1': 'Сучасна естетика з природними результатами.',
    'hero.subtitle2': 'Консультація включена.',
    'hero.cta.book': 'Записатися',
    'hero.cta.whatsapp': 'Написати в WhatsApp',
    'hero.cta.prices': 'Прайс-лист',

    // Services
    'services.title': 'Наші топ-послуги',
    'services.lashes.title': 'Нарощування вій',
    'services.lashes.desc': 'Шовковисті, стійкі вії за 60–90 хв. Природний ефект.',
    'services.pmu.title': 'Перманентний макіяж',
    'services.pmu.desc': 'Брови, губи, міжвійка. Природний вигляд, тримається 1-3 роки.',
    'services.laser.title': 'Лазерна епіляція',
    'services.laser.desc': 'Александрит/діод. Швидко і комфортно. Довготривалий результат.',
    'services.antiaging.title': 'Anti-Aging',
    'services.antiaging.desc': 'RF, світло, біострум, УЗ. Ліфтинг-ефект без ін\'єкцій.',
    'services.browlamination.title': 'Ламінування брів',
    'services.browlamination.desc': 'Доглянута форма, природний блиск. До 6 тижнів.',
    'services.facial.title': 'Догляд за обличчям',
    'services.facial.desc': 'Глибоке очищення, живлення, зволоження.',

    // About
    'about.title': 'Про наш салон',
    'about.experience': 'Досвід та експертиза',
    'about.experience.desc': 'Сертифіковані спеціалісти з багаторічним досвідом.',
    'about.sterility': 'Стерильність та гігієна',
    'about.sterility.desc': 'Німецькі стандарти чистоти та безпеки.',
    'about.equipment': 'Преміум-обладнання',
    'about.equipment.desc': 'Сучасне німецьке обладнання для якісних результатів.',

    // Training
    'training.title': 'Курси краси в Мюнхені — Вії, PMU та сертифікат',
    'training.subtitle': 'Стань професіоналом в б\'юті-індустрії',
    'training.lashes': 'Курс нарощування вій',
    'training.lashes.desc': 'Повне навчання з нуля. Сертифікат включений.',
    'training.pmu': 'Курс видалення ПМ',
    'training.pmu.desc': 'Дбайливі техніки видалення. Практика.',
    'training.advanced': 'Підвищення кваліфікації',
    'training.advanced.desc': 'Просунуті техніки та нові тренди.',
    'training.consulting': 'Бізнес-консалтинг',
    'training.consulting.desc': 'Відкриття та ведення салону в Німеччині.',
    'training.cta': 'Дізнатися більше',

    // Reviews
    'reviews.title': 'Що кажуть наші клієнти',

    // FAQ
    'faq.title': 'Часті питання',

    // CTA
    'cta.questions': 'Залишились питання?',
    'cta.whatsapp': 'Напишіть в WhatsApp',

    // Footer
    'footer.hours': 'Години роботи',
    'footer.hours.weekdays': 'Пн-Пт: 10:00 - 20:00',
    'footer.hours.saturday': 'Сб: 10:00 - 18:00',
    'footer.hours.sunday': 'Нд: Вихідний',
    'footer.address': 'Elsasser Straße 33, Мюнхен',
    'footer.legal': 'Правова інформація',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Конфіденційність',
    'footer.terms': 'Умови',

    // Contact
    'contact.title': 'Зв\'яжіться з нами',
    'contact.name': 'Ім\'я',
    'contact.email': 'Email',
    'contact.phone': 'Телефон',
    'contact.message': 'Повідомлення',
    'contact.privacy': 'Я приймаю політику конфіденційності',
    'contact.submit': 'Відправити',

    // Common
    'common.book': 'Записатися',
    'common.learnMore': 'Дізнатися більше',
    'common.viewPrices': 'Дивитись ціни',

    // Search
    'search.placeholder': 'Пошук...',
    'search.noResults': 'Нічого не знайдено',
    'search.tryOther': 'Спробуйте інші ключові слова',

    // Service Categories (Main)
    'categories.title': 'Наші послуги',
    'categories.lashesbrows': 'Lash & Brow',
    'categories.lashesbrows.desc': 'Нарощування, ламінування, оформлення брів',
    'categories.pmu': 'Перманентний макіяж',
    'categories.pmu.desc': 'Брови, губи, міжвійка. Природно і довговічно',
    'categories.laser': 'Лазерна епіляція',
    'categories.laser.desc': 'Довготривале видалення волосся сучасними лазерами',
    'categories.antiaging': 'Anti-Aging та косметологія',
    'categories.antiaging.desc': 'Апаратні процедури для обличчя та тіла',
    'categories.massagen': 'Масажі',
    'categories.massagen.desc': 'Апаратні масажі: лімфодренажний, антицелюлітний, бодіформінг',
    'categories.training': 'Навчання',
    'categories.training.desc': 'Професійне навчання в б\'юті-індустрії',
    'categories.shop': 'Магазин косметики',
    'categories.shop.desc': 'Преміум-продукти для дому та професійного використання',

    // Lashes & Brows subcategories
    'lashesbrows.title': 'Lash & Brow',
    'lashesbrows.subtitle': 'Ідеальні вії та брови',
    'lashesbrows.extensions': 'Нарощування вій',
    'lashesbrows.extensions.desc': 'Класика, 2D, 3D, промінці, вигин L, нижні вії',
    'lashesbrows.lashlifting': 'Ламінування вій',
    'lashesbrows.lashlifting.desc': 'Природний вигин і блиск для ваших вій',
    'lashesbrows.browlifting': 'Ламінування брів',
    'lashesbrows.browlifting.desc': 'Доглянута форма до 6 тижнів',
    'lashesbrows.browstyling': 'Оформлення брів',
    'lashesbrows.browstyling.desc': 'Корекція, фарбування, форма',

    // PMU subcategories
    'pmu.title': 'Перманентний макіяж',
    'pmu.subtitle': 'Природна краса щодня',
    'pmu.brows': 'Пудрові брови',
    'pmu.brows.desc': 'Пудрова техніка для природних брів',
    'pmu.lips': 'Акварельні губи',
    'pmu.lips.desc': 'Акварель та Велюр техніки',
    'pmu.eyeliner': 'Міжвійка',
    'pmu.eyeliner.desc': 'Класична або інтенсивна',
    'pmu.removal': 'Видалення ПМ',
    'pmu.removal.desc': '2-етапна процедура: салон + домашній догляд',

    // Laser subcategories
    'laser.title': 'Лазерна епіляція',
    'laser.subtitle': 'Довготривалий результат',
    'laser.triwave': 'Лазерна епіляція на трихвильовому лазері',
    'laser.triwave.desc': 'Александрит + Діод + Nd:YAG. Для багатьох типів шкіри та волосся',
    'laser.areas': 'Зони обробки',
    'laser.areas.desc': 'Обличчя, пахви, руки, ноги, бікіні, спина, живіт',

    // Anti-Aging subcategories
    'antiaging.title': 'Anti-Aging та косметологія',
    'antiaging.subtitle': 'Для свіжішого вигляду шкіри — без ін\'єкцій',
    'antiaging.devices': 'Апаратний Anti-Aging',
    'antiaging.devices.desc': 'RF-ліфтинг, світлова терапія, біострум, УЗ',
    'antiaging.body': 'Процедури для тіла',
    'antiaging.body.desc': 'RF-вакуум, кавітація для живота, сідниць, стегон',
    'antiaging.facial': 'Чистка обличчя',
    'antiaging.facial.desc': '90 хв комплекс: очищення, пілінг, маски, дарсонваль',
    'antiaging.phonophoresis': 'Фонофорез',
    'antiaging.phonophoresis.desc': 'Ультразвуковий догляд із сироватками: колаген, вітаміни, олії, екзосоми',
    'antiaging.microneedling': 'Мікронідлінг',
    'antiaging.microneedling.desc': 'Обличчя, шия, декольте, шкіра голови',
    'antiaging.darsonval': 'Дарсонваль для волосся',
    'antiaging.darsonval.desc': 'Косметичний догляд за шкірою голови з дарсонвалем',
    'antiaging.removal': 'Видалення новоутворень',
    'antiaging.removal.desc': 'Папіломи, бородавки (з дерматологом)',

    // Training subcategories
    'training.lashes.title': 'Курс нарощування вій',
    'training.lashes.description': 'Теорія та практика, сертифікат включений',
    'training.pmuremoval.title': 'Курс видалення ПМ',
    'training.pmuremoval.description': 'Теорія та практика, сертифікат включений',
    'training.business.title': 'Бізнес-консалтинг',
    'training.business.description': 'Покрокова інструкція з відкриття б\'юті-бізнесу в Німеччині',

    // Shop subcategories
    'shop.title': 'Професійна косметика RENEW — купити в Мюнхені',
    'shop.subtitle': 'Преміум-продукти для дому та професійного використання',
    'shop.brands': 'Наші бренди',
    'shop.renew': 'RENEW',
    'shop.renew.desc': 'Bio-Repair продукція для професійного догляду',
  },
};

const PREF_KEY = 'language';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  // The URL decides the language: /ru/... = Russian, /ua/... = Ukrainian, else German.
  // This also holds during static prerendering, so every language gets its own HTML.
  const language = getLangFromPath(pathname);

  // Keep <html lang> in sync (WCAG 3.1.1); the inline script in app/layout.tsx sets it before paint
  useEffect(() => {
    document.documentElement.lang = htmlLang(language);
  }, [language]);

  // Returning visitors who chose RU/UA before: open their language when they land on a German URL
  useEffect(() => {
    if (language !== 'de') return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(PREF_KEY); } catch { /* storage blocked */ }
    if (saved === 'ru' || saved === 'ua') {
      router.replace(localizePath(window.location.pathname, saved) + window.location.search + window.location.hash);
    }
    // only on first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch language = go to the same page under the other language URL
  const setLanguage = useCallback((lang: Language) => {
    try { localStorage.setItem(PREF_KEY, lang); } catch { /* storage blocked */ }
    if (lang === language) return;
    const target = localizePath(stripLang(window.location.pathname), lang);
    router.push(target + window.location.search + window.location.hash);
  }, [language, router]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.de] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
