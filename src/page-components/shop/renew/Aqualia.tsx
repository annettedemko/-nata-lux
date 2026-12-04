'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/ProductCard';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Aqualia = () => {
  const { language } = useLanguage();

  const products = [
    {
      id: "fresh-calming-foam",
      name: "Fresh Calming Skin Foam",
      description: language === 'de'
        ? "Reinigungsschaum für jeden Hauttyp mit Feuchtigkeitspflege. Enthält die PHA-Säure Gluconolacton für eine sanfte, hautschonende Reinigung. Nach der Reinigung fühlt sich die Haut frisch und glatt an"
        : language === 'ru' ? "Пенка для очищения кожи любого типа с увлажняющим уходом. Содержит РНА-кислоту глюконолактон для мягкого, бережного очищения. После умывания кожа ощущается свежей и гладкой"
        : "Пінка для очищення шкіри будь-якого типу зі зволожувальним доглядом. Містить РНА-кислоту глюконолактон для м'якого, дбайливого очищення. Після вмивання шкіра відчувається свіжою та гладкою",
      image: "/Renew/renew-aqualia-produkt-1.jpeg",
      variants: [{ volume: "220ml" }]
    },
    {
      id: "eye-lip-makeup-remover",
      name: language === 'de' ? "Augen & Lippen Make-up Entferner" : language === 'ru' ? "Средство для снятия макияжа с глаз и губ" : "Засіб для зняття макіяжу з очей та губ",
      description: language === 'de'
        ? "Speziell entwickeltes Mittel zur Make-up-Entfernung und Hautreinigung. Schonend zur empfindlichen Haut um die Augen, entfernt gründlich Kosmetik sowie Verschmutzungen"
        : language === 'ru' ? "Специально разработанное средство для снятия макияжа и очищения кожи. Деликатно к чувствительной коже вокруг глаз, тщательно удаляет косметику, а также загрязнения с поверхности кожи"
        : "Спеціально розроблений засіб для зняття макіяжу та очищення шкіри. Делікатний до чутливої шкіри навколо очей, ретельно видаляє косметику, а також забруднення з поверхні шкіри",
      image: "/Renew/renew-aqualia-produkt-2.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-2-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "500ml" }]
    },
    {
      id: "pha-refining-tonic",
      name: "PHA Refining Skin Tonic",
      description: language === 'de'
        ? "Feuchtigkeitsspendendes Tonikum mit Antioxidantien für jeden Hauttyp. Enthält 5% PHA-Gluconsäure für ein ebenmäßig und strahlend wirkendes Hautbild"
        : language === 'ru' ? "Увлажняющий тоник с антиоксидантами для кожи любого типа. Содержит 5% РНА-глюконовой кислоты для более ровного и сияющего вида кожи"
        : "Зволожувальний тонік з антиоксидантами для шкіри будь-якого типу. Містить 5% РНА-глюконової кислоти для рівнішого та сяйливого вигляду шкіри",
      image: "/Renew/renew-aqualia-produkt-3.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-3-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "500ml" }]
    },
    {
      id: "soft-peeling-gel",
      name: "Soft Peeling Gel",
      description: language === 'de'
        ? "Abrollendes Gel zur sanften Reinigung jeden Hauttyps. Die Kombination aus Hyaluronsäure und Pflanzenextrakten mit Mikroelementen und Vitaminen pflegt die Haut"
        : language === 'ru' ? "Скатывающийся гель для мягкого очищения кожи любого типа. Сочетание гиалуроновой кислоты и растительных экстрактов с микроэлементами и витаминами ухаживает за кожей"
        : "Скатувальний гель для м'якого очищення шкіри будь-якого типу. Поєднання гіалуронової кислоти та рослинних екстрактів з мікроелементами та вітамінами доглядає за шкірою",
      image: "/Renew/renew-aqualia-produkt-4.jpeg",
      variants: [{ volume: "150ml" }]
    },
    {
      id: "skin-repair-moisturizing-mask",
      name: language === 'de' ? "Pflegende Feuchtigkeitsmaske" : language === 'ru' ? "Ухаживающая увлажняющая маска" : "Доглядова зволожувальна маска",
      description: language === 'de'
        ? "Angenehme Gelmaske mit pflegenden Komponenten, die die Haut mit Feuchtigkeit versorgen, ihren Feuchtigkeitshaushalt unterstützen und für ein frisches, jugendlich wirkendes Aussehen sorgen"
        : language === 'ru' ? "Приятная гелевая маска с ухаживающими компонентами, которые увлажняют кожу, помогают поддерживать её водный баланс и придают ей свежий, молодой вид"
        : "Приємна гелева маска з доглядовими компонентами, які зволожують шкіру, допомагають підтримувати її водний баланс та надають їй свіжого, молодого вигляду",
      image: "/Renew/renew-aqualia-produkt-5.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-5-detail.jpeg",
      variants: [{ volume: "70ml" }, { volume: "250ml" }]
    },
    {
      id: "hydro-comfort-glow",
      name: "Hydro Comfort Glow Moisturizer",
      description: language === 'de'
        ? "Feuchtigkeitscreme für einen frischen, strahlenden Teint. Unterstützt den Feuchtigkeitshaushalt, pflegt die Hautbarriere und verleiht ein rosiges, gesund wirkendes Aussehen. SPF 25"
        : language === 'ru' ? "Увлажняющий крем для свежего, сияющего цвета лица. Помогает поддерживать баланс увлажненности, ухаживает за защитным барьером кожи и придает ей свежий, здоровый вид. SPF 25"
        : "Зволожувальний крем для свіжого, сяйливого кольору обличчя. Допомагає підтримувати баланс зволоженості, доглядає за захисним бар'єром шкіри та надає їй свіжого, здорового вигляду. SPF 25",
      image: "/Renew/renew-aqualia-produkt-6.webp",
      hoverImage: "/Renew/renew-aqualia-produkt-6-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }],
      fitContain: true
    },
    {
      id: "eye-contour-gel",
      name: language === 'de' ? "Augenkontur-Gel" : language === 'ru' ? "Гель для контура глаз" : "Гель для контуру очей",
      description: language === 'de'
        ? "Gel mit leichter Textur pflegt die zarte Haut um die Augen und lässt sie glatter und frischer wirken. Mit dem speziellen Peptidkomplex BIO-Placenta"
        : language === 'ru' ? "Гель легкой текстуры ухаживает за нежной кожей вокруг глаз, делая ее визуально более гладкой и свежей. Со специальным комплексом пептидов BIO-Placenta"
        : "Гель легкої текстури доглядає за ніжною шкірою навколо очей, роблячи її візуально гладшою та свіжішою. Зі спеціальним комплексом пептидів BIO-Placenta",
      image: "/Renew/renew-aqualia-produkt-7.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-7-detail.jpeg",
      variants: [{ volume: "30ml" }, { volume: "100ml" }]
    },
    {
      id: "antistress-nourishing-cream",
      name: language === 'de' ? "Antistress Nährcreme" : language === 'ru' ? "Антистресс питательный крем" : "Антистрес поживний крем",
      description: language === 'de'
        ? "Zarte Creme mit nährenden Eigenschaften pflegt die Haut und hilft, sie vor äußeren Umwelteinflüssen zu schützen. Babassuöl pflegt empfindliche, gereizt wirkende Haut, AQUAXYL spendet Feuchtigkeit"
        : language === 'ru' ? "Нежный крем с питательными свойствами ухаживает за кожей и помогает защитить ее от внешних воздействий. Масло бабассу смягчает чувствительную кожу, склонную к раздражению, AQUAXYL увлажняет"
        : "Ніжний крем з поживними властивостями доглядає за шкірою та допомагає захистити її від зовнішніх впливів. Олія бабасу пом'якшує чутливу шкіру, схильну до подразнення, AQUAXYL зволожує",
      image: "/Renew/renew-aqualia-produkt-8.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-8-detail.jpeg",
      variants: [{ volume: "50ml" }, { volume: "250ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Aqualia" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              Aqualia
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Intensive Feuchtigkeitslinie für jeden Hauttyp. Mit PHA-Säuren, Hyaluronsäure und aktiven Pflanzenextrakten für intensive Feuchtigkeitspflege und einen strahlend wirkenden Teint."
                : language === 'ru' ? "Интенсивная увлажняющая линия для любого типа кожи. С РНА-кислотами, гиалуроновой кислотой и активными растительными экстрактами для интенсивного увлажнения и сияющего вида кожи."
                : "Інтенсивна зволожувальна лінія для будь-якого типу шкіри. З РНА-кислотами, гіалуроновою кислотою та активними рослинними екстрактами для інтенсивного зволоження та сяйливого вигляду шкіри."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                hoverImage={product.hoverImage}
                name={product.name}
                fitContain={product.fitContain}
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

export default Aqualia;
