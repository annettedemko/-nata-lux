'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Whitening = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "aha-bha-lotion",
      name: "AHA & BHA Lotion",
      description: language === 'de'
        ? "Aufhellende Lotion mit AHA- und BHA-Säuren. Löst sanft abgestorbene Hautschüppchen, lässt Pigmentflecken weniger sichtbar wirken und sorgt für einen ebenmäßiger wirkenden Teint. Inhaltsstoffe: Glykolsäure, Salicylsäure, Arbutin."
        : language === 'ru' ? "Осветляющий лосьон с AHA и BHA кислотами. Мягко отшелушивает ороговевшие частички кожи, делает пигментные пятна менее заметными и придает коже более ровный тон. Ингредиенты: гликолевая кислота, салициловая кислота, арбутин."
        : "Освітлювальний лосьйон з AHA та BHA кислотами. М'яко відлущує ороговілі частинки шкіри, робить пігментні плями менш помітними та надає шкірі рівнішого тону. Інгредієнти: гліколева кислота, саліцилова кислота, арбутин.",
      image: "/Renew/renew-whitening-produkt-1.png",
      hoverImage: "/Renew/renew-whitening-produkt-1-detail.jpeg",
      variants: [
        { volume: "250ml" },
        { volume: "500ml" }
      ]
    },
    {
      id: "depigmenting-mask",
      name: language === 'de' ? "Aufhellende Maske" : language === 'ru' ? "Осветляющая маска" : "Освітлювальна маска",
      description: language === 'de'
        ? "Intensive Maske mit Arbutin und Vitamin C. Lässt Pigmentflecken weniger sichtbar wirken und verleiht der Haut Ausstrahlung. Ideal bei Pigment- und Altersflecken sowie ungleichmäßig wirkendem Teint."
        : language === 'ru' ? "Интенсивная маска с арбутином и витамином С. Делает пигментные пятна менее заметными и придает коже сияние. Идеально при пигментных и возрастных пятнах и неровном тоне кожи."
        : "Інтенсивна маска з арбутином та вітаміном С. Робить пігментні плями менш помітними та надає шкірі сяйва. Ідеально при пігментних і вікових плямах та нерівному тоні шкіри.",
      image: "/Renew/renew-whitening-produkt-2.png",
      hoverImage: "/Renew/renew-whitening-produkt-2-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "depigmenting-serum",
      name: language === 'de' ? "Aufhellendes Serum" : language === 'ru' ? "Осветляющая сыворотка" : "Освітлювальна сироватка",
      description: language === 'de'
        ? "Hochkonzentriertes Serum mit Kojisäure und Niacinamid. Kann Pigmentflecken bei regelmäßiger Anwendung weniger sichtbar machen und sorgt für einen ebenmäßiger wirkenden Teint."
        : language === 'ru' ? "Высококонцентрированная сыворотка с койевой кислотой и ниацинамидом. При регулярном применении может сделать пигментные пятна менее заметными и придает коже более ровный тон."
        : "Висококонцентрована сироватка з коєвою кислотою та ніацинамідом. При регулярному застосуванні може зробити пігментні плями менш помітними та надає шкірі рівнішого тону.",
      image: "/Renew/renew-whitening-produkt-3.png",
      variants: [
        { volume: "30ml" }
      ]
    },
    {
      id: "depigmenting-cream",
      name: language === 'de' ? "Aufhellende Creme" : language === 'ru' ? "Осветляющий крем" : "Освітлювальний крем",
      description: language === 'de'
        ? "Tägliche Pflegecreme mit aufhellenden Inhaltsstoffen. Unterstützt einen gleichmäßig wirkenden Teint und pflegt die Haut intensiv. Mit Vitamin C, Arbutin und Süßholzwurzelextrakt."
        : language === 'ru' ? "Ежедневный крем с осветляющими компонентами. Помогает сохранить более ровный вид тона кожи и интенсивно ухаживает за ней. С витамином С, арбутином и экстрактом корня солодки."
        : "Щоденний крем з освітлювальними компонентами. Допомагає зберегти рівніший вигляд тону шкіри та інтенсивно доглядає за нею. З вітаміном С, арбутином та екстрактом кореня солодки.",
      image: "/Renew/renew-whitening-produkt-4.png",
      variants: [
        { volume: "50ml" }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Whitening" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Aufhellung & Pigmentierung" : language === 'ru' ? "Осветление и пигментация" : "Освітлення та пігментація"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "RENEW Whitening - Professionelle Pflege bei Pigmentflecken, Altersflecken und ungleichmäßigem Teint. Die Linie enthält aufhellende Inhaltsstoffe wie Arbutin, Kojisäure, Vitamin C und Niacinamid für einen ebenmäßiger und strahlender wirkenden Teint."
                : language === 'ru' ? "RENEW Whitening - Профессиональный уход при пигментных пятнах, возрастных пятнах и неровном тоне кожи. Линия содержит осветляющие компоненты: арбутин, койевую кислоту, витамин С и ниацинамид для ровного сияющего тона кожи."
                : "RENEW Whitening - Професійний догляд при пігментних плямах, вікових плямах та нерівному тоні шкіри. Лінія містить освітлювальні компоненти: арбутин, коєву кислоту, вітамін С та ніацинамід для рівного сяючого тону шкіри."}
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

export default Whitening;
