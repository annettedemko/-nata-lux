'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const AntiAge = () => {
  const { language } = useLanguage();

  const products = [
    // Anti Age Line
    {
      id: "anti-aging-firming-mask",
      name: language === 'de' ? "Anti-Aging Straffende Maske" : language === 'ru' ? "Антивозрастная укрепляющая маска" : "Антивікова зміцнювальна маска",
      line: "Anti Age",
      description: language === 'de'
        ? "Straffende Maske mit Kollagen und Elastin. Für ein sofort frischer und straffer wirkendes Hautbild und intensive Feuchtigkeitsversorgung. Ideal vor besonderen Anlässen."
        : language === 'ru' ? "Укрепляющая маска с коллагеном и эластином. Для сразу более свежего и подтянутого вида кожи и интенсивного увлажнения. Идеально перед особыми мероприятиями."
        : "Зміцнювальна маска з колагеном та еластином. Для одразу свіжішого та підтягнутішого вигляду шкіри та інтенсивного зволоження. Ідеально перед особливими заходами.",
      image: "/Renew/renew-anti-age-produkt-1.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-1-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
    {
      id: "intense-skin-revitalizer",
      name: "Intense Skin Revitalizer",
      line: "Anti Age",
      description: language === 'de'
        ? "Intensivserum mit Stammzellen-Extrakt. Intensivpflege für ein frischer und jünger wirkendes Hautbild. Bei regelmäßiger Anwendung wirkt die Haut glatter und vitaler."
        : language === 'ru' ? "Интенсивная сыворотка с экстрактом стволовых клеток. Интенсивный уход для более свежего и молодого вида кожи. При регулярном применении кожа выглядит более гладкой и сияющей."
        : "Інтенсивна сироватка з екстрактом стовбурових клітин. Інтенсивний догляд для свіжішого та молодшого вигляду шкіри. При регулярному застосуванні шкіра виглядає гладкішою та сяйливішою.",
      image: "/Renew/renew-anti-age-produkt-2.webp",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "restoring-eye-cream",
      name: language === 'de' ? "Revitalisierende Augencreme" : language === 'ru' ? "Ревитализирующий крем для глаз" : "Ревіталізувальний крем для очей",
      line: "Anti Age",
      description: language === 'de'
        ? "Pflegende Augencreme mit Peptiden. Kann Fältchen weniger sichtbar machen, pflegt die empfindliche Augenpartie und lässt sie weniger müde wirken."
        : language === 'ru' ? "Ухаживающий крем для глаз с пептидами. Может сделать морщинки менее заметными, ухаживает за нежной кожей вокруг глаз и придает взгляду менее усталый вид."
        : "Доглядовий крем для очей з пептидами. Може зробити зморшки менш помітними, доглядає за ніжною шкірою навколо очей та надає погляду менш втомленого вигляду.",
      image: "/Renew/renew-anti-age-produkt-3.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-3-detail.jpeg",
      variants: [{ volume: "30ml" }, { volume: "250ml" }]
    },
    {
      id: "aqua-vital-cream",
      name: "Aqua Vital Revitalizing Cream",
      line: "Anti Age",
      description: language === 'de'
        ? "Revitalisierende Creme mit Hyaluronsäure. Spendet intensiv Feuchtigkeit, lässt Fältchen optisch aufgepolstert wirken und verleiht der Haut ein vitales Aussehen."
        : language === 'ru' ? "Ревитализирующий крем с гиалуроновой кислотой. Интенсивно увлажняет, визуально делает морщинки менее заметными и придает коже свежий, сияющий вид."
        : "Ревіталізувальний крем з гіалуроновою кислотою. Інтенсивно зволожує, візуально робить зморшки менш помітними та надає шкірі свіжого, сяйливого вигляду.",
      image: "/Renew/renew-anti-age-produkt-4.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-4-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
    {
      id: "energy-refill-cream",
      name: "Energy Refill Anti Aging Cream",
      line: "Anti Age",
      description: language === 'de'
        ? "Energiespendende Creme mit Coenzym Q10. Lässt müde wirkende Haut belebt aussehen, hilft, sie vor freien Radikalen aus der Umwelt zu schützen, und verleiht ihr frische Ausstrahlung."
        : language === 'ru' ? "Энергетический крем с коэнзимом Q10. Придает уставшей на вид коже бодрый вид, помогает защитить ее от свободных радикалов из окружающей среды и дарит свежее сияние."
        : "Енергетичний крем з коензимом Q10. Надає втомленій на вигляд шкірі бадьорого вигляду, допомагає захистити її від вільних радикалів з навколишнього середовища та дарує свіже сяйво.",
      image: "/Renew/renew-anti-age-produkt-5.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-5-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Anti Age" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Anti Age
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Pflege für ein frischer wirkendes Hautbild bei ersten sichtbaren Zeichen der Hautalterung 35+. Mit Kollagen, Elastin, Stammzellen-Extrakt und Coenzym Q10."
                : language === 'ru' ? "Уход для более свежего вида кожи при первых видимых признаках старения 35+. С коллагеном, эластином, экстрактом стволовых клеток и коэнзимом Q10."
                : "Догляд для свіжішого вигляду шкіри при перших видимих ознаках старіння 35+. З колагеном, еластином, екстрактом стовбурових клітин та коензимом Q10."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                hoverImage={product.hoverImage}
                name={product.name}
                delay={index * 50}
              >
                <span className="text-xs font-medium text-brand-rose uppercase tracking-wider">
                  {product.line}
                </span>
                <h3 className="text-xl font-heading font-semibold text-brand-espresso mb-2 mt-1">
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

export default AntiAge;
