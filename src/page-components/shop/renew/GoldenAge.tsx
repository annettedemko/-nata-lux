'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const GoldenAge = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "massage-multivitamin-serum",
      name: "Massage Multivitamin Serum",
      description: language === 'de'
        ? "Reichhaltiges Massageserum mit Vitaminen A, C, E. Pflegt die Haut während der Massage und sorgt für ein frisch und rosig wirkendes Hautbild. Ideal für Anti-Aging Gesichtsmassagen."
        : language === 'ru'
        ? "Богатая массажная сыворотка с витаминами A, C, E. Питает кожу во время массажа и придает ей свежий, отдохнувший вид. Идеально для антивозрастного массажа лица."
        : "Багата масажна сироватка з вітамінами A, C, E. Живить шкіру під час масажу та надає їй свіжого, відпочилого вигляду. Ідеально для антивікового масажу обличчя.",
      image: "/Renew/renew-anti-aging-produkt-1.jpeg",
      variants: [{ volume: "100ml" }]
    },
    {
      id: "multivitamin-serum",
      name: "Multivitamin Serum",
      description: language === 'de'
        ? "Konzentriertes Anti-Aging Serum mit Multivitaminkomplex. Wirkt optisch straffend, kann Fältchen weniger sichtbar machen und lässt die Haut elastischer wirken. Für reife Haut 50+."
        : language === 'ru'
        ? "Концентрированная антивозрастная сыворотка с мультивитаминным комплексом. Визуально подтягивает, может сделать морщинки менее заметными и придает коже более упругий вид. Для зрелой кожи 50+."
        : "Концентрована антивікова сироватка з мультивітамінним комплексом. Візуально підтягує, може зробити зморшки менш помітними та надає шкірі пружнішого вигляду. Для зрілої шкіри 50+.",
      image: "/Renew/renew-anti-aging-produkt-2.png",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "eye-contour-cream-golden",
      name: language === 'de' ? "Augenkonturcreme" : language === 'ru' ? "Крем для контура глаз" : "Крем для контуру очей",
      description: language === 'de'
        ? "Spezielle Augenpflege mit Peptiden und Hyaluronsäure. Lässt die Augenpartie frischer und weniger geschwollen wirken, kann Augenschatten und Krähenfüße optisch mildern. Pflegt die empfindliche Augenpartie für ein straffer wirkendes Aussehen."
        : language === 'ru'
        ? "Специальный уход за глазами с пептидами и гиалуроновой кислотой. Придает зоне вокруг глаз более свежий и отдохнувший вид, может визуально смягчить темные круги и гусиные лапки. Ухаживает за нежной кожей вокруг глаз для более подтянутого вида."
        : "Спеціальний догляд за очима з пептидами та гіалуроновою кислотою. Надає зоні навколо очей свіжішого та відпочилого вигляду, може візуально пом'якшити темні кола та гусячі лапки. Доглядає за ніжною шкірою навколо очей для підтягнутішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-3.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-3-detail.jpeg",
      variants: [
        { volume: "30ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "night-active-cream",
      name: language === 'de' ? "Nachtaktive Creme" : language === 'ru' ? "Ночной активный крем" : "Нічний активний крем",
      description: language === 'de'
        ? "Intensive Nachtcreme mit Retinol und Kollagen. Pflegt die Haut intensiv über Nacht, kann Fältchen weniger sichtbar machen und sorgt für ein feiner und glatter wirkendes Hautbild."
        : language === 'ru'
        ? "Интенсивный ночной крем с ретинолом и коллагеном. Интенсивно ухаживает за кожей ночью, может сделать морщинки менее заметными и придает коже более гладкий, ровный вид."
        : "Інтенсивний нічний крем з ретинолом та колагеном. Інтенсивно доглядає за шкірою вночі, може зробити зморшки менш помітними та надає шкірі гладкішого, рівнішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-4.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-4-detail.jpeg",
      variants: [
        { volume: "50ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "lifting-moisturizing-cream",
      name: language === 'de' ? "Lifting Feuchtigkeitscreme" : language === 'ru' ? "Лифтинг увлажняющий крем" : "Ліфтинг зволожувальний крем",
      description: language === 'de'
        ? "Tagescreme für ein sofort frischer und praller wirkendes Hautbild. Spendet Feuchtigkeit, wirkt optisch straffend auf die Gesichtskonturen und hilft, die Haut vor Umwelteinflüssen zu schützen."
        : language === 'ru'
        ? "Дневной крем для сразу более свежего и упругого вида кожи. Увлажняет, визуально подтягивает контуры лица и помогает защитить кожу от воздействия окружающей среды."
        : "Денний крем для одразу свіжішого та пружнішого вигляду шкіри. Зволожує, візуально підтягує контури обличчя та допомагає захистити шкіру від впливу навколишнього середовища.",
      image: "/Renew/renew-anti-aging-produkt-5.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-5-detail.jpeg",
      variants: [
        { volume: "50ml" },
        { volume: "250ml" }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Golden Age" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Golden Age
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Premium Anti-Aging Linie für reife Haut 50+. Mit Gold, Peptiden und Multivitaminkomplex für ein jünger, straffer und frischer wirkendes Hautbild."
                : language === 'ru'
                ? "Премиум антивозрастная линия для зрелой кожи 50+. С золотом, пептидами и мультивитаминным комплексом для более молодого, подтянутого и свежего вида кожи."
                : "Преміум антивікова лінія для зрілої шкіри 50+. Із золотом, пептидами та мультивітамінним комплексом для молодшого, підтягнутішого та свіжішого вигляду шкіри."}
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

export default GoldenAge;
