'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const SensitiveSkin = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "redness-concentrate",
      name: language === 'de' ? "Konzentrat für gerötete Haut" : language === 'ru' ? "Концентрат для кожи, склонной к покраснениям" : "Концентрат для шкіри, схильної до почервонінь",
      description: language === 'de'
        ? "Konzentrat mit Vitamin K und Arnika für empfindliche, zu Rötungen neigende Haut. Pflegt und beruhigt die Haut und kann bei regelmäßiger Anwendung Rötungen optisch mildern. Für ein ebenmäßiger wirkendes Hautbild."
        : language === 'ru' ? "Концентрат с витамином К и арникой для чувствительной кожи, склонной к покраснениям. Ухаживает за кожей, успокаивает её и при регулярном применении может визуально смягчать покраснения. Для более ровного вида кожи."
        : "Концентрат з вітаміном К та арнікою для чутливої шкіри, схильної до почервонінь. Доглядає за шкірою, заспокоює її та при регулярному застосуванні може візуально пом'якшувати почервоніння. Для рівнішого вигляду шкіри.",
      image: "/Renew/renew-sensitive-skin-produkt-1.png",
      hoverImage: "/Renew/renew-sensitive-skin-produkt-1-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "redness-gentle-peel",
      name: language === 'de' ? "Sanftes Peeling für empfindliche Haut" : language === 'ru' ? "Мягкий пилинг для чувствительной кожи" : "М'який пілінг для чутливої шкіри",
      description: language === 'de'
        ? "Extra sanftes Peeling speziell für empfindliche, zu Rötungen neigende Haut. Mit beruhigenden Inhaltsstoffen wie Bisabolol und Allantoin. Peelt schonend und lässt die Haut glatter wirken."
        : language === 'ru' ? "Экстра мягкий пилинг специально для чувствительной кожи, склонной к покраснениям. С успокаивающими компонентами: бисабололом и аллантоином. Бережно отшелушивает и делает кожу визуально более гладкой."
        : "Екстра м'який пілінг спеціально для чутливої шкіри, схильної до почервонінь. Із заспокійливими компонентами: бісабололом та алантоїном. Дбайливо відлущує та робить шкіру візуально гладшою.",
      image: "/Renew/renew-peeling-produkt-10.jpg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "redness-balm",
      name: language === 'de' ? "Beruhigender Balsam" : language === 'ru' ? "Успокаивающий бальзам" : "Заспокійливий бальзам",
      description: language === 'de'
        ? "Beruhigender Balsam mit Centella Asiatica für gerötet und gereizt wirkende Haut. Beruhigt, pflegt die Hautbarriere und sorgt bei regelmäßiger Anwendung für ein angenehmeres Hautgefühl."
        : language === 'ru' ? "Успокаивающий бальзам с центеллой азиатской для кожи, склонной к покраснению и раздражению. Успокаивает, ухаживает за кожным барьером и при регулярном применении дарит ощущение комфорта."
        : "Заспокійливий бальзам з центелою азіатською для шкіри, схильної до почервоніння та подразнення. Заспокоює, доглядає за шкірним бар'єром та при регулярному застосуванні дарує відчуття комфорту.",
      image: "/Renew/renew-sensitive-skin-produkt-3.webp",
      hoverImage: "/Renew/renew-sensitive-skin-produkt-3-detail.webp",
      hoverFitContain: true,
      variants: [{ volume: "50ml" }]
    },
    {
      id: "redness-mask",
      name: language === 'de' ? "Beruhigende Maske für gerötete Haut" : language === 'ru' ? "Успокаивающая маска для кожи, склонной к покраснениям" : "Заспокійлива маска для шкіри, схильної до почервонінь",
      description: language === 'de'
        ? "Kühlende Maske mit Aloe und Kamille. Beruhigt gerötet wirkende, beanspruchte Haut, auch nach dem Sonnenbad. Spendet Feuchtigkeit und mildert das Spannungsgefühl."
        : language === 'ru' ? "Охлаждающая маска с алоэ и ромашкой. Успокаивает кожу, склонную к покраснению, в том числе после пребывания на солнце. Увлажняет и смягчает чувство стянутости."
        : "Охолоджувальна маска з алое та ромашкою. Заспокоює шкіру, схильну до почервоніння, зокрема після перебування на сонці. Зволожує та пом'якшує відчуття стягнутості.",
      image: "/Renew/renew-sensitive-skin-produkt-4.png",
      hoverImage: "/Renew/renew-sensitive-skin-produkt-4-detail.jpeg",
      variants: [{ volume: "70ml" }, { volume: "250ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Sensitive Skin" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Empfindliche & gerötete Haut" : language === 'ru' ? "Чувствительная и склонная к покраснению кожа" : "Чутлива та схильна до почервоніння шкіра"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Spezialisierte Pflege für empfindliche Haut, die zu Rötungen neigt. Mit beruhigenden Inhaltsstoffen wie Vitamin K, Centella Asiatica und Kamille. Pflegt die Haut, kann Rötungen optisch mildern und beruhigt gereizt wirkende Haut."
                : language === 'ru' ? "Специализированный уход для чувствительной кожи, склонной к покраснениям. С успокаивающими компонентами: витамином К, центеллой азиатской и ромашкой. Ухаживает за кожей, может визуально смягчать покраснения и успокаивает кожу, склонную к раздражению."
                : "Спеціалізований догляд для чутливої шкіри, схильної до почервонінь. Із заспокійливими компонентами: вітаміном К, центелою азіатською та ромашкою. Доглядає за шкірою, може візуально пом'якшувати почервоніння та заспокоює шкіру, схильну до подразнення."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                hoverImage={product.hoverImage}
                name={product.name}
                fitContain={(product as { fitContain?: boolean }).fitContain}
                hoverFitContain={product.hoverFitContain}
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

export default SensitiveSkin;
