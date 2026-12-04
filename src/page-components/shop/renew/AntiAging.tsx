'use client'

import { Link } from '@/components/LinkAdapter'
import { useLanguage } from '@/contexts/LanguageContext';
import Image from 'next/image';
import { ProductLineSchema } from '@/components/ProductLineSchema';

const AntiAging = () => {
  const { language } = useLanguage();

  const products = [
    // Golden Age Line
    {
      id: "massage-multivitamin-serum",
      name: "Massage Multivitamin Serum",
      line: "Golden Age",
      description: language === 'de'
        ? "Reichhaltiges Massageserum mit Vitaminen A, C, E. Pflegt die Haut während der Massage und sorgt für ein frisch und rosig wirkendes Hautbild. Ideal für Anti-Aging Gesichtsmassagen."
        : language === 'ru' ? "Богатая массажная сыворотка с витаминами A, C, E. Питает кожу во время массажа и придает ей свежий, отдохнувший вид. Идеально для антивозрастного массажа лица."
        : "Багата масажна сироватка з вітамінами A, C, E. Живить шкіру під час масажу та надає їй свіжого, відпочилого вигляду. Ідеально для антивікового масажу обличчя.",
      image: "/Renew/renew-anti-aging-produkt-1.jpeg",
      variants: [{ volume: "250ml" }]
    },
    {
      id: "multivitamin-serum",
      name: "Multivitamin Serum",
      line: "Golden Age",
      description: language === 'de'
        ? "Konzentriertes Anti-Aging Serum mit Multivitaminkomplex. Wirkt optisch straffend, kann Fältchen weniger sichtbar machen und lässt die Haut elastischer wirken. Für reife Haut 50+."
        : language === 'ru' ? "Концентрированная антивозрастная сыворотка с мультивитаминным комплексом. Визуально подтягивает, может сделать морщинки менее заметными и придает коже более упругий вид. Для зрелой кожи 50+."
        : "Концентрована антивікова сироватка з мультивітамінним комплексом. Візуально підтягує, може зробити зморшки менш помітними та надає шкірі пружнішого вигляду. Для зрілої шкіри 50+.",
      image: "/Renew/renew-anti-aging-produkt-2.png",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "eye-contour-cream-golden",
      name: language === 'de' ? "Augenkonturcreme" : language === 'ru' ? "Крем для контура глаз" : "Крем для контуру очей",
      line: "Golden Age",
      description: language === 'de'
        ? "Spezielle Augenpflege mit Peptiden und Hyaluronsäure. Lässt die Augenpartie frischer und weniger geschwollen wirken, kann Augenschatten und Krähenfüße optisch mildern. Pflegt die empfindliche Augenpartie für ein straffer wirkendes Aussehen."
        : language === 'ru' ? "Специальный уход за глазами с пептидами и гиалуроновой кислотой. Придает зоне вокруг глаз более свежий и отдохнувший вид, может визуально смягчить темные круги и гусиные лапки. Ухаживает за нежной кожей вокруг глаз для более подтянутого вида."
        : "Спеціальний догляд за очима з пептидами та гіалуроновою кислотою. Надає зоні навколо очей свіжішого та відпочилого вигляду, може візуально пом'якшити темні кола та гусячі лапки. Доглядає за ніжною шкірою навколо очей для підтягнутішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-3.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-3-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "night-active-cream",
      name: language === 'de' ? "Nachtaktive Creme" : language === 'ru' ? "Ночной активный крем" : "Нічний активний крем",
      line: "Golden Age",
      description: language === 'de'
        ? "Intensive Nachtcreme mit Retinol und Kollagen. Pflegt die Haut intensiv über Nacht, kann Fältchen weniger sichtbar machen und sorgt für ein feiner und glatter wirkendes Hautbild."
        : language === 'ru' ? "Интенсивный ночной крем с ретинолом и коллагеном. Интенсивно ухаживает за кожей ночью, может сделать морщинки менее заметными и придает коже более гладкий, ровный вид."
        : "Інтенсивний нічний крем з ретинолом та колагеном. Інтенсивно доглядає за шкірою вночі, може зробити зморшки менш помітними та надає шкірі гладкішого, рівнішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-4.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-4-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "lifting-moisturizing-cream",
      name: language === 'de' ? "Lifting Feuchtigkeitscreme" : language === 'ru' ? "Лифтинг увлажняющий крем" : "Ліфтинг зволожувальний крем",
      line: "Golden Age",
      description: language === 'de'
        ? "Tagescreme für ein sofort frischer und praller wirkendes Hautbild. Spendet Feuchtigkeit, wirkt optisch straffend auf die Gesichtskonturen und hilft, die Haut vor Umwelteinflüssen zu schützen."
        : language === 'ru' ? "Дневной крем для сразу более свежего и упругого вида кожи. Увлажняет, визуально подтягивает контуры лица и помогает защитить кожу от воздействия окружающей среды."
        : "Денний крем для одразу свіжішого та пружнішого вигляду шкіри. Зволожує, візуально підтягує контури обличчя та допомагає захистити шкіру від впливу навколишнього середовища.",
      image: "/Renew/renew-anti-aging-produkt-5.webp",
      hoverImage: "/Renew/renew-anti-aging-produkt-5-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    // Anti Age Line
    {
      id: "anti-aging-firming-mask",
      name: language === 'de' ? "Anti-Aging Straffende Maske" : language === 'ru' ? "Антивозрастная укрепляющая маска" : "Антивікова зміцнювальна маска",
      line: "Anti Age",
      description: language === 'de'
        ? "Straffende Maske mit Kollagen und Elastin. Für ein sofort frischer und straffer wirkendes Hautbild und intensive Feuchtigkeitsversorgung. Ideal vor besonderen Anlässen."
        : language === 'ru' ? "Укрепляющая маска с коллагеном и эластином. Для сразу более свежего и подтянутого вида кожи и интенсивного увлажнения. Идеально перед особыми мероприятиями."
        : "Зміцнювальна маска з колагеном та еластином. Для одразу свіжішого та підтягнутішого вигляду шкіри та інтенсивного зволоження. Ідеально перед особливими заходами.",
      image: "/Renew/renew-anti-age-produkt-1.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-1-detail.jpeg",
      variants: [{ volume: "250ml" }, { volume: "70ml" }]
    },
    {
      id: "intense-skin-revitalizer",
      name: "Intense Skin Revitalizer",
      line: "Anti Age",
      description: language === 'de'
        ? "Intensivserum mit Stammzellen-Extrakt. Intensivpflege für ein frischer und jünger wirkendes Hautbild. Bei regelmäßiger Anwendung wirkt die Haut glatter und vitaler."
        : language === 'ru' ? "Интенсивная сыворотка с экстрактом стволовых клеток. Интенсивный уход для более свежего и молодого вида кожи. При регулярном применении кожа выглядит более гладкой и сияющей."
        : "Інтенсивна сироватка з екстрактом стовбурових клітин. Інтенсивний догляд для свіжішого та молодшого вигляду шкіри. При регулярному застосуванні шкіра виглядає гладкішою та сяйливішою.",
      image: "/Renew/renew-anti-age-produkt-2.webp",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "restoring-eye-cream",
      name: language === 'de' ? "Revitalisierende Augencreme" : language === 'ru' ? "Ревитализирующий крем для глаз" : "Ревіталізувальний крем для очей",
      line: "Anti Age",
      description: language === 'de'
        ? "Pflegende Augencreme mit Peptiden. Kann Fältchen weniger sichtbar machen, pflegt die empfindliche Augenpartie und lässt sie weniger müde wirken."
        : language === 'ru' ? "Ухаживающий крем для глаз с пептидами. Может сделать морщинки менее заметными, ухаживает за нежной кожей вокруг глаз и придает взгляду менее усталый вид."
        : "Доглядовий крем для очей з пептидами. Може зробити зморшки менш помітними, доглядає за ніжною шкірою навколо очей та надає погляду менш втомленого вигляду.",
      image: "/Renew/renew-anti-age-produkt-3.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-3-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "aqua-vital-cream",
      name: "Aqua Vital Revitalizing Cream",
      line: "Anti Age",
      description: language === 'de'
        ? "Revitalisierende Creme mit Hyaluronsäure. Spendet intensiv Feuchtigkeit, lässt Fältchen optisch aufgepolstert wirken und verleiht der Haut ein vitales Aussehen."
        : language === 'ru' ? "Ревитализирующий крем с гиалуроновой кислотой. Интенсивно увлажняет, визуально делает морщинки менее заметными и придает коже свежий, сияющий вид."
        : "Ревіталізувальний крем з гіалуроновою кислотою. Інтенсивно зволожує, візуально робить зморшки менш помітними та надає шкірі свіжого, сяйливого вигляду.",
      image: "/Renew/renew-anti-age-produkt-4.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-4-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    {
      id: "energy-refill-cream",
      name: "Energy Refill Anti Aging Cream",
      line: "Anti Age",
      description: language === 'de'
        ? "Energiespendende Creme mit Coenzym Q10. Lässt müde wirkende Haut belebt aussehen, hilft, sie vor freien Radikalen aus der Umwelt zu schützen, und verleiht ihr frische Ausstrahlung."
        : language === 'ru' ? "Энергетический крем с коэнзимом Q10. Придает уставшей на вид коже бодрый вид, помогает защитить ее от свободных радикалов из окружающей среды и дарит свежее сияние."
        : "Енергетичний крем з коензимом Q10. Надає втомленій на вигляд шкірі бадьорого вигляду, допомагає захистити її від вільних радикалів з навколишнього середовища та дарує свіже сяйво.",
      image: "/Renew/renew-anti-age-produkt-5.webp",
      hoverImage: "/Renew/renew-anti-age-produkt-5-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    // Retinol Line
    {
      id: "rejuvenating-serum-retinol",
      name: language === 'de' ? "Retinol Anti-Aging Serum" : language === 'ru' ? "Антивозрастная сыворотка с ретинолом" : "Антивікова сироватка з ретинолом",
      line: "Retinol",
      description: language === 'de'
        ? "Konzentriertes Retinol-Serum für ein glatter und feiner wirkendes Hautbild. Kann Fältchen weniger sichtbar machen und lässt die Poren verfeinert aussehen. Abends auf die gereinigte Haut auftragen."
        : language === 'ru' ? "Концентрированная сыворотка с ретинолом для более гладкого и ровного вида кожи. Может сделать морщинки менее заметными, а поры — визуально более узкими. Наносить вечером на очищенную кожу."
        : "Концентрована сироватка з ретинолом для гладкішого та рівнішого вигляду шкіри. Може зробити зморшки менш помітними, а пори — візуально вужчими. Наносити ввечері на очищену шкіру.",
      image: "/Renew/renew-anti-aging-produkt-11.jpeg",
      hoverImage: "/Renew/renew-anti-aging-produkt-11-detail.jpeg",
      variants: [{ volume: "30ml" }]
    },
    {
      id: "rejuvenating-cream-retinol",
      name: language === 'de' ? "Retinol Anti-Aging Creme" : language === 'ru' ? "Антивозрастной крем с ретинолом" : "Антивіковий крем з ретинолом",
      line: "Retinol",
      description: language === 'de'
        ? "Retinol-Creme für die Nacht. Kann Pigmentflecken weniger sichtbar machen, sorgt für ein feiner wirkendes Hautbild und lässt feine Linien gemildert wirken. Mit Vitamin E für zusätzliche Pflege."
        : language === 'ru' ? "Ночной крем с ретинолом. Может сделать пигментные пятна менее заметными, придает коже более ровный вид и визуально смягчает мелкие морщинки. С витамином Е для дополнительного ухода."
        : "Нічний крем з ретинолом. Може зробити пігментні плями менш помітними, надає шкірі рівнішого вигляду та візуально пом'якшує дрібні зморшки. З вітаміном Е для додаткового догляду.",
      image: "/Renew/renew-anti-aging-produkt-12.jpeg",
      hoverImage: "/Renew/renew-anti-aging-produkt-12-detail.jpeg",
      variants: [{ volume: "50ml" }]
    },
    // Biorepair Pro Line
    {
      id: "aczen",
      name: "Aczen",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Pflegekonzentrat für zu Unreinheiten neigende Haut, mit Azelainsäure und Salicylsäure. Wirkt mattierend, beruhigt gerötet wirkende Haut und sorgt für ein klarer wirkendes Hautbild."
        : language === 'ru' ? "Ухаживающий концентрат для кожи, склонной к несовершенствам, с азелаиновой и салициловой кислотами. Матирует, успокаивает кожу, склонную к покраснениям, и придает ей более чистый вид."
        : "Доглядовий концентрат для шкіри, схильної до недосконалостей, з азелаїновою та саліциловою кислотами. Матує, заспокоює шкіру, схильну до почервонінь, та надає їй чистішого вигляду.",
      image: "/Renew/renew-anti-aging-produkt-13.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "biolumine",
      name: "Biolumine",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Aufhellendes Konzentrat mit Tranexamsäure. Pigmentflecken können weniger sichtbar wirken – für einen strahlenden, ebenmäßiger wirkenden Teint."
        : language === 'ru' ? "Осветляющий концентрат с транексамовой кислотой. Может сделать пигментные пятна менее заметными и придает коже сияющий, более ровный тон."
        : "Освітлювальний концентрат з транексамовою кислотою. Може зробити пігментні плями менш помітними та надає шкірі сяйливого, рівнішого тону.",
      image: "/Renew/renew-anti-aging-produkt-14.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "bioreparant",
      name: "Bioreparant",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Pflegekonzentrat mit Wachstumsfaktoren. Intensivpflege für beanspruchte, gestresste Haut – beruhigt und sorgt für ein gepflegtes, ausgeglichen wirkendes Hautbild."
        : language === 'ru' ? "Ухаживающий концентрат с факторами роста. Интенсивный уход для уставшей, подверженной стрессу кожи — успокаивает и придает ей ухоженный, ровный вид."
        : "Доглядовий концентрат з факторами росту. Інтенсивний догляд для втомленої, схильної до стресу шкіри — заспокоює та надає їй доглянутого, рівного вигляду.",
      image: "/Renew/renew-anti-aging-produkt-15.jpeg",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "botopeptide",
      name: "Botopeptide",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Peptid-Konzentrat zur Pflege mimisch beanspruchter Hautpartien. Kann Stirnfältchen und Krähenfüße weniger sichtbar machen – für ein glatter wirkendes Hautbild."
        : language === 'ru' ? "Пептидный концентрат для ухода за зонами активной мимики. Может сделать морщинки на лбу и гусиные лапки менее заметными — для более гладкого вида кожи."
        : "Пептидний концентрат для догляду за зонами активної міміки. Може зробити зморшки на лобі та гусячі лапки менш помітними — для гладкішого вигляду шкіри.",
      image: "/Renew/renew-anti-aging-produkt-16.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "dermacell",
      name: "Dermacell",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Konzentrat mit Stammzellen-Extrakt. Intensivpflege für ein frischer, jünger und dichter wirkendes Hautbild."
        : language === 'ru' ? "Концентрат с экстрактом стволовых клеток. Интенсивный уход для более свежего, молодого и плотного вида кожи."
        : "Концентрат з екстрактом стовбурових клітин. Інтенсивний догляд для свіжішого, молодшого та щільнішого вигляду шкіри.",
      image: "/Renew/renew-anti-aging-produkt-17.webp",
      variants: [{ volume: "10ml" }]
    },
    {
      id: "eyessence",
      name: "Eyessence",
      line: "Biorepair Pro",
      description: language === 'de'
        ? "Spezielles Augenkonzentrat mit Peptiden und Koffein. Lässt Schwellungen unter den Augen und dunkle Ringe weniger sichtbar wirken und kann feine Fältchen um die Augen optisch mildern."
        : language === 'ru' ? "Специальный концентрат для глаз с пептидами и кофеином. Визуально уменьшает отечность под глазами и темные круги, может сделать мелкие морщинки вокруг глаз менее заметными."
        : "Спеціальний концентрат для очей з пептидами та кофеїном. Візуально зменшує набряклість під очима та темні кола, може зробити дрібні зморшки навколо очей менш помітними.",
      image: "/Renew/renew-anti-aging-produkt-18.webp",
      variants: [{ volume: "10ml" }]
    }
  ];

  return (
    <div className="relative min-h-screen">
      <ProductLineSchema lineName="Anti-Aging" products={products.map(p => ({ name: p.name, image: p.image }))} />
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
              {language === 'de' ? "Anti-Aging Pflege" : language === 'ru' ? "Антивозрастной уход" : "Антивіковий догляд"}
            </h1>
            <p className="text-lg text-brand-coffee/80 max-w-3xl mx-auto leading-relaxed">
              {language === 'de'
                ? "Umfassende Anti-Aging-Pflege mit vier spezialisierten Linien: Golden Age für reife Haut 50+, Anti Age für erste sichtbare Zeichen der Hautalterung 35+, Retinol für ein glatter und feiner wirkendes Hautbild und Biorepair Pro - professionelle Pflegekonzentrate für gezielte kosmetische Anwendungen."
                : language === 'ru' ? "Комплексный антивозрастной уход с четырьмя специализированными линиями: Golden Age для зрелой кожи 50+, Anti Age для первых видимых признаков старения 35+, Retinol для более гладкого и ровного вида кожи и Biorepair Pro - профессиональные ухаживающие концентраты для целевых косметических процедур."
                : "Комплексний антивіковий догляд з чотирма спеціалізованими лініями: Golden Age для зрілої шкіри 50+, Anti Age для перших видимих ознак старіння 35+, Retinol для гладкішого та рівнішого вигляду шкіри та Biorepair Pro - професійні доглядові концентрати для цільових косметичних процедур."}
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

export default AntiAging;
