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
        ? "Peeling mit 15% Azelainsäure für zu Unreinheiten neigende Haut und einen ungleichmäßig wirkenden Teint. Beruhigt gerötet wirkende Haut, verfeinert die Hautstruktur und sorgt für ein ebenmäßiger wirkendes Hautbild."
        : language === 'ru'
        ? "Пилинг с 15% азелаиновой кислотой для кожи, склонной к несовершенствам, и неровного тона. Успокаивает кожу, склонную к покраснениям, улучшает текстуру и делает тон кожи более ровным на вид."
        : "Пілінг з 15% азелаїновою кислотою для шкіри, схильної до недосконалостей, та нерівного тону. Заспокоює шкіру, схильну до почервонінь, покращує текстуру та робить тон шкіри рівнішим на вигляд.",
      image: "/Renew/renew-peeling-produkt-2.jpeg",
      variants: [{ volume: "150ml" }]
    },
    {
      id: "aha-bha-peeling",
      name: "AHA & BHA Peeling",
      description: language === 'de'
        ? "Kombiniertes Säurepeeling mit Glykolsäure und Salicylsäure. Gründliche Exfoliation, Porenreinigung und eine feiner wirkende Hautstruktur in einem Produkt."
        : language === 'ru'
        ? "Комбинированный кислотный пилинг с гликолевой и салициловой кислотами. Интенсивное отшелушивание, очищение пор и более гладкая на вид текстура кожи в одном продукте."
        : "Комбінований кислотний пілінг з гліколевою та саліциловою кислотами. Інтенсивне відлущення, очищення пор і більш гладка на вигляд текстура шкіри в одному продукті.",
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
        ? "Erfrischendes AHA-Peeling für die tägliche Anwendung. Milde Konzentration für eine schonende, regelmäßige Erneuerung der Hautoberfläche."
        : language === 'ru'
        ? "Освежающий AHA-эксфолиант для ежедневного применения. Мягкая концентрация для бережного регулярного обновления поверхности кожи."
        : "Освіжальний AHA-ексфоліант для щоденного застосування. М'яка концентрація для дбайливого регулярного оновлення поверхні шкіри.",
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
        ? "Intensives Peeling für beanspruchte, sonnengestresste Haut. Glättet die Hautoberfläche, lässt Unebenheiten weniger sichtbar wirken und sorgt für einen ebenmäßiger wirkenden Teint."
        : language === 'ru'
        ? "Интенсивный пилинг для ослабленной кожи, подвергавшейся воздействию солнца. Разглаживает поверхность кожи, делает неровности менее заметными и придает цвету лица более ровный вид."
        : "Інтенсивний пілінг для ослабленої шкіри, що зазнала впливу сонця. Розгладжує поверхню шкіри, робить нерівності менш помітними та надає кольору обличчя рівнішого вигляду.",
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
        ? "Schäumendes Peeling für professionellen Glow. Für einen frisch und strahlend wirkenden Teint durch die Kombination von Säuren und Sauerstoff-Technologie."
        : language === 'ru'
        ? "Пенящийся пилинг для профессионального сияния. Придает коже свежий, сияющий вид благодаря комбинации кислот и кислородной технологии."
        : "Пінистий пілінг для професійного сяйва. Надає шкірі свіжого, сяючого вигляду завдяки комбінації кислот та кисневої технології.",
      image: "/Renew/renew-peeling-produkt-8.webp",
      variants: [{ volume: "150ml" }]
    },
    {
      id: "bioenzyme-therapy",
      name: "Bioenzyme Therapy",
      description: language === 'de'
        ? "Bioenzym-Peeling-Pflege mit Probiotika. Pflegt die Hautbarriere, löst sanft abgestorbene Hautschüppchen und sorgt für ein ausgeglichen wirkendes Hautbild."
        : language === 'ru'
        ? "Биоэнзимный пилинг-уход с пробиотиками. Ухаживает за кожным барьером, мягко отшелушивает ороговевшие частички и придает коже сбалансированный вид."
        : "Біоензимний пілінг-догляд із пробіотиками. Доглядає за шкірним бар'єром, м'яко відлущує зроговілі частинки та надає шкірі збалансованого вигляду.",
      image: "/Renew/renew-peeling-produkt-9.webp",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "redness-gentle-peel",
      name: "Redness Gentle Peel",
      description: language === 'de'
        ? "Sanftes Peeling speziell für empfindliche, zu Rötungen neigende Haut. Enthält beruhigende Wirkstoffe und milde Fruchtsäuren für eine schonende Erneuerung der Hautoberfläche."
        : language === 'ru'
        ? "Мягкий пилинг специально для чувствительной кожи, склонной к покраснениям. Содержит успокаивающие компоненты и мягкие фруктовые кислоты для бережного обновления поверхности кожи."
        : "М'який пілінг спеціально для чутливої шкіри, схильної до почервонінь. Містить заспокійливі компоненти та м'які фруктові кислоти для дбайливого оновлення поверхні шкіри.",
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
                ? "Professionelle Peelings für alle Hautbedürfnisse: von sanften Enzympeelings für empfindliche Haut bis zu intensiven Säurepeelings für eine gründliche Exfoliation. Mit AHA, BHA, Azelainsäure und Bioenzym-Technologie für eine strahlend frisch wirkende Haut."
                : language === 'ru'
                ? "Профессиональные пилинги для всех потребностей кожи: от мягких энзимных пилингов для чувствительной кожи до интенсивных кислотных пилингов для глубокого отшелушивания. С AHA, BHA, азелаиновой кислотой и биоэнзимной технологией для сияющего, свежего вида кожи."
                : "Професійні пілінги для всіх потреб шкіри: від м'яких ензимних пілінгів для чутливої шкіри до інтенсивних кислотних пілінгів для глибокого відлущення. З AHA, BHA, азелаїновою кислотою та біоензимною технологією для сяючого, свіжого вигляду шкіри."}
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
