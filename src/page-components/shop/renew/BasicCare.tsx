'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const BasicCare = () => {
  const { language } = useLanguage();

  const products = [
    {
      id: "enriched-moisturizing-cream",
      name: language === 'de' ? "Reichhaltige Feuchtigkeitscreme" : language === 'ru' ? "Обогащенный увлажняющий крем" : "Збагачений зволожувальний крем",
      description: language === 'de'
        ? "Nährende Creme mit Sheabutter und Jojobaöl für intensive Feuchtigkeit. Ideal für trockene und normale Haut. Pflegt die Hautbarriere und hinterlässt die Haut weich und geschmeidig."
        : language === 'ru' ? "Питательный крем с маслом ши и жожоба для интенсивного увлажнения. Идеально для сухой и нормальной кожи. Ухаживает за кожным барьером и оставляет кожу мягкой и эластичной."
        : "Поживний крем з олією ши та жожоба для інтенсивного зволоження. Ідеально для сухої та нормальної шкіри. Доглядає за шкірним бар'єром та залишає шкіру м'якою та еластичною.",
      image: "/Renew/renew-basic-care-produkt-1.png",
      hoverImage: "/Renew/renew-basic-care-produkt-1-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
    {
      id: "aha-skin-repair",
      name: "AHA Skin Repair",
      description: language === 'de'
        ? "Glättende Pflege mit Fruchtsäuren. Lässt raue Haut glatter wirken, verfeinert das Hautgefühl und unterstützt das sanfte Abschilfern verhornter Hautschüppchen. Für ein ebenmäßiges, strahlend wirkendes Hautbild."
        : language === 'ru' ? "Разглаживающий уход с фруктовыми кислотами. Делает грубую кожу более гладкой на вид, улучшает её текстуру на ощупь и помогает мягко отшелушивать ороговевшие частички. Для более ровного, сияющего цвета лица."
        : "Розгладжувальний догляд з фруктовими кислотами. Робить грубу шкіру візуально гладшою, покращує її текстуру на дотик та допомагає м'яко відлущувати ороговілі частинки. Для рівнішого, сяйливого кольору обличчя.",
      image: "/Renew/renew-basic-care-produkt-2.png",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "neck-decollete-cream",
      name: language === 'de' ? "Hals & Dekolleté Straffungscreme" : language === 'ru' ? "Укрепляющий крем для шеи и декольте" : "Зміцнювальний крем для шиї та декольте",
      description: language === 'de'
        ? "Spezielle Pflege für Hals und Dekolleté mit Peptiden und Vitamin E. Pflegt die Haut in diesen empfindlichen Bereichen und kann sie bei regelmäßiger Anwendung straffer und elastischer wirken lassen; Fältchen erscheinen gemildert."
        : language === 'ru' ? "Специальный уход за шеей и декольте с пептидами и витамином Е. Ухаживает за кожей в этих деликатных зонах и при регулярном применении помогает сделать её визуально более подтянутой и упругой, морщинки становятся менее заметными."
        : "Спеціальний догляд за шиєю та декольте з пептидами та вітаміном Е. Доглядає за шкірою в цих делікатних зонах і при регулярному застосуванні допомагає зробити її візуально підтягнутішою та пружнішою, зморшки стають менш помітними.",
      image: "/Renew/renew-basic-care-produkt-3.webp",
      hoverImage: "/Renew/renew-basic-care-produkt-3-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
    {
      id: "restructuring-cream",
      name: language === 'de' ? "Restrukturierende Creme" : language === 'ru' ? "Реструктурирующий крем" : "Реструктурувальний крем",
      description: language === 'de'
        ? "Creme mit Ceramiden zur Pflege der Hautbarriere. Pflegt beanspruchte, trockene Haut und hilft, die Feuchtigkeit in der Haut zu halten."
        : language === 'ru' ? "Крем с церамидами для ухода за кожным барьером. Ухаживает за ослабленной, сухой кожей и помогает удерживать в ней влагу."
        : "Крем з церамідами для догляду за шкірним бар'єром. Доглядає за ослабленою, сухою шкірою та допомагає утримувати в ній вологу.",
      image: "/Renew/renew-basic-care-produkt-4.jpeg",
      hoverImage: "/Renew/renew-basic-care-produkt-4-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    },
    {
      id: "multifruit-peel-soap",
      name: "Multifruit Peel Soap",
      description: language === 'de'
        ? "Peelingseife mit Mehrfachfruchtsäuren für die tägliche sanfte Reinigung. Reinigt, peelt schonend und sorgt bei regelmäßiger Anwendung für ein feineres Hautbild."
        : language === 'ru' ? "Пилинг-мыло с мультифруктовыми кислотами для ежедневного мягкого очищения. Очищает, бережно отшелушивает и при регулярном применении делает кожу более гладкой на вид."
        : "Пілінг-мило з мультифруктовими кислотами для щоденного м'якого очищення. Очищує, дбайливо відлущує та при регулярному застосуванні робить шкіру візуально гладшою.",
      image: "/Renew/renew-basic-care-produkt-5.jpeg",
      hoverImage: "/Renew/renew-basic-care-produkt-5-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "500ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Basic Care" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Basispflege" : language === 'ru' ? "Базовый уход" : "Базовий догляд"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Grundlegende Pflegeprodukte für die tägliche Routine. Feuchtigkeitscremes, glättende Pflege und spezielle Pflege für Hals und Dekolleté. Mit hochwertigen Inhaltsstoffen wie Ceramiden, Sheabutter und Fruchtsäuren für gepflegte, gesund aussehende Haut."
                : language === 'ru' ? "Базовые средства ухода для ежедневной рутины. Увлажняющие кремы, разглаживающие средства и специальный уход для шеи и декольте. С качественными ингредиентами: церамидами, маслом ши и фруктовыми кислотами для ухоженной кожи здорового вида."
                : "Базові засоби догляду для щоденної рутини. Зволожувальні креми, розгладжувальні засоби та спеціальний догляд для шиї та декольте. З якісними інгредієнтами: церамідами, олією ши та фруктовими кислотами для доглянутої шкіри здорового вигляду."}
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

export default BasicCare;
