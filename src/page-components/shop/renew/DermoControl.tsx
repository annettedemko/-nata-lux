'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const DermoControl = () => {
  const { language } = useLanguage();

  const products = [
    {
      id: "cleansing-gel",
      name: "Cleansing Gel",
      description: language === 'de'
        ? "Reinigungsgel mit Salicylsäure und Teebaumöl. Entfernt überschüssigen Talg ohne auszutrocknen, reinigt die Poren gründlich und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild."
        : language === 'ru' ? "Очищающий гель с салициловой кислотой и маслом чайного дерева. Удаляет избыток кожного сала, не пересушивая, тщательно очищает поры и при регулярном применении делает кожу более чистой на вид."
        : "Очищувальний гель із саліциловою кислотою та олією чайного дерева. Видаляє надлишок шкірного сала, не пересушуючи, ретельно очищує пори та за регулярного застосування робить шкіру чистішою на вигляд.",
      image: "/Renew/renew-dermo-control-produkt-1.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-1-detail.jpeg",
      variants: [
        { volume: "250ml" },
        { volume: "500ml" }
      ]
    },
    {
      id: "hydration-gel",
      name: "Hydration Gel",
      description: language === 'de'
        ? "Leichtes Feuchtigkeitsgel ohne Öl. Mattiert die Haut und spendet Feuchtigkeit ohne zu fetten. Ideal für fettige und Mischhaut."
        : language === 'ru' ? "Легкий увлажняющий гель без масла. Матирует кожу и увлажняет без жирности. Идеально для жирной и комбинированной кожи."
        : "Легкий зволожувальний гель без олії. Матує шкіру та зволожує без жирності. Ідеально для жирної та комбінованої шкіри.",
      image: "/Renew/renew-dermo-control-produkt-2.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "dermo-control-mask",
      name: language === 'de' ? "Dermo Control Maske" : language === 'ru' ? "Маска Дермо Контроль" : "Маска Дермо Контроль",
      description: language === 'de'
        ? "Reinigende Maske mit Kaolin und Zink. Absorbiert überschüssigen Talg, lässt die Poren verfeinert wirken und beruhigt gerötet wirkende Haut."
        : language === 'ru' ? "Очищающая маска с каолином и цинком. Абсорбирует избыток кожного сала, визуально сужает поры и успокаивает кожу, склонную к покраснениям."
        : "Очищувальна маска з каоліном та цинком. Абсорбує надлишок шкірного сала, візуально звужує пори та заспокоює шкіру, схильну до почервонінь.",
      image: "/Renew/renew-dermo-control-produkt-3.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-3-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "dermo-control-lotion",
      name: language === 'de' ? "Dermo Control Lotion" : language === 'ru' ? "Лосьон Дермо Контроль" : "Лосьйон Дермо Контроль",
      description: language === 'de'
        ? "Ausgleichende Lotion mit BHA für ölige und Mischhaut. Hilft, überschüssigen Glanz zu reduzieren, und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild. Täglich nach der Reinigung anwenden."
        : language === 'ru' ? "Балансирующий лосьон с BHA для жирной и комбинированной кожи. Помогает уменьшить жирный блеск и при регулярном применении делает кожу более чистой на вид. Применять ежедневно после очищения."
        : "Балансувальний лосьйон з BHA для жирної та комбінованої шкіри. Допомагає зменшити жирний блиск і за регулярного застосування робить шкіру чистішою на вигляд. Застосовувати щоденно після очищення.",
      image: "/Renew/renew-dermo-control-produkt-4.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-4-detail.jpeg",
      variants: [
        { volume: "250ml" },
        { volume: "500ml" }
      ]
    },
    {
      id: "balance-recovery-peeling",
      name: "Balance Recovery Peeling",
      description: language === 'de'
        ? "Sanftes Enzympeeling für ein ausgeglichen wirkendes Hautbild. Löst schonend abgestorbene Hautschüppchen und lässt die Haut glatter und matter wirken."
        : language === 'ru' ? "Мягкий энзимный пилинг для сбалансированного вида кожи. Бережно удаляет ороговевшие частички и придает коже более гладкий и матовый вид."
        : "М'який ензимний пілінг для збалансованого вигляду шкіри. Дбайливо видаляє зроговілі частинки та надає шкірі більш гладкого й матового вигляду.",
      image: "/Renew/renew-dermo-control-produkt-5.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "moisturizing-cream-spf15",
      name: language === 'de' ? "Feuchtigkeitscreme SPF-15" : language === 'ru' ? "Увлажняющий крем SPF-15" : "Зволожувальний крем SPF-15",
      description: language === 'de'
        ? "Leichte Tagescreme mit Sonnenschutz (SPF 15) für fettige Haut. Mattiert, spendet Feuchtigkeit ohne zu glänzen und hilft, die Haut vor UV-Strahlung zu schützen."
        : language === 'ru' ? "Легкий дневной крем с защитой от солнца (SPF 15) для жирной кожи. Матирует, увлажняет без жирного блеска и помогает защитить кожу от УФ-излучения."
        : "Легкий денний крем із захистом від сонця (SPF 15) для жирної шкіри. Матує, зволожує без жирного блиску та допомагає захистити шкіру від УФ-випромінювання.",
      image: "/Renew/renew-dermo-control-produkt-6.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-6-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "moisturizing-cream-oil-free",
      name: language === 'de' ? "Feuchtigkeitscreme Oil-Free" : language === 'ru' ? "Увлажняющий крем без масла" : "Зволожувальний крем без олії",
      description: language === 'de'
        ? "Ölfreie Feuchtigkeitscreme für fettige Haut. Versorgt mit Feuchtigkeit ohne zu fetten und hinterlässt ein mattes Finish."
        : language === 'ru' ? "Безмасляный увлажняющий крем для жирной кожи. Увлажняет без жирности и оставляет матовый финиш."
        : "Безолійний зволожувальний крем для жирної шкіри. Зволожує без жирності та залишає матовий фініш.",
      image: "/Renew/renew-dermo-control-produkt-7.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-7-detail.jpeg",
      variants: [
        { volume: "70ml" },
        { volume: "250ml" }
      ]
    },
    {
      id: "phyto-complex",
      name: "Phyto Complex",
      description: language === 'de'
        ? "Pflanzliches Konzentrat mit Teebaumöl und Salbei für zu Unreinheiten neigende Haut. Beruhigt gerötet wirkende Haut und sorgt für ein klarer und matter wirkendes Hautbild."
        : language === 'ru' ? "Растительный концентрат с маслом чайного дерева и шалфеем для кожи, склонной к несовершенствам. Успокаивает кожу, склонную к покраснениям, и делает ее более чистой и матовой на вид."
        : "Рослинний концентрат з олією чайного дерева та шавлією для шкіри, схильної до недосконалостей. Заспокоює шкіру, схильну до почервонінь, і робить її чистішою та матовішою на вигляд.",
      image: "/Renew/renew-dermo-control-produkt-8.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "drying-treatment",
      name: "Drying Treatment",
      description: language === 'de'
        ? "Lokale SOS-Pflege mit austrocknendem Effekt für einzelne Unreinheiten. Punktgenau auftragen – kann Rötungen sichtbar mildern und Unreinheiten weniger auffällig wirken lassen."
        : language === 'ru' ? "Локальное SOS-средство с подсушивающим эффектом для отдельных несовершенств. Наносить точечно – может визуально уменьшить покраснения и сделать несовершенства менее заметными."
        : "Локальний SOS-засіб з підсушувальним ефектом для окремих недосконалостей. Наносити точково – може візуально зменшити почервоніння та зробити недосконалості менш помітними.",
      image: "/Renew/renew-dermo-control-produkt-9.jpeg",
      variants: [{ volume: "30ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Dermo Control" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Dermo Control
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Spezialisierte Linie für ölige und zu Unreinheiten neigende Haut. Mattiert, reinigt die Poren gründlich und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild. Mit Salicylsäure, Teebaumöl und beruhigenden Pflanzenextrakten."
                : language === 'ru' ? "Специализированная линия для жирной кожи, склонной к несовершенствам. Матирует, тщательно очищает поры и при регулярном применении делает кожу более чистой на вид. С салициловой кислотой, маслом чайного дерева и успокаивающими растительными экстрактами."
                : "Спеціалізована лінія для жирної шкіри, схильної до недосконалостей. Матує, ретельно очищує пори та за регулярного застосування робить шкіру чистішою на вигляд. Із саліциловою кислотою, олією чайного дерева та заспокійливими рослинними екстрактами."}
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

export default DermoControl;
