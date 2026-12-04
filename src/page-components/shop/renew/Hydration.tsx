'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const Hydration = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const products = [
    // Aqualia Line
    {
      id: "fresh-calming-foam",
      name: "Fresh Calming Skin Foam",
      line: "Aqualia",
      description: language === 'de'
        ? "Reinigungsschaum für jeden Hauttyp mit Feuchtigkeitspflege. Enthält die PHA-Säure Gluconolacton für eine sanfte, hautschonende Reinigung. Nach der Reinigung fühlt sich die Haut frisch und glatt an"
        : language === 'ru'
        ? "Пенка для очищения кожи любого типа с увлажняющим уходом. Содержит РНА-кислоту глюконолактон для мягкого, бережного очищения. После умывания кожа ощущается свежей и гладкой"
        : "Пінка для очищення шкіри будь-якого типу зі зволожувальним доглядом. Містить РНА-кислоту глюконолактон для м'якого, дбайливого очищення. Після вмивання шкіра відчувається свіжою та гладкою",
      image: "/Renew/renew-aqualia-produkt-1.jpeg",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "eye-lip-makeup-remover",
      name: language === 'de' ? "Augen & Lippen Make-up Entferner" : language === 'ru' ? "Средство для снятия макияжа с глаз и губ" : "Засіб для зняття макіяжу з очей та губ",
      line: "Aqualia",
      description: language === 'de'
        ? "Speziell entwickeltes Mittel zur Make-up-Entfernung und Hautreinigung. Schonend zur empfindlichen Haut um die Augen, entfernt gründlich Kosmetik sowie Verschmutzungen"
        : language === 'ru'
        ? "Специально разработанное средство для снятия макияжа и очищения кожи. Деликатно к чувствительной коже вокруг глаз, тщательно удаляет косметику, а также загрязнения с поверхности кожи"
        : "Спеціально розроблений засіб для зняття макіяжу та очищення шкіри. Делікатний до чутливої шкіри навколо очей, ретельно видаляє косметику, а також забруднення з поверхні шкіри",
      image: "/Renew/renew-aqualia-produkt-2.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-2-detail.jpeg",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "pha-refining-tonic",
      name: "PHA Refining Skin Tonic",
      line: "Aqualia",
      description: language === 'de'
        ? "Feuchtigkeitsspendendes Tonikum mit Antioxidantien für jeden Hauttyp. Enthält 5% PHA-Gluconsäure für ein ebenmäßig und strahlend wirkendes Hautbild"
        : language === 'ru'
        ? "Увлажняющий тоник с антиоксидантами для кожи любого типа. Содержит 5% РНА-глюконовой кислоты для более ровного и сияющего вида кожи"
        : "Зволожувальний тонік з антиоксидантами для шкіри будь-якого типу. Містить 5% РНА-глюконової кислоти для рівнішого та сяйливого вигляду шкіри",
      image: "/Renew/renew-aqualia-produkt-3.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-3-detail.jpeg",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "soft-peeling-gel",
      name: "Soft Peeling Gel",
      line: "Aqualia",
      description: language === 'de'
        ? "Abrollendes Gel zur sanften Reinigung jeden Hauttyps. Die Kombination aus Hyaluronsäure und Pflanzenextrakten mit Mikroelementen und Vitaminen pflegt die Haut"
        : language === 'ru'
        ? "Скатывающийся гель для мягкого очищения кожи любого типа. Сочетание гиалуроновой кислоты и растительных экстрактов с микроэлементами и витаминами ухаживает за кожей"
        : "Скатний гель для м'якого очищення шкіри будь-якого типу. Поєднання гіалуронової кислоти та рослинних екстрактів з мікроелементами та вітамінами доглядає за шкірою",
      image: "/Renew/renew-aqualia-produkt-4.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "skin-repair-moisturizing-mask",
      name: language === 'de' ? "Pflegende Feuchtigkeitsmaske" : language === 'ru' ? "Ухаживающая увлажняющая маска" : "Доглядова зволожувальна маска",
      line: "Aqualia",
      description: language === 'de'
        ? "Angenehme Gelmaske mit pflegenden Komponenten, die die Haut mit Feuchtigkeit versorgen, ihren Feuchtigkeitshaushalt unterstützen und für ein frisches, jugendlich wirkendes Aussehen sorgen"
        : language === 'ru'
        ? "Приятная гелевая маска с ухаживающими компонентами, которые увлажняют кожу, помогают поддерживать её водный баланс и придают ей свежий, молодой вид"
        : "Приємна гелева маска з доглядовими компонентами, які зволожують шкіру, допомагають підтримувати її водний баланс та надають їй свіжого, молодого вигляду",
      image: "/Renew/renew-aqualia-produkt-5.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-5-detail.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "hydro-comfort-glow",
      name: "Hydro Comfort Glow Moisturizer",
      line: "Aqualia",
      description: language === 'de'
        ? "Feuchtigkeitscreme für einen frischen, strahlenden Teint. Unterstützt den Feuchtigkeitshaushalt, pflegt die Hautbarriere und verleiht ein rosiges, gesund wirkendes Aussehen. SPF 25"
        : language === 'ru'
        ? "Увлажняющий крем для свежего, сияющего цвета лица. Помогает поддерживать баланс увлажненности, ухаживает за защитным барьером кожи и придает ей свежий, здоровый вид. SPF 25"
        : "Зволожувальний крем для свіжого, сяйливого кольору обличчя. Допомагає підтримувати баланс зволоженості, доглядає за захисним бар'єром шкіри та надає їй свіжого, здорового вигляду. SPF 25",
      image: "/Renew/renew-aqualia-produkt-6.webp",
      hoverImage: "/Renew/renew-aqualia-produkt-6-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "eye-contour-gel",
      name: language === 'de' ? "Augenkontur-Gel" : language === 'ru' ? "Гель для контура глаз" : "Гель для контуру очей",
      line: "Aqualia",
      description: language === 'de'
        ? "Gel mit leichter Textur pflegt die zarte Haut um die Augen und lässt sie glatter und frischer wirken. Mit dem speziellen Peptidkomplex BIO-Placenta"
        : language === 'ru'
        ? "Гель легкой текстуры ухаживает за нежной кожей вокруг глаз, делая ее визуально более гладкой и свежей. Со специальным комплексом пептидов BIO-Placenta"
        : "Гель легкої текстури доглядає за ніжною шкірою навколо очей, роблячи її візуально гладшою та свіжішою. Зі спеціальним комплексом пептидів BIO-Placenta",
      image: "/Renew/renew-aqualia-produkt-7.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-7-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "antistress-nourishing-cream",
      name: language === 'de' ? "Antistress Nährcreme" : language === 'ru' ? "Антистресс питательный крем" : "Антистрес поживний крем",
      line: "Aqualia",
      description: language === 'de'
        ? "Zarte Creme mit nährenden Eigenschaften pflegt die Haut und hilft, sie vor äußeren Umwelteinflüssen zu schützen. Babassuöl pflegt empfindliche, gereizt wirkende Haut, AQUAXYL spendet Feuchtigkeit"
        : language === 'ru'
        ? "Нежный крем с питательными свойствами ухаживает за кожей и помогает защитить ее от внешних воздействий. Масло бабассу смягчает чувствительную кожу, склонную к раздражению, AQUAXYL увлажняет"
        : "Ніжний крем з поживними властивостями доглядає за шкірою та допомагає захистити її від зовнішніх впливів. Олія бабасу пом'якшує чутливу шкіру, схильну до подразнення, AQUAXYL зволожує",
      image: "/Renew/renew-aqualia-produkt-8.jpeg",
      hoverImage: "/Renew/renew-aqualia-produkt-8-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    // Vitamin C Line
    {
      id: "vitamin-c-gentle-foam",
      name: "Vitamin C Gentle Foam",
      line: "Vitamin C",
      description: language === 'de'
        ? "Zarter Schaum ideal zur Reinigung jeden Hauttyps. Reinigt sanft und gründlich, entfernt Make-up und ist dabei schonend zur Haut. Enthält 3-O-Ethyl-Ascorbinsäure"
        : language === 'ru'
        ? "Деликатная пенка идеально подходит для умывания кожи любого типа. Мягко и тщательно очищает, снимает макияж и при этом бережна к коже. Содержит 3-О-Ethyl аскорбиновую кислоту"
        : "Делікатна пінка ідеально підходить для вмивання шкіри будь-якого типу. М'яко та ретельно очищує, знімає макіяж і при цьому дбайлива до шкіри. Містить 3-О-Ethyl аскорбінову кислоту",
      image: "/Renew/renew-hydration-produkt-9.jpeg",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "vitamin-c-peel-lotion",
      name: "Vitamin C Peel Lotion",
      line: "Vitamin C",
      description: language === 'de'
        ? "Lotion mit pH 3,5 und 4% AHA-Säuren, 2% Salicylsäure zur effektiven Gesichtsreinigung und Vorbereitung auf weitere Produkte. Löst sanft abgestorbene Hautschüppchen"
        : language === 'ru'
        ? "Лосьон с рН 3,5 и содержанием АНА кислот 4%, салициловой кислоты 2% для эффективного очищения кожи лица и подготовки её к нанесению других средств. Мягко отшелушивает ороговевшие клетки"
        : "Лосьйон з рН 3,5 та вмістом АНА кислот 4%, саліцилової кислоти 2% для ефективного очищення шкіри обличчя та підготовки її до нанесення інших засобів. М'яко відлущує ороговілі клітини",
      image: "/Renew/renew-hydration-produkt-10.jpeg",
      hoverImage: "/Renew/renew-hydration-produkt-10-detail.jpeg",
      variants: [{ volume: "200ml" }]
    },
    {
      id: "age-reverse-mask",
      name: "Age Reverse Mask",
      line: "Vitamin C",
      description: language === 'de'
        ? "Cremige Maske mit hoher Konzentration an stabilem Vitamin C in Kombination mit Silizium für ein frischer und elastischer wirkendes Hautbild. Antioxidative Pflege bei Belastung durch Umwelteinflüsse"
        : language === 'ru'
        ? "Маска приятной кремообразной текстуры с высокой концентрацией витамина С в стабильной форме в сочетании с кремнием для более свежего и упругого вида кожи. Антиоксидантный уход при воздействии окружающей среды"
        : "Маска приємної кремоподібної текстури з високою концентрацією вітаміну С у стабільній формі в поєднанні з кремнієм для свіжішого та пружнішого вигляду шкіри. Антиоксидантний догляд при впливі навколишнього середовища",
      image: "/Renew/renew-hydration-produkt-11.webp",
      hoverImage: "/Renew/renew-hydration-produkt-11-detail.jpeg",
      variants: [{ volume: "70ml" }]
    },
    {
      id: "age-reverse-serum",
      name: "Age Reverse Serum",
      line: "Vitamin C",
      description: language === 'de'
        ? "Reichhaltiger Komplex natürlicher Extrakte und Öle mit reinem Vitamin C. Antioxidative Pflege, die die Haut bei Belastung durch Umwelteinflüsse unterstützt und sie frischer und strahlender wirken lässt"
        : language === 'ru'
        ? "Богатый комплекс натуральных экстрактов и масел, содержащих чистый витамин С. Антиоксидантный уход, который поддерживает кожу при воздействии окружающей среды и придает ей более свежий и сияющий вид"
        : "Багатий комплекс натуральних екстрактів та олій, що містять чистий вітамін С. Антиоксидантний догляд, який підтримує шкіру при впливі навколишнього середовища та надає їй свіжішого й сяйливішого вигляду",
      image: "/Renew/renew-hydration-produkt-12.jpeg",
      hoverImage: "/Renew/renew-hydration-produkt-12-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "age-reverse-cream",
      name: "Age Reverse Cream",
      line: "Vitamin C",
      description: language === 'de'
        ? "Nährende Creme mit Vitamin C und einer Kombination aktiver Inhaltsstoffe zur Pflege der Haut, laut Hersteller nicht komedogen. Für einen ebenmäßiger wirkenden Teint und ein glatteres Hautbild"
        : language === 'ru'
        ? "Питательный крем с витамином С и композицией активных ингредиентов для ухода за кожей, по данным производителя некомедогенный. Для более ровного тона и гладкой на вид кожи"
        : "Поживний крем з вітаміном С та композицією активних інгредієнтів для догляду за шкірою, за даними виробника некомедогенний. Для рівнішого тону та візуально гладшої шкіри",
      image: "/Renew/renew-hydration-produkt-13.jpeg",
      hoverImage: "/Renew/renew-hydration-produkt-13-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "shining-eyes",
      name: "Shining Eyes",
      line: "Vitamin C",
      description: language === 'de'
        ? "Einzigartige Formel mit ausgewogener Zusammensetzung und idealer Textur. Leichte Textur hinterlässt keine Spuren, perfekte Make-up-Grundlage. Enthält stabiles fettlösliches Vitamin C und Peptidkomplex"
        : language === 'ru'
        ? "Уникальная формула крема имеет сбалансированный состав и идеальную текстуру. Легкая текстура не оставляет следа после нанесения, отличная основа под макияж. Содержит витамин С в стабильной жирорастворимой форме и комплекс пептидов"
        : "Унікальна формула крему має збалансований склад та ідеальну текстуру. Легка текстура не залишає сліду після нанесення, відмінна основа під макіяж. Містить вітамін С у стабільній жиророзчинній формі та комплекс пептидів",
      image: "/Renew/renew-hydration-produkt-14.jpeg",
      hoverImage: "/Renew/renew-hydration-produkt-14-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "moisturizing-cream-spf25",
      name: language === 'de' ? "Feuchtigkeitscreme SPF-25" : language === 'ru' ? "Увлажняющий крем SPF-25" : "Зволожувальний крем SPF-25",
      line: "Vitamin C",
      description: language === 'de'
        ? "Zarte Feuchtigkeitscreme mit angenehmem Zitrusduft zieht schnell ein ohne Fettgefühl. Hohe Konzentration an stabilem fettlöslichem Vitamin C mit antioxidativen Eigenschaften. SPF-25"
        : language === 'ru'
        ? "Нежный увлажняющий крем с приятным цитрусовым ароматом быстро впитывается, не оставляя ощущения жирности. Высокая концентрация витамина С в стабильной жирорастворимой форме с антиоксидантными свойствами. SPF-25"
        : "Ніжний зволожувальний крем з приємним цитрусовим ароматом швидко вбирається, не залишаючи відчуття жирності. Висока концентрація вітаміну С у стабільній жиророзчинній формі з антиоксидантними властивостями. SPF-25",
      image: "/Renew/renew-hydration-produkt-15.png",
      hoverImage: "/Renew/renew-hydration-produkt-15-detail.jpeg",
      variants: [{ volume: "50ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Hydration" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Feuchtigkeit & Ausstrahlung" : language === 'ru' ? "Увлажнение и сияние" : "Зволоження та сяйво"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-2xl mx-auto">
              {language === 'de'
                ? "RENEW Aqualia & Vitamin C - Intensive Feuchtigkeit für strahlende Haut"
                : language === 'ru'
                ? "RENEW Aqualia & Vitamin C - Интенсивное увлажнение для сияющей кожи"
                : "RENEW Aqualia & Vitamin C - Інтенсивне зволоження для сяючої шкіри"}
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
                  <p className="text-brand-coffee/70 mb-4 text-sm">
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

export default Hydration;
