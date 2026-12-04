'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const BiorepairPro = () => {
  const { language } = useLanguage();

  const products = [
    {
      id: "aczen",
      name: "Aczen",
      description: language === 'de'
        ? "Konzentrat für ölige, zu Unreinheiten neigende Haut mit Azelainsäure und Salicylsäure. Mattiert und sorgt bei regelmäßiger Anwendung für ein klarer und reiner wirkendes Hautbild."
        : language === 'ru' ? "Концентрат для жирной кожи, склонной к несовершенствам, с азелаиновой и салициловой кислотами. Матирует и при регулярном применении делает кожу более чистой и ровной на вид."
        : "Концентрат для жирної шкіри, схильної до недосконалостей, з азелаїновою та саліциловою кислотами. Матує та за регулярного застосування робить шкіру чистішою й рівнішою на вигляд.",
      image: "/Renew/renew-anti-aging-produkt-13.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "biolumine",
      name: "Biolumine",
      description: language === 'de'
        ? "Aufhellendes Konzentrat mit Tranexamsäure. Lässt Pigmentflecken bei regelmäßiger Anwendung weniger sichtbar wirken und sorgt für einen strahlender und ebenmäßiger wirkenden Teint."
        : language === 'ru' ? "Осветляющий концентрат с транексамовой кислотой. При регулярном применении делает пигментные пятна менее заметными и придает лицу более сияющий и ровный вид."
        : "Освітлювальний концентрат з транексамовою кислотою. За регулярного застосування робить пігментні плями менш помітними та надає обличчю більш сяючого й рівного вигляду.",
      image: "/Renew/renew-anti-aging-produkt-14.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "bioreparant",
      name: "Bioreparant",
      description: language === 'de'
        ? "Pflegekonzentrat mit Wachstumsfaktoren. Intensivpflege für beanspruchte Haut – pflegt die Hautbarriere und lässt die Haut glatter und erholter wirken."
        : language === 'ru' ? "Ухаживающий концентрат с факторами роста. Интенсивный уход для ослабленной кожи – ухаживает за защитным барьером и придает коже более гладкий и отдохнувший вид."
        : "Доглядовий концентрат з факторами росту. Інтенсивний догляд для ослабленої шкіри – доглядає за захисним бар'єром і надає шкірі більш гладкого та відпочилого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-15.jpeg",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "botopeptide",
      name: "Botopeptide",
      description: language === 'de'
        ? "Peptid-Konzentrat für mimische Fältchen. Kann bei regelmäßiger Anwendung Ausdrucksfältchen auf der Stirn und um die Augen sichtbar mildern und lässt die Haut glatter wirken."
        : language === 'ru' ? "Пептидный концентрат для мимических морщин. При регулярном применении может визуально смягчить мимические морщинки на лбу и вокруг глаз и придает коже более гладкий вид."
        : "Пептидний концентрат для мімічних зморшок. За регулярного застосування може візуально пом'якшити мімічні зморшки на лобі та навколо очей і надає шкірі більш гладкого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-16.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "dermacell",
      name: "Dermacell",
      description: language === 'de'
        ? "Konzentrat mit Stammzellen-Extrakt. Pflegt intensiv und kann die Haut bei regelmäßiger Anwendung praller, dichter und frischer wirken lassen."
        : language === 'ru' ? "Концентрат с экстрактом стволовых клеток. Интенсивно ухаживает и при регулярном применении может придать коже более упругий, плотный и свежий вид."
        : "Концентрат з екстрактом стовбурових клітин. Інтенсивно доглядає та за регулярного застосування може надати шкірі пружнішого, щільнішого й свіжішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-17.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "eyessence",
      name: "Eyessence",
      description: language === 'de'
        ? "Spezielles Augenkonzentrat mit Peptiden und Koffein. Kann Schwellungen und Augenschatten weniger sichtbar wirken lassen und feine Fältchen um die Augen optisch glätten."
        : language === 'ru' ? "Специальный концентрат для глаз с пептидами и кофеином. Может сделать отечность и темные круги под глазами менее заметными и визуально разгладить мелкие морщинки вокруг глаз."
        : "Спеціальний концентрат для очей з пептидами та кофеїном. Може зробити набряклість і темні кола під очима менш помітними та візуально розгладити дрібні зморшки навколо очей.",
      image: "/Renew/renew-anti-aging-produkt-18.webp",
      variants: [{ volume: "10ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Biorepair Pro" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Biorepair Pro
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Professionelle Pflegekonzentrate für gezielte kosmetische Anwendungen. Hochkonzentrierte Wirkstoffe für spezielle Hautbedürfnisse: zu Unreinheiten neigende Haut, ebenmäßiger Teint, Intensivpflege, mimische Fältchen und Augenpflege."
                : language === 'ru' ? "Профессиональные ухаживающие концентраты для целевых косметических процедур. Высококонцентрированные активные ингредиенты для особых потребностей кожи: кожа, склонная к несовершенствам, ровный тон, интенсивный уход, мимические морщинки и уход за кожей вокруг глаз."
                : "Професійні доглядові концентрати для цільових косметичних процедур. Висококонцентровані активні інгредієнти для особливих потреб шкіри: шкіра, схильна до недосконалостей, рівний тон, інтенсивний догляд, мімічні зморшки та догляд за шкірою навколо очей."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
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

export default BiorepairPro;
