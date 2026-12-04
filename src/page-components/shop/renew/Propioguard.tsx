'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Propioguard = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    {
      id: "deep-lathering-abstergent",
      name: "Deep Lathering Abstergent",
      description: language === 'de'
        ? "Tiefenreinigender Schaum mit Propolis und Zink für zu Unreinheiten neigende Haut. Reinigt die Poren gründlich, beruhigt die Haut und sorgt bei regelmäßiger Anwendung für ein reiner wirkendes Hautbild."
        : language === 'ru'
        ? "Глубоко очищающая пена с прополисом и цинком для кожи, склонной к несовершенствам. Тщательно очищает поры, успокаивает кожу и при регулярном применении делает ее более чистой на вид."
        : "Глибоко очищувальна піна з прополісом та цинком для шкіри, схильної до недосконалостей. Ретельно очищує пори, заспокоює шкіру та за регулярного застосування робить її чистішою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-10.png",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "make-up-treatment-cream",
      name: "Make-Up Treatment Cream",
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
      description: language === 'de'
        ? "Komplexes Peeling mit Mandel- und Salicylsäure für zu Unreinheiten neigende Haut. Reinigt die Poren gründlich, löst abgestorbene Hautschüppchen und sorgt für ein reiner wirkendes Hautbild."
        : language === 'ru'
        ? "Комплексный пилинг с миндальной и салициловой кислотами для кожи, склонной к несовершенствам. Тщательно очищает поры, отшелушивает ороговевшие частички и делает кожу более чистой на вид."
        : "Комплексний пілінг з мигдальною та саліциловою кислотами для шкіри, схильної до недосконалостей. Ретельно очищує пори, відлущує зроговілі частинки та робить шкіру чистішою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-12.png",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "sunscreen-triple-active",
      name: "Sunscreen Triple Active Day Cream",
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
      description: language === 'de'
        ? "Multifunktionale Intensivpflege für beanspruchte, zu Unreinheiten neigende Haut. Pflegt die Hautbarriere und lässt das Hautbild bei regelmäßiger Anwendung ebenmäßiger und glatter wirken."
        : language === 'ru'
        ? "Мультифункциональный интенсивный уход для ослабленной кожи, склонной к несовершенствам. Ухаживает за защитным барьером кожи и при регулярном применении делает ее более ровной и гладкой на вид."
        : "Мультифункціональний інтенсивний догляд для ослабленої шкіри, схильної до недосконалостей. Доглядає за захисним бар'єром шкіри та за регулярного застосування робить її рівнішою й гладшою на вигляд.",
      image: "/Renew/renew-problemhaut-produkt-15.png",
      hoverImage: "/Renew/renew-problemhaut-produkt-15-detail.jpeg",
      variants: [
        { volume: "50ml" },
        { volume: "250ml" }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Propioguard" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Propioguard
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Professionelle Pflegelinie für zu Unreinheiten neigende Haut. Mit Propolis, Zink und Salicylsäure. Reinigt die Poren gründlich, beruhigt gerötet wirkende Haut und sorgt für ein klarer wirkendes Hautbild."
                : language === 'ru'
                ? "Профессиональная линия ухода за кожей, склонной к несовершенствам. С прополисом, цинком и салициловой кислотой. Тщательно очищает поры, успокаивает кожу, склонную к покраснениям, и делает ее более чистой на вид."
                : "Професійна лінія догляду за шкірою, схильною до недосконалостей. З прополісом, цинком та саліциловою кислотою. Ретельно очищує пори, заспокоює шкіру, схильну до почервонінь, і робить її чистішою на вигляд."}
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

export default Propioguard;
