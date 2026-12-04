'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Masks = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "gentle-mask-passiflora",
      name: "Gentle Mask Passiflora",
      description: language === 'de'
        ? "Beruhigende Maske mit Passionsblume und Aloe Vera. Ideal für empfindliche Haut. Beruhigt gerötet und gereizt wirkende Haut, spendet Feuchtigkeit und sorgt für ein angenehmes Hautgefühl."
        : language === 'ru'
        ? "Успокаивающая маска с пассифлорой и алоэ вера. Идеально для чувствительной кожи. Успокаивает кожу, склонную к покраснению и раздражению, увлажняет и дарит ощущение комфорта."
        : "Заспокійлива маска з пасифлорою та алое вера. Ідеально для чутливої шкіри. Заспокоює шкіру, схильну до почервоніння та подразнення, зволожує та дарує відчуття комфорту.",
      image: "/Renew/renew-maske-produkt-1.png",
      hoverImage: "/Renew/renew-maske-produkt-1-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "70ml" }]
    },
    {
      id: "purifying-mask",
      name: language === 'de' ? "Reinigende Maske" : language === 'ru' ? "Очищающая маска" : "Очищувальна маска",
      description: language === 'de'
        ? "Gründlich reinigende Maske mit Kaolin und grünem Tee. Nimmt überschüssigen Talg auf und lässt die Poren feiner erscheinen. Für ein klarer wirkendes, mattes Hautbild."
        : language === 'ru'
        ? "Тщательно очищающая маска с каолином и зеленым чаем. Впитывает излишки кожного сала и делает поры визуально менее заметными. Для чистого на вид, матового цвета лица."
        : "Ретельно очищувальна маска з каоліном та зеленим чаєм. Вбирає надлишок шкірного сала та робить пори візуально менш помітними. Для чистого на вигляд, матового кольору обличчя.",
      image: "/Renew/renew-maske-produkt-2.png",
      hoverImage: "/Renew/renew-maske-produkt-2-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "70ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Masks" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Masken & Intensivpflege" : language === 'ru' ? "Маски и интенсивный уход" : "Маски та інтенсивний догляд"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Intensive Gesichtsmasken für gezielte Hautpflege. Beruhigende Masken mit Passionsblume für empfindliche Haut und gründlich reinigende Masken mit Kaolin für ein verfeinert wirkendes Hautbild. Professionelle Pflege für zu Hause."
                : language === 'ru'
                ? "Интенсивные маски для лица для целевого ухода за кожей. Успокаивающие маски с пассифлорой для чувствительной кожи и тщательно очищающие маски с каолином для визуально более гладкой кожи. Профессиональный уход в домашних условиях."
                : "Інтенсивні маски для обличчя для цільового догляду за шкірою. Заспокійливі маски з пасифлорою для чутливої шкіри та ретельно очищувальні маски з каоліном для візуально гладшої шкіри. Професійний догляд у домашніх умовах."}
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

export default Masks;
