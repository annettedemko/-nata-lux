'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const ProblemSkin = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    // Dermo Control Line
    {
      id: "cleansing-gel",
      name: "Cleansing Gel",
      line: "Dermo Control",
      description: language === 'de'
        ? "Reinigungsgel mit Salicylsäure und Teebaumöl. Entfernt überschüssigen Talg ohne auszutrocknen, reinigt die Poren gründlich und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild."
        : language === 'ru'
        ? "Очищающий гель с салициловой кислотой и маслом чайного дерева. Удаляет избыток кожного сала, не пересушивая, тщательно очищает поры и при регулярном применении делает кожу более чистой на вид."
        : "Очищувальний гель із саліциловою кислотою та олією чайного дерева. Видаляє надлишок шкірного сала, не пересушуючи, ретельно очищує пори та за регулярного застосування робить шкіру чистішою на вигляд.",
      image: "/Renew/renew-dermo-control-produkt-1.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-1-detail.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "hydration-gel",
      name: "Hydration Gel",
      line: "Dermo Control",
      description: language === 'de'
        ? "Leichtes Feuchtigkeitsgel ohne Öl. Mattiert die Haut und spendet Feuchtigkeit ohne zu fetten. Ideal für fettige und Mischhaut."
        : language === 'ru'
        ? "Легкий увлажняющий гель без масла. Матирует кожу и увлажняет без жирности. Идеально для жирной и комбинированной кожи."
        : "Легкий зволожувальний гель без олії. Матує шкіру та зволожує без жирності. Ідеально для жирної та комбінованої шкіри.",
      image: "/Renew/renew-dermo-control-produkt-2.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "dermo-control-mask",
      name: language === 'de' ? "Dermo Control Maske" : language === 'ru' ? "Маска Дермо Контроль" : "Маска Дермо Контроль",
      line: "Dermo Control",
      description: language === 'de'
        ? "Reinigende Maske mit Kaolin und Zink. Absorbiert überschüssigen Talg, lässt die Poren verfeinert wirken und beruhigt gerötet wirkende Haut."
        : language === 'ru'
        ? "Очищающая маска с каолином и цинком. Абсорбирует избыток кожного сала, визуально сужает поры и успокаивает кожу, склонную к покраснениям."
        : "Очищувальна маска з каоліном та цинком. Абсорбує надлишок шкірного сала, візуально звужує пори та заспокоює шкіру, схильну до почервонінь.",
      image: "/Renew/renew-dermo-control-produkt-3.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-3-detail.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "dermo-control-lotion",
      name: language === 'de' ? "Dermo Control Lotion" : language === 'ru' ? "Лосьон Дермо Контроль" : "Лосьйон Дермо Контроль",
      line: "Dermo Control",
      description: language === 'de'
        ? "Ausgleichende Lotion mit BHA für ölige und Mischhaut. Hilft, überschüssigen Glanz zu reduzieren, und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild. Täglich nach der Reinigung anwenden."
        : language === 'ru'
        ? "Балансирующий лосьон с BHA для жирной и комбинированной кожи. Помогает уменьшить жирный блеск и при регулярном применении делает кожу более чистой на вид. Применять ежедневно после очищения."
        : "Балансувальний лосьйон з BHA для жирної та комбінованої шкіри. Допомагає зменшити жирний блиск і за регулярного застосування робить шкіру чистішою на вигляд. Застосовувати щоденно після очищення.",
      image: "/Renew/renew-dermo-control-produkt-4.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-4-detail.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "balance-recovery-peeling",
      name: "Balance Recovery Peeling",
      line: "Dermo Control",
      description: language === 'de'
        ? "Sanftes Enzympeeling für ein ausgeglichen wirkendes Hautbild. Löst schonend abgestorbene Hautschüppchen und lässt die Haut glatter und matter wirken."
        : language === 'ru'
        ? "Мягкий энзимный пилинг для сбалансированного вида кожи. Бережно удаляет ороговевшие частички и придает коже более гладкий и матовый вид."
        : "М'який ензимний пілінг для збалансованого вигляду шкіри. Дбайливо видаляє зроговілі частинки та надає шкірі більш гладкого й матового вигляду.",
      image: "/Renew/renew-dermo-control-produkt-5.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "moisturizing-cream-spf15",
      name: language === 'de' ? "Feuchtigkeitscreme SPF-15" : language === 'ru' ? "Увлажняющий крем SPF-15" : "Зволожувальний крем SPF-15",
      line: "Dermo Control",
      description: language === 'de'
        ? "Leichte Tagescreme mit Sonnenschutz (SPF 15) für fettige Haut. Mattiert, spendet Feuchtigkeit ohne zu glänzen und hilft, die Haut vor UV-Strahlung zu schützen."
        : language === 'ru'
        ? "Легкий дневной крем с защитой от солнца (SPF 15) для жирной кожи. Матирует, увлажняет без жирного блеска и помогает защитить кожу от УФ-излучения."
        : "Легкий денний крем із захистом від сонця (SPF 15) для жирної шкіри. Матує, зволожує без жирного блиску та допомагає захистити шкіру від УФ-випромінювання.",
      image: "/Renew/renew-dermo-control-produkt-6.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-6-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "moisturizing-cream-oil-free",
      name: language === 'de' ? "Feuchtigkeitscreme Oil-Free" : language === 'ru' ? "Увлажняющий крем без масла" : "Зволожувальний крем без олії",
      line: "Dermo Control",
      description: language === 'de'
        ? "Ölfreie Feuchtigkeitscreme für fettige Haut. Versorgt mit Feuchtigkeit ohne zu fetten und hinterlässt ein mattes Finish."
        : language === 'ru'
        ? "Безмасляный увлажняющий крем для жирной кожи. Увлажняет без жирности и оставляет матовый финиш."
        : "Безолійний зволожувальний крем для жирної шкіри. Зволожує без жирності та залишає матовий фініш.",
      image: "/Renew/renew-dermo-control-produkt-7.png",
      hoverImage: "/Renew/renew-dermo-control-produkt-7-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "phyto-complex",
      name: "Phyto Complex",
      line: "Dermo Control",
      description: language === 'de'
        ? "Pflanzliches Konzentrat mit Teebaumöl und Salbei für zu Unreinheiten neigende Haut. Beruhigt gerötet wirkende Haut und sorgt für ein klarer und matter wirkendes Hautbild."
        : language === 'ru'
        ? "Растительный концентрат с маслом чайного дерева и шалфеем для кожи, склонной к несовершенствам. Успокаивает кожу, склонную к покраснениям, и делает ее более чистой и матовой на вид."
        : "Рослинний концентрат з олією чайного дерева та шавлією для шкіри, схильної до недосконалостей. Заспокоює шкіру, схильну до почервонінь, і робить її чистішою та матовішою на вигляд.",
      image: "/Renew/renew-dermo-control-produkt-8.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "drying-treatment",
      name: "Drying Treatment",
      line: "Dermo Control",
      description: language === 'de'
        ? "Lokale SOS-Pflege mit austrocknendem Effekt für einzelne Unreinheiten. Punktgenau auftragen – kann Rötungen sichtbar mildern und Unreinheiten weniger auffällig wirken lassen."
        : language === 'ru'
        ? "Локальное SOS-средство с подсушивающим эффектом для отдельных несовершенств. Наносить точечно – может визуально уменьшить покраснения и сделать несовершенства менее заметными."
        : "Локальний SOS-засіб з підсушувальним ефектом для окремих недосконалостей. Наносити точково – може візуально зменшити почервоніння та зробити недосконалості менш помітними.",
      image: "/Renew/renew-dermo-control-produkt-9.jpeg",
      variants: [{ volume: "30ml" }]
    },
    // Propioguard Line
    {
      id: "deep-lathering-abstergent",
      name: "Deep Lathering Abstergent",
      line: "Propioguard",
      description: language === 'de'
        ? "Tiefenreinigender Schaum mit Propolis und Zink für zu Unreinheiten neigende Haut. Reinigt die Poren gründlich, beruhigt die Haut und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild."
        : language === 'ru'
        ? "Глубоко очищающая пена с прополисом и цинком для кожи, склонной к несовершенствам. Тщательно очищает поры, успокаивает кожу и при регулярном применении делает ее более чистой на вид."
        : "Глибоко очищувальна піна з прополісом та цинком для шкіри, схильної до недосконалостей. Ретельно очищує пори, заспокоює шкіру та за регулярного застосування робить її чистішою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-10.png",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "make-up-treatment-cream",
      name: "Make-Up Treatment Cream",
      line: "Propioguard",
      description: language === 'de'
        ? "Getönte Pflegecreme für zu Unreinheiten neigende Haut. Kaschiert Unreinheiten optisch und pflegt die Haut gleichzeitig mit einem ebenmäßig wirkenden Finish."
        : language === 'ru'
        ? "Тонирующий ухаживающий крем для кожи, склонной к несовершенствам. Визуально маскирует несовершенства и одновременно ухаживает за кожей, придавая ей ровный вид."
        : "Тонувальний доглядовий крем для шкіри, схильної до недосконалостей. Візуально маскує недосконалості та водночас доглядає за шкірою, надаючи їй рівного вигляду.",
      image: "/Renew/renew-problemhaut-produkt-11.webp",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "complex-peel-solution",
      name: "Complex Peel Solution",
      line: "Propioguard",
      description: language === 'de'
        ? "Komplexes Peeling mit Mandel- und Salicylsäure für zu Unreinheiten neigende Haut. Reinigt die Poren gründlich, löst abgestorbene Hautschüppchen und sorgt für ein reiner wirkendes Hautbild."
        : language === 'ru'
        ? "Комплексный пилинг с миндальной и салициловой кислотами для кожи, склонной к несовершенствам. Тщательно очищает поры, отшелушивает ороговевшие частички и делает кожу более чистой на вид."
        : "Комплексний пілінг з мигдальною та саліциловою кислотами для шкіри, схильної до недосконалостей. Ретельно очищує пори, відлущує зроговілі частинки та робить шкіру чистішою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-12.png",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "sunscreen-triple-active",
      name: "Sunscreen Triple Active Day Cream",
      line: "Propioguard",
      description: language === 'de'
        ? "Dreifach aktive Tagescreme mit SPF für ölige, zu Unreinheiten neigende Haut. Hilft, die Haut vor UV-Strahlung zu schützen, mattiert und pflegt in einem Produkt."
        : language === 'ru'
        ? "Тройной активный дневной крем с SPF для жирной кожи, склонной к несовершенствам. Помогает защитить кожу от УФ-излучения, матирует и ухаживает в одном средстве."
        : "Потрійний активний денний крем з SPF для жирної шкіри, схильної до недосконалостей. Допомагає захистити шкіру від УФ-випромінювання, матує та доглядає в одному засобі.",
      image: "/Renew/renew-problemhaut-produkt-13.png",
      hoverImage: "/Renew/renew-problemhaut-produkt-13-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "charcoal-soothing-mask",
      name: language === 'de' ? "Beruhigende Kohlemaske" : language === 'ru' ? "Успокаивающая угольная маска" : "Заспокійлива вугільна маска",
      line: "Propioguard",
      description: language === 'de'
        ? "Tiefenreinigende Maske mit Aktivkohle. Reinigt die Poren gründlich, absorbiert überschüssigen Talg und Schmutz und beruhigt gerötet wirkende Haut."
        : language === 'ru'
        ? "Глубоко очищающая маска с активированным углем. Тщательно очищает поры, абсорбирует избыток себума и загрязнения и успокаивает кожу, склонную к покраснениям."
        : "Глибоко очищувальна маска з активованим вугіллям. Ретельно очищує пори, абсорбує надлишок себуму та забруднення і заспокоює шкіру, схильну до почервонінь.",
      image: "/Renew/renew-problemhaut-produkt-14.png",
      hoverImage: "/Renew/renew-problemhaut-produkt-14-detail.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "multifunctional-accelerative-cream",
      name: "Multifunctional Accelerative Cream",
      line: "Propioguard",
      description: language === 'de'
        ? "Multifunktionale Intensivpflege für beanspruchte, zu Unreinheiten neigende Haut. Pflegt die Hautbarriere und lässt das Hautbild bei regelmäßiger Anwendung ebenmäßiger und glatter wirken."
        : language === 'ru'
        ? "Мультифункциональный интенсивный уход для ослабленной кожи, склонной к несовершенствам. Ухаживает за защитным барьером кожи и при регулярном применении делает ее более ровной и гладкой на вид."
        : "Мультифункціональний інтенсивний догляд для ослабленої шкіри, схильної до недосконалостей. Доглядає за захисним бар'єром шкіри та за регулярного застосування робить її рівнішою й гладшою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-15.png",
      hoverImage: "/Renew/renew-problemhaut-produkt-15-detail.jpeg",
      variants: [{ volume: "50ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Problem Skin" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Problemhaut & Unreinheiten" : language === 'ru' ? "Проблемная кожа и несовершенства" : "Проблемна шкіра та недосконалості"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Zwei spezialisierte Linien für ölige und zu Unreinheiten neigende Haut: Dermo Control mattiert und sorgt für ein ausgeglichen wirkendes Hautbild, Propioguard reinigt die Poren gründlich und pflegt zu Unreinheiten neigende Haut intensiv. Mit Salicylsäure, Zink, Propolis und beruhigenden Pflanzenextrakten."
                : language === 'ru'
                ? "Две специализированные линии для жирной кожи, склонной к несовершенствам: Dermo Control матирует и выравнивает внешний вид кожи, Propioguard тщательно очищает поры и интенсивно ухаживает за кожей, склонной к несовершенствам. С салициловой кислотой, цинком, прополисом и успокаивающими растительными экстрактами."
                : "Дві спеціалізовані лінії для жирної шкіри, схильної до недосконалостей: Dermo Control матує та вирівнює вигляд шкіри, Propioguard ретельно очищує пори та інтенсивно доглядає за шкірою, схильною до недосконалостей. Із саліциловою кислотою, цинком, прополісом та заспокійливими рослинними екстрактами."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="glass rounded-2xl overflow-hidden hover:shadow-luxury transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="aspect-square overflow-hidden relative group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${product.hoverImage ? 'group-hover:opacity-0' : ''}`}
                  />
                  {product.hoverImage && (
                    <img
                      src={product.hoverImage}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  )}
                </div>
                <div className="p-6">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSkin;
