'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const SunProtection = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "sunscreen-spf30-demi-makeup",
      name: "Sunscreen SPF-30 Demi Make-Up",
      description: language === 'de'
        ? "Getönter Sonnenschutz mit SPF 30. Gleicht den Teint optisch aus, bietet hohen Schutz vor UVA- und UVB-Strahlung und verleiht einen natürlichen, gepflegten Look. Ideal als Make-up-Basis."
        : language === 'ru' ? "Тонирующий солнцезащитный крем с SPF 30. Визуально выравнивает тон кожи, обеспечивает высокую защиту от UVA- и UVB-излучения и придает естественный ухоженный вид. Идеально как основа под макияж."
        : "Тонувальний сонцезахисний крем з SPF 30. Візуально вирівнює тон шкіри, забезпечує високий захист від UVA- та UVB-випромінювання і надає природного доглянутого вигляду. Ідеально як основа під макіяж.",
      image: "/Renew/renew-sonnenschutz-produkt-1.jpeg",
      variants: [{ volume: "80ml" }]
    },
    {
      id: "sunscreen-spf50",
      name: "Sunscreen SPF-50",
      description: language === 'de'
        ? "Hoher Schutz vor UVA- und UVB-Strahlung mit SPF 50, geeignet für empfindliche Haut und intensive Sonneneinstrahlung. Leichte Textur, laut Hersteller wasserfest und nicht komedogen. Hilft, das Risiko lichtbedingter Hautalterung zu verringern."
        : language === 'ru' ? "Высокая защита от UVA- и UVB-излучения с SPF 50, подходит для чувствительной кожи и интенсивного солнечного излучения. Легкая текстура, по данным производителя водостойкий и некомедогенный. Помогает снизить риск фотостарения кожи."
        : "Високий захист від UVA- та UVB-випромінювання з SPF 50, підходить для чутливої шкіри та інтенсивного сонячного випромінювання. Легка текстура, за даними виробника водостійкий та некомедогенний. Допомагає знизити ризик фотостаріння шкіри.",
      image: "/Renew/renew-sonnenschutz-produkt-2.jpeg",
      variants: [{ volume: "80ml" }]
    },
    {
      id: "sunscreen-spf30",
      name: "Sunscreen SPF-30",
      description: language === 'de'
        ? "Leichter täglicher Sonnenschutz mit SPF 30. Zieht schnell ein, hinterlässt keinen weißen Film und eignet sich für alle Hauttypen. Für den täglichen Schutz vor UV-Strahlung."
        : language === 'ru' ? "Легкий ежедневный солнцезащитный крем с SPF 30. Быстро впитывается, не оставляет белых следов и подходит для всех типов кожи. Для ежедневной защиты от УФ-излучения."
        : "Легкий щоденний сонцезахисний крем з SPF 30. Швидко вбирається, не залишає білих слідів та підходить для всіх типів шкіри. Для щоденного захисту від УФ-випромінювання.",
      image: "/Renew/renew-sonnenschutz-produkt-3.jpeg",
      variants: [{ volume: "80ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Sun Protection" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Sonnenschutz" : language === 'ru' ? "Защита от солнца" : "Захист від сонця"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Professioneller Sonnenschutz vor UVA- und UVB-Strahlung. SPF 30 bis SPF 50 für unterschiedliche Bedürfnisse - von leichtem täglichem Schutz bis zu hohem Schutz (SPF 50). Hilft, das Risiko lichtbedingter Hautalterung und Pigmentflecken zu verringern. Kein Sonnenschutzmittel bietet vollständigen Schutz - regelmäßig und ausreichend auftragen."
                : language === 'ru' ? "Профессиональная защита от UVA- и UVB-излучения. От SPF 30 до SPF 50 для разных потребностей - от легкой ежедневной защиты до высокой защиты (SPF 50). Помогает снизить риск фотостарения кожи и появления пигментных пятен. Ни одно солнцезащитное средство не дает полной защиты - наносите регулярно и в достаточном количестве."
                : "Професійний захист від UVA- та UVB-випромінювання. Від SPF 30 до SPF 50 для різних потреб - від легкого щоденного захисту до високого захисту (SPF 50). Допомагає знизити ризик фотостаріння шкіри та появи пігментних плям. Жоден сонцезахисний засіб не забезпечує повного захисту - наносьте регулярно та в достатній кількості."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                hoverImage={(product as { hoverImage?: string }).hoverImage}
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

export default SunProtection;
