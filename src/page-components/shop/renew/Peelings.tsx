'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Peelings = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "cream-peeling-gommage",
      name: "Cream Peeling Gommage",
      description: language === 'de'
        ? "Cremiges Gommage-Peeling für sanfte Hauterneuerung. Mechanisches Peeling mit feinen Partikeln, das abgestorbene Hautzellen entfernt und die Haut glättet. Für alle Hauttypen geeignet."
        : language === 'ru'
        ? "Кремовый гоммаж-пилинг для мягкого обновления кожи. Механический пилинг с мелкими частицами, удаляет омертвевшие клетки и разглаживает кожу. Подходит для всех типов кожи."
        : "Кремовий гомаж-пілінг для м'якого оновлення шкіри. Механічний пілінг з дрібними частинками, видаляє омертвілі клітини та розгладжує шкіру. Підходить для всіх типів шкіри.",
      image: "/Renew/renew-peeling-produkt-1.jpeg",
      hoverImage: "/Renew/renew-peeling-produkt-1-detail.jpeg",
      variants: [{ volume: "70ml" }, { volume: "250ml" }]
    },
    {
      id: "azelaic-acid-peeling",
      name: "Azelaic Acid Peeling",
      description: language === 'de'
        ? "Peeling mit 15% Azelainsäure. Wirksam gegen Pigmentierung, Akne und Rosazea. Antibakteriell und entzündungshemmend, verfeinert die Hautstruktur."
        : language === 'ru'
        ? "Пилинг с 15% азелаиновой кислотой. Эффективен против пигментации, акне и розацеа. Антибактериальный и противовоспалительный, улучшает текстуру кожи."
        : "Пілінг з 15% азелаїновою кислотою. Ефективний проти пігментації, акне та розацеа. Антибактеріальний та протизапальний, покращує текстуру шкіри.",
      image: "/Renew/renew-peeling-produkt-2.jpeg",
      variants: [{ volume: "150ml" }]
    },
    {
      id: "aha-bha-peeling",
      name: "AHA & BHA Peeling",
      description: language === 'de'
        ? "Kombiniertes Säurepeeling mit Glykolsäure und Salicylsäure. Tiefe Hauterneuerung, Porenreinigung und Verfeinerung der Hautstruktur in einem Produkt."
        : language === 'ru'
        ? "Комбинированный кислотный пилинг с гликолевой и салициловой кислотами. Глубокое обновление кожи, очищение пор и улучшение текстуры в одном продукте."
        : "Комбінований кислотний пілінг з гліколевою та саліциловою кислотами. Глибоке оновлення шкіри, очищення пор та покращення текстури в одному продукті.",
      image: "/Renew/renew-peeling-produkt-3.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "aha-peeling",
      name: "AHA Peeling",
      description: language === 'de'
        ? "Fruchtsäurepeeling mit Glykolsäure. Glättet die Haut, verbessert die Textur und verleiht Ausstrahlung. Ideal bei fahlem Teint und feinen Linien."
        : language === 'ru'
        ? "Фруктовый кислотный пилинг с гликолевой кислотой. Разглаживает кожу, улучшает текстуру и придает сияние. Идеально при тусклом цвете лица и мелких морщинках."
        : "Фруктовий кислотний пілінг з гліколевою кислотою. Розгладжує шкіру, покращує текстуру та надає сяйво. Ідеально при тьмяному кольорі обличчя та дрібних зморшках.",
      image: "/Renew/renew-peeling-produkt-4.jpeg",
      hoverImage: "/Renew/renew-peeling-produkt-4-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "aha-refreshing-exfoliator",
      name: "AHA Refreshing Exfoliator",
      description: language === 'de'
        ? "Erfrischendes AHA-Peeling für die tägliche Anwendung. Milde Konzentration für kontinuierliche Hauterneuerung ohne Irritation."
        : language === 'ru'
        ? "Освежающий AHA-эксфолиант для ежедневного применения. Мягкая концентрация для постоянного обновления кожи без раздражения."
        : "Освіжальний AHA-ексфоліант для щоденного застосування. М'яка концентрація для постійного оновлення шкіри без подразнення.",
      image: "/Renew/renew-peeling-produkt-5.jpeg",
      hoverImage: "/Renew/renew-peeling-produkt-5-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "intensive-repair-peel",
      name: "Intensive Repair Peel",
      description: language === 'de'
        ? "Intensives Reparatur-Peeling für beschädigte und sonnengeschädigte Haut. Regeneriert, glättet Narben und verbessert den Gesamtteint."
        : language === 'ru'
        ? "Интенсивный восстанавливающий пилинг для поврежденной и фотоповрежденной кожи. Регенерирует, разглаживает рубцы и улучшает общий тон."
        : "Інтенсивний відновлювальний пілінг для пошкодженої та фотопошкодженої шкіри. Регенерує, розгладжує рубці та покращує загальний тон.",
      image: "/Renew/renew-peeling-produkt-6.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "enzyme-exfoliator",
      name: "Enzyme Exfoliator",
      description: language === 'de'
        ? "Sanftes Enzympeeling mit Papain und Bromelain. Ideal für empfindliche Haut, löst abgestorbene Zellen ohne mechanische Reibung oder Säuren."
        : language === 'ru'
        ? "Мягкий энзимный пилинг с папаином и бромелаином. Идеален для чувствительной кожи, растворяет омертвевшие клетки без механического трения или кислот."
        : "М'який ензимний пілінг з папаїном та бромелаїном. Ідеальний для чутливої шкіри, розчиняє омертвілі клітини без механічного тертя або кислот.",
      image: "/Renew/renew-peeling-produkt-7.jpeg",
      hoverImage: "/Renew/renew-peeling-produkt-7-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "pro-glow-foaming-peeling",
      name: "Pro Glow Foaming Peeling",
      description: language === 'de'
        ? "Schäumendes Peeling für professionellen Glow. Sofortige Ausstrahlung durch Kombination von Säuren und Sauerstoff-Technologie."
        : language === 'ru'
        ? "Пенящийся пилинг для профессионального сияния. Мгновенный эффект благодаря комбинации кислот и кислородной технологии."
        : "Пінистий пілінг для професійного сяйва. Миттєвий ефект завдяки комбінації кислот та кисневої технології.",
      image: "/Renew/renew-peeling-produkt-8.webp",
      variants: [{ volume: "150ml" }]
    },
    {
      id: "bioenzyme-therapy",
      name: "Bioenzyme Therapy",
      description: language === 'de'
        ? "Bioenzym-Therapie mit Probiotika. Stärkt die Hautbarriere, erneuert sanft und fördert ein gesundes Hautmikrobiom."
        : language === 'ru'
        ? "Биоэнзимная терапия с пробиотиками. Укрепляет кожный барьер, мягко обновляет и способствует здоровому микробиому кожи."
        : "Біоензимна терапія з пробіотиками. Зміцнює шкірний бар'єр, м'яко оновлює та сприяє здоровому мікробіому шкіри.",
      image: "/Renew/renew-peeling-produkt-9.webp",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "redness-gentle-peel",
      name: "Redness Gentle Peel",
      description: language === 'de'
        ? "Sanftes Peeling speziell für empfindliche Haut mit Rötungen und Couperose. Enthält beruhigende Wirkstoffe und milde Fruchtsäuren für schonende Hauterneuerung."
        : language === 'ru'
        ? "Мягкий пилинг специально для чувствительной кожи с покраснениями и куперозом. Содержит успокаивающие компоненты и мягкие фруктовые кислоты для бережного обновления кожи."
        : "М'який пілінг спеціально для чутливої шкіри з почервоніннями та куперозом. Містить заспокійливі компоненти та м'які фруктові кислоти для дбайливого оновлення шкіри.",
      image: "/Renew/renew-peeling-produkt-10.jpg",
      variants: [{ volume: "50ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Peelings" products={products.map(p => ({ name: p.name, image: p.image }))} />
      <div className="fixed inset-0 z-0">
        <Image
          src="/renew-kosmetik-shop-hintergrund.webp"
          alt="Background"
          fill
          priority
          quality={75}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <Link to="/shop" className="text-brand-rose hover:text-brand-espresso transition-colors mb-4 inline-block">
              ← {language === 'de' ? "Zurück zum Shop" : language === 'ru' ? "Назад в магазин" : "Назад до магазину"}
            </Link>
            <h1 className="text-4xl md:text-5xl font-heading font-semibold text-brand-espresso mb-4">
              {language === 'de' ? "Peelings & Erneuerung" : language === 'ru' ? "Пилинги и обновление" : "Пілінги та оновлення"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Professionelle Peelings für alle Hautbedürfnisse: von sanften Enzympeelings für empfindliche Haut bis zu intensiven Säurepeelings für tiefe Hauterneuerung. Mit AHA, BHA, Azelainsäure und Bioenzym-Technologie für strahlende, erneuerte Haut."
                : language === 'ru'
                ? "Профессиональные пилинги для всех потребностей кожи: от мягких энзимных пилингов для чувствительной кожи до интенсивных кислотных пилингов для глубокого обновления. С AHA, BHA, азелаиновой кислотой и биоэнзимной технологией для сияющей обновленной кожи."
                : "Професійні пілінги для всіх потреб шкіри: від м'яких ензимних пілінгів для чутливої шкіри до інтенсивних кислотних пілінгів для глибокого оновлення. З AHA, BHA, азелаїновою кислотою та біоензимною технологією для сяючої оновленої шкіри."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                hoverImage={product.hoverImage}
                name={product.name}
                delay={index * 100}
              >
                <h3 className="text-xl font-heading font-semibold text-brand-espresso mb-2">
                  {product.name}
                </h3>
                <p className="text-brand-coffee/70 mb-4 text-sm leading-relaxed">
                  {product.description}
                </p>
                <div className="space-y-1">
                  {product.variants.map((variant, idx) => (
                    <p key={idx} className="text-sm text-brand-coffee/60">
                      {variant.volume}
                    </p>
                  ))}
                </div>
              </ProductCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Peelings;
