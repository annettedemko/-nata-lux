'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Sun, Zap, Droplet, Activity } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { ProcedureSchema } from '@/components/ProcedureSchema';

const Lichttherapie = () => {
  const { language } = useLanguage();
  // Schema section with 2 images
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/biostrom-zertifikat-muenchen.webp', '/lichttherapie-zertifikat-muenchen.jpg']}
      russianImages={['/biostrom-lichttherapie.webp', '/lichttherapie-led-muenchen.jpeg']}
      ukrainianImages={['/biostrom-lichttherapie-ua.webp', '/lichttherapie-led-muenchen-ua.webp']}
      altTextGerman="LED-Lichtanwendung Schema"
      altTextRussian="Схема LED-процедуры"
      altTextUkrainian="Схема LED-процедури"
      scale={0.5}
    />
  );

  // Custom section for recommended combinations
  const RecommendedServices = () => (
    <div className="mt-12">
      <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6 text-center">
        {language === 'de' ? 'Empfohlene Kombinationen' : language === 'ru' ? 'Рекомендуемые комбинации' : 'Рекомендовані комбінації'}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard
          title={language === 'de' ? 'Biostrom' : language === 'ru' ? 'Биотоки' : 'Біоструми'}
          description={language === 'de' ? 'Sanfte Mikrostrom-Anwendung für ein frischer wirkendes Hautbild' : language === 'ru' ? 'Мягкая микротоковая процедура для более свежего вида кожи' : 'М\'яка мікрострумова процедура для свіжішого вигляду шкіри'}
          icon={Activity}
          href="/services/apparative-anti-aging/biostrom"
          image="/apparative-anti-aging-geraet-muenchen.webp"
        />
        <ServiceCard
          title={language === 'de' ? 'Phonophorese' : language === 'ru' ? 'Фонофорез' : 'Фонофорез'}
          description={language === 'de' ? 'Ultraschall-Pflege mit hochwertigen Wirkstoffen' : language === 'ru' ? 'Ультразвуковой уход с активными веществами' : 'Ультразвуковий догляд з активними речовинами'}
          icon={Droplet}
          href="/services/phonophorese"
          image="/ultraschall-gesichtsbehandlung-muenchen.jpeg"
        />
        <ServiceCard
          title="RF-Lifting"
          description={language === 'de' ? 'Radiofrequenz für ein strafferes Hautbild' : language === 'ru' ? 'Радиочастоты для более подтянутого вида кожи' : 'Радіочастоти для підтягнутішого вигляду шкіри'}
          icon={Zap}
          href="/services/apparative-anti-aging/rf-lifting"
          image="/rf-lifting-behandlung-muenchen.jpeg"
        />
      </div>
    </div>
  );

  return (
    <ServicePageLayout
      icon={Sun}
      title={language === 'de' ? "Lichttherapie – LED-Lichtanwendung in München" : language === 'ru' ? "Светотерапия – LED-процедура в Мюнхене" : "Світлотерапія – LED-процедура у Мюнхені"}
      subtitle={language === 'de'
        ? "Sanfte Pflege mit LED-Licht für ein frisch und gepflegt wirkendes Hautbild – Ihre Kosmetik in München-Haidhausen"
        : language === 'ru' ? "Мягкий уход с LED-светом для свежего и ухоженного вида кожи – Ваша косметология в Мюнхене-Хайдхаузен"
        : "М’який догляд з LED-світлом для свіжого та доглянутого вигляду шкіри – Ваша косметологія у Мюнхені-Хайдхаузен"}
      aboutTitle={language === 'de' ? "Was ist die LED-Lichtanwendung?" : language === 'ru' ? "Что такое LED-процедура?" : "Що таке LED-процедура?"}
      aboutDescription={language === 'de' ? [
        'Die LED-Lichtanwendung (bei uns „Lichttherapie“ genannt) ist eine moderne, nicht-invasive Methode der apparativen Kosmetik, bei der LED-Licht unterschiedlicher Wellenlängen zur Pflege des Hautbildes eingesetzt wird. In unserem Kosmetikstudio in München-Haidhausen arbeiten wir mit professionellen LED-Systemen, die eine präzise Einstellung der Lichtintensität ermöglichen.',
        'Je nach Wellenlänge wird jede Lichtfarbe für unterschiedliche kosmetische Ziele eingesetzt:',
        '🔴 Rotes Licht (620-750 nm) — wird in der kosmetischen Anti-Aging-Pflege eingesetzt, für ein glatter, straffer und frischer wirkendes Hautbild.',
        '🔵 Blaues Licht (405-470 nm) — wird als klärende Pflege für zu Unreinheiten neigende Haut eingesetzt, für ein reiner und ausgeglichener wirkendes Hautbild.',
        '🟢 Grünes Licht (495-570 nm) — wird für einen ebenmäßiger wirkenden Teint eingesetzt; Pigmentflecken können optisch weniger auffallen.',
        '🟡 Gelbes Licht (570-620 nm) — wird als beruhigende Pflege eingesetzt, ideal für empfindliche, zu Rötungen neigende Haut.',
        'Die LED-Lichtanwendung wird als angenehm und entspannend empfunden und ist besonders schonend – sie arbeitet ohne UV-Strahlung und ohne nennenswerte Wärmeentwicklung. Anders als bei IPL (Intense Pulsed Light) oder Laser-Behandlungen gibt es in der Regel keine Ausfallzeiten. Die Behandlung ist für viele Hauttypen (auch dunkle Haut) und Altersgruppen geeignet.',
        'Viele unserer Kunden aus München und Umgebung schätzen die LED-Lichtanwendung als sanfte Pflege für ein strahlendes, gepflegtes Hautbild – ob bei zu Unreinheiten neigender Haut, ersten sichtbaren Zeichen der Hautalterung, Pigmentflecken, empfindlicher Haut oder einfach für einen frischen, ebenmäßig wirkenden Teint.',
        'Ob als eigenständige Behandlung oder in Kombination mit Mikrostrom-Anwendung, Phonophorese, RF-Lifting oder Gesichtsreinigung – die LED-Lichtanwendung in München ist eine vielseitige und besonders schonende Methode für ein frisch und gepflegt wirkendes Hautbild.'
      ] : language === 'ru' ? [
        'LED-процедура (у нас — «светотерапия») — это современный неинвазивный метод аппаратной косметологии, при котором LED-свет разных длин волн используется для ухода за кожей. В нашей косметологической студии в Мюнхене-Хайдхаузен мы работаем с профессиональными LED-системами, позволяющими точно настраивать интенсивность света.',
        'В зависимости от длины волны каждый цвет света используется для разных косметических задач:',
        '🔴 Красный свет (620-750 нм) — используется в косметическом anti-age уходе для более гладкого, подтянутого и свежего вида кожи.',
        '🔵 Синий свет (405-470 нм) — используется как очищающий уход для кожи, склонной к несовершенствам, для более чистого и ровного вида кожи.',
        '🟢 Зелёный свет (495-570 нм) — используется для более ровного вида тона кожи; пигментные пятна могут стать визуально менее заметными.',
        '🟡 Жёлтый свет (570-620 нм) — используется как успокаивающий уход, идеален для чувствительной кожи, склонной к покраснениям.',
        'LED-процедура ощущается приятной и расслабляющей и особенно бережна: без УФ-излучения и без заметного нагрева. В отличие от IPL или лазера, как правило, не требует периода восстановления. Подходит для многих типов кожи и возрастов.',
        'Многие наши клиенты из Мюнхена ценят LED-процедуру как мягкий уход для сияющей, ухоженной кожи — при коже, склонной к несовершенствам, первых видимых возрастных изменениях, пигментации или чувствительной коже.',
        'Как самостоятельная процедура или в комбинации с микротоками, фонофорезом, RF-лифтингом — LED-процедура в Мюнхене является универсальным и особенно бережным методом ухода для свежего, ухоженного вида кожи.'
      ] : [
        'LED-процедура (у нас — «світлотерапія») — це сучасний неінвазивний метод апаратної косметології, при якому LED-світло різних довжин хвиль використовується для догляду за шкірою. У нашій косметологічній студії у Мюнхені-Хайдхаузен ми працюємо з професійними LED-системами, що дозволяють точно налаштовувати інтенсивність світла.',
        'Залежно від довжини хвилі кожен колір світла використовується для різних косметичних завдань:',
        '🔴 Червоне світло (620-750 нм) — використовується в косметичному anti-age догляді для гладшого, підтягнутішого та свіжішого вигляду шкіри.',
        '🔵 Синє світло (405-470 нм) — використовується як очищувальний догляд для шкіри, схильної до недосконалостей, для чистішого та рівнішого вигляду шкіри.',
        '🟢 Зелене світло (495-570 нм) — використовується для рівнішого вигляду тону шкіри; пігментні плями можуть стати візуально менш помітними.',
        '🟡 Жовте світло (570-620 нм) — використовується як заспокійливий догляд, ідеальне для чутливої шкіри, схильної до почервонінь.',
        'LED-процедура відчувається приємною та розслаблюючою і особливо дбайлива: без УФ-випромінювання та без помітного нагріву. На відміну від IPL або лазера, як правило, не потребує періоду відновлення. Підходить для багатьох типів шкіри та віку.',
        'Багато наших клієнтів з Мюнхена цінують LED-процедуру як м’який догляд для сяючої, доглянутої шкіри — при шкірі, схильній до недосконалостей, перших видимих вікових змінах, пігментації або чутливій шкірі.',
        'Як самостійна процедура або в комбінації з мікрострумами, фонофорезом, RF-ліфтингом — LED-процедура у Мюнхені є універсальним та особливо дбайливим методом догляду для свіжого, доглянутого вигляду шкіри.'
      ]}
      benefits={language === 'de' ? [
        'Für ein straffer und frischer wirkendes Hautbild',
        'Kann feine Linien und Fältchen weniger sichtbar machen',
        'Klärende Pflege für zu Unreinheiten neigende Haut (blaues Licht)',
        'Kann Rötungen und Unebenheiten im Hautbild optisch mildern',
        'Pigment- und Altersflecken können optisch weniger auffallen',
        'Pflege für empfindliche, zu Rötungen neigende Haut',
        'Beruhigende Pflege nach ästhetischen Behandlungen',
        'Belebende Pflege für einen frischen Teint',
        'Gleichmäßig und strahlend wirkender Teint, "Glow-Effekt"',
        'Für ein strafferes, elastischeres Hautgefühl',
        'Kann die Augenpartie frischer und weniger müde wirken lassen',
        'Beruhigende Pflege für gestresste Haut',
        'Angenehm, entspannend und schonend',
        'Ohne UV-Strahlung und ohne Hitzeentwicklung',
        'In der Regel keine Ausfallzeiten – direkt danach gesellschaftsfähig',
        'Kombinierbar mit Mikrostrom-Anwendung, Phonophorese, RF-Lifting',
        'Geeignet für viele Hauttypen und Altersgruppen, auch für dunkle Haut',
        'Bewährte Methode der apparativen Kosmetik'
      ] : language === 'ru' ? [
        'Для более подтянутого и свежего вида кожи',
        'Морщины могут стать менее заметными',
        'Очищающий уход для кожи, склонной к несовершенствам (синий свет)',
        'Может визуально смягчить покраснения и неровности кожи',
        'Пигментные и возрастные пятна могут стать визуально менее заметными',
        'Уход за чувствительной кожей, склонной к покраснениям',
        'Успокаивающий уход после косметических процедур',
        'Освежающий уход для свежего цвета лица',
        'Ровный, сияющий на вид цвет лица и "glow-эффект"',
        'Для ощущения более подтянутой, эластичной кожи',
        'Зона вокруг глаз может выглядеть свежее и менее уставшей',
        'Успокаивающий уход для уставшей кожи',
        'Приятно, расслабляюще и бережно',
        'Без УФ-излучения и без нагрева',
        'Как правило, без периода восстановления',
        'Комбинируется с микротоками, фонофорезом, RF-лифтингом',
        'Подходит для многих типов кожи и возрастов',
        'Проверенный метод аппаратной косметологии'
      ] : [
        'Для підтягнутішого та свіжішого вигляду шкіри',
        'Зморшки можуть стати менш помітними',
        'Очищувальний догляд за шкірою, схильною до недосконалостей (синє світло)',
        'Може візуально пом’якшити почервоніння та нерівності шкіри',
        'Пігментні та вікові плями можуть стати візуально менш помітними',
        'Догляд за чутливою шкірою, схильною до почервонінь',
        'Заспокійливий догляд після косметичних процедур',
        'Освіжаючий догляд для свіжого кольору обличчя',
        'Рівний, сяючий на вигляд колір обличчя та "glow-ефект"',
        'Для відчуття підтягнутішої, еластичнішої шкіри',
        'Зона навколо очей може виглядати свіжішою та менш втомленою',
        'Заспокійливий догляд для втомленої шкіри',
        'Приємно, розслаблююче та дбайливо',
        'Без УФ-випромінювання та без нагріву',
        'Як правило, без періоду відновлення',
        'Поєднується з мікрострумами, фонофорезом, RF-ліфтингом',
        'Підходить для багатьох типів шкіри та віку',
        'Перевірений метод апаратної косметології'
      ]}
      steps={language === 'de' ? [
        {
          title: '1. Kostenlose Beratung und Hautanalyse',
          description: 'Zu Beginn analysieren wir Ihren Hauttyp, Ihre Hautbedürfnisse (Unreinheiten, Fältchen, Pigmentierung, Rötungen etc.) und Ihre individuellen Wünsche. Basierend darauf wählen wir die passende Lichtfarbe bzw. Lichtfarbenkombination für Sie aus.'
        },
        {
          title: '2. Gründliche Hautreinigung und Vorbereitung',
          description: 'Die Haut wird sanft aber gründlich von Make-up, Talg, Schmutz und abgestorbenen Hautschüppchen befreit. Eine saubere Haut ist die beste Voraussetzung für die anschließende Lichtanwendung.'
        },
        {
          title: '3. Schutzbrille anlegen',
          description: 'Sie erhalten eine spezielle Schutzbrille, um Ihre Augen vor dem hellen LED-Licht zu schützen. Die Brille ist angenehm zu tragen und ermöglicht es Ihnen, während der Behandlung zu entspannen.'
        },
        {
          title: '4. LED-Lichtbehandlung (20-40 Minuten)',
          description: 'Sie liegen bequem auf unserer Behandlungsliege, während das LED-Panel über Ihr Gesicht positioniert wird. Die Behandlung wird meist als sehr angenehm empfunden – Sie spüren in der Regel lediglich eine sanfte Wärme. Viele Kunden schlafen dabei ein.'
        },
        {
          title: '5. Abschlusspflege und optionale Zusatzbehandlungen',
          description: 'Nach der Lichtbehandlung tragen wir eine beruhigende Maske oder hochwertiges Serum auf. Optional kann die LED-Lichtanwendung mit Mikrostrom-Anwendung, Phonophorese oder RF-Lifting kombiniert werden.'
        },
        {
          title: '6. Pflegeempfehlungen und Behandlungsplan',
          description: 'Sie erhalten individuelle Empfehlungen für Ihre häusliche Pflege sowie einen Plan für Folgebehandlungen. Je nach Ziel empfehlen wir in der Regel 8-10 Behandlungen, 1-3× pro Woche.'
        }
      ] : language === 'ru' ? [
        {
          title: '1. Бесплатная консультация и анализ кожи',
          description: 'В начале мы анализируем ваш тип кожи, потребности (несовершенства, морщинки, пигментация, покраснения) и пожелания. На основе этого подбираем подходящий цвет или комбинацию цветов света.'
        },
        {
          title: '2. Тщательное очищение и подготовка кожи',
          description: 'Кожа мягко, но тщательно очищается от макияжа, кожного сала и загрязнений. Чистая кожа — лучшая подготовка к последующей LED-процедуре.'
        },
        {
          title: '3. Защитные очки',
          description: 'Вы получаете специальные защитные очки для защиты глаз от яркого LED-света. Очки удобные и позволяют расслабиться во время процедуры.'
        },
        {
          title: '4. LED-процедура (20-40 минут)',
          description: 'Вы удобно лежите, пока LED-панель располагается над вашим лицом. Процедура обычно ощущается очень приятной — как правило, вы чувствуете лишь мягкое тепло. Многие клиенты засыпают.'
        },
        {
          title: '5. Завершающий уход',
          description: 'После LED-процедуры наносим успокаивающую маску или сыворотку. По желанию LED-процедуру можно комбинировать с микротоками, фонофорезом или RF-лифтингом.'
        },
        {
          title: '6. Рекомендации по уходу и план процедур',
          description: 'Вы получите индивидуальные рекомендации по домашнему уходу и план последующих процедур. В зависимости от цели обычно рекомендуем 8-10 процедур, 1-3 раза в неделю.'
        }
      ] : [
        {
          title: '1. Безкоштовна консультація та аналіз шкіри',
          description: 'На початку ми аналізуємо ваш тип шкіри, потреби (недосконалості, зморшки, пігментація, почервоніння) та побажання. На основі цього підбираємо відповідний колір або комбінацію кольорів світла.'
        },
        {
          title: '2. Ретельне очищення та підготовка шкіри',
          description: 'Шкіра м\'яко, але ретельно очищується від макіяжу, шкірного сала та забруднень. Чиста шкіра — найкраща підготовка до подальшої LED-процедури.'
        },
        {
          title: '3. Захисні окуляри',
          description: 'Ви отримуєте спеціальні захисні окуляри для захисту очей від яскравого LED-світла. Окуляри зручні та дозволяють розслабитися під час процедури.'
        },
        {
          title: '4. LED-процедура (20-40 хвилин)',
          description: 'Ви зручно лежите, поки LED-панель розташовується над вашим обличчям. Процедура зазвичай відчувається дуже приємною — як правило, ви відчуваєте лише м\'яке тепло. Багато клієнтів засинають.'
        },
        {
          title: '5. Завершальний догляд',
          description: 'Після LED-процедури наносимо заспокійливу маску або сироватку. За бажанням LED-процедуру можна поєднувати з мікрострумами, фонофорезом або RF-ліфтингом.'
        },
        {
          title: '6. Рекомендації з догляду та план процедур',
          description: 'Ви отримаєте індивідуальні рекомендації з домашнього догляду та план наступних процедур. Залежно від мети зазвичай рекомендуємо 8-10 процедур, 1-3 рази на тиждень.'
        }
      ]}
      priceSection="apparative-antiaging"
      contraindications={language === 'de' ? [
        'Schwangerschaft',
        'Einnahme von photosensibilisierenden Medikamenten',
        'Epilepsie',
        'Aktive Hautinfektionen',
        'Frische Bräune oder Solarium',
        'Hautkrebs'
      ] : language === 'ru' ? [
        'Беременность',
        'Приём фотосенсибилизирующих препаратов',
        'Эпилепсия',
        'Активные кожные инфекции',
        'Свежий загар или солярий',
        'Рак кожи'
      ] : [
        'Вагітність',
        'Прийом фотосенсибілізуючих препаратів',
        'Епілепсія',
        'Активні шкірні інфекції',
        'Свіжа засмага або солярій',
        'Рак шкіри'
      ]}
      faq={language === 'de' ? [
        {
          q: 'Welche Lichtfarbe passt zu meinen Hautbedürfnissen?',
          a: `🔴 Rotes Licht für die Anti-Aging-Pflege und ein glatter, straffer wirkendes Hautbild.

🔵 Blaues Licht für zu Unreinheiten neigende Haut.

🟢 Grünes Licht für einen ebenmäßiger wirkenden Teint bei Pigmentflecken.

🟡 Gelbes Licht für empfindliche, zu Rötungen neigende Haut.

Oft kombinieren wir mehrere Farben – individuell auf Ihre Haut abgestimmt.`
        },
        {
          q: 'Wie viele Sitzungen brauche ich für sichtbare Ergebnisse?',
          a: 'Wir empfehlen in der Regel eine Kur von 8–10 Behandlungen, 1–3× pro Woche. Erste Veränderungen im Hautbild sind oft nach 4-6 Sitzungen sichtbar. Um das Ergebnis zu erhalten, empfehlen wir Erhaltungsbehandlungen alle 2-4 Wochen. Ergebnisse sind individuell verschieden.'
        },
        {
          q: 'Ist die LED-Lichtanwendung unangenehm?',
          a: 'In der Regel nicht. Die meisten Kunden spüren höchstens eine sanfte Wärme. Viele schlafen dabei sogar ein. Keine UV-Strahlung und keine intensive Hitze wie bei IPL oder Laser.'
        },
        {
          q: 'Wann sehe ich erste Ergebnisse?',
          a: 'Das ist individuell verschieden. Bei zu Unreinheiten neigender Haut kann das Hautbild oft nach 2-4 Behandlungen klarer wirken. Bei der Anti-Aging-Pflege wirkt die Haut häufig schon nach der ersten Behandlung frischer, ein straffer wirkendes Hautbild zeigt sich meist nach 6-8 Behandlungen. Pigmentflecken können oft nach 4-6 Behandlungen optisch weniger auffallen.'
        },
        {
          q: 'Gibt es Ausfallzeiten oder unerwünschte Reaktionen?',
          a: 'In der Regel nicht. Die Behandlung ist meist gut verträglich, Rötungen oder Schwellungen treten selten auf. Sie können in der Regel direkt danach Make-up auftragen und arbeiten gehen. Ideal für Menschen mit vollem Terminkalender.'
        },
        {
          q: 'Ist die LED-Lichtanwendung das gleiche wie IPL oder Laser?',
          a: 'Nein. LED ist sanftes Licht ohne nennenswerte Wärmeentwicklung und in der Regel ohne Ausfallzeiten. IPL und Laser arbeiten mit intensiver Hitze. LED ist besonders schonend und für viele Hauttypen geeignet.'
        },
        {
          q: 'Kann ich die LED-Lichtanwendung mit anderen Behandlungen kombinieren?',
          a: 'Ja! Besonders empfehlenswert mit Mikrostrom-Anwendung für ein frischer wirkendes Hautbild, Phonophorese für eine intensive Wirkstoffpflege, RF-Lifting für ein straffer wirkendes Hautbild oder Gesichtsreinigung.'
        },
        {
          q: 'Ist die LED-Lichtanwendung für alle Hauttypen geeignet?',
          a: 'Sie eignet sich für die meisten Hauttypen und -töne (auch dunkle Haut), anders als IPL/Laser. Auch ideal für empfindliche, zu Rötungen neigende Haut. Ob die Anwendung für Sie geeignet ist, klären wir im Beratungsgespräch.'
        }
      ] : language === 'ru' ? [
        {
          q: 'Какой цвет света подходит для моей кожи?',
          a: `🔴 Красный свет для anti-age ухода и более подтянутого вида кожи.

🔵 Синий свет для кожи, склонной к несовершенствам.

🟢 Зелёный свет для более ровного вида тона при пигментации.

🟡 Жёлтый свет для чувствительной кожи, склонной к покраснениям.

Часто комбинируем несколько цветов.`
        },
        {
          q: 'Сколько сеансов нужно для видимых результатов?',
          a: 'Обычно рекомендуем курс из 8–10 процедур, 1–3 раза в неделю. Первые изменения внешнего вида кожи часто заметны после 4-6 сеансов. Для сохранения результата — поддерживающие процедуры каждые 2-4 недели. Результаты индивидуальны.'
        },
        {
          q: 'Неприятна ли LED-процедура?',
          a: 'Как правило, нет. Большинство клиентов ощущает максимум мягкое тепло. Многие даже засыпают. Без УФ-излучения и без интенсивного нагрева, как при IPL или лазере.'
        },
        {
          q: 'Когда я увижу первые результаты?',
          a: 'Это индивидуально. При коже, склонной к несовершенствам, она часто выглядит чище после 2-4 процедур. При anti-age уходе кожа нередко выглядит свежее уже после первой процедуры, более подтянутый вид — обычно после 6-8. Пигментные пятна часто становятся визуально менее заметными после 4-6 процедур.'
        },
        {
          q: 'Есть ли период восстановления или нежелательные реакции?',
          a: 'Как правило, нет. Процедура обычно хорошо переносится, покраснения или отёки возникают редко. Как правило, можно сразу наносить макияж и идти на работу. Идеально для занятых людей.'
        },
        {
          q: 'LED-процедура — это то же самое, что IPL или лазер?',
          a: 'Нет. LED — это мягкий свет без заметного нагрева и, как правило, без периода восстановления. IPL и лазер работают с интенсивным нагревом. LED особенно бережен и подходит для многих типов кожи.'
        },
        {
          q: 'Можно ли комбинировать LED-процедуру с другими процедурами?',
          a: 'Да! Особенно рекомендуем с микротоками для более свежего вида кожи, фонофорезом для интенсивного ухода с активными веществами, RF-лифтингом для более подтянутого вида кожи или чисткой лица.'
        },
        {
          q: 'Подходит ли LED-процедура для всех типов кожи?',
          a: 'Она подходит для большинства типов и оттенков кожи (включая тёмную), в отличие от IPL/лазера. Также идеальна для чувствительной кожи, склонной к покраснениям. Подходит ли процедура вам, мы уточним на консультации.'
        }
      ] : [
        {
          q: 'Який колір світла підходить для моєї шкіри?',
          a: `🔴 Червоне світло для anti-age догляду та підтягнутішого вигляду шкіри.

🔵 Синє світло для шкіри, схильної до недосконалостей.

🟢 Зелене світло для рівнішого вигляду тону при пігментації.

🟡 Жовте світло для чутливої шкіри, схильної до почервонінь.

Часто поєднуємо кілька кольорів.`
        },
        {
          q: 'Скільки сеансів потрібно для видимих результатів?',
          a: 'Зазвичай рекомендуємо курс із 8–10 процедур, 1–3 рази на тиждень. Перші зміни зовнішнього вигляду шкіри часто помітні після 4-6 сеансів. Для збереження результату — підтримуючі процедури кожні 2-4 тижні. Результати індивідуальні.'
        },
        {
          q: 'Чи неприємна LED-процедура?',
          a: 'Як правило, ні. Більшість клієнтів відчуває щонайбільше м\'яке тепло. Багато хто навіть засинає. Без УФ-випромінювання та без інтенсивного нагріву, як при IPL або лазері.'
        },
        {
          q: 'Коли я побачу перші результати?',
          a: 'Це індивідуально. Шкіра, схильна до недосконалостей, часто виглядає чистішою після 2-4 процедур. При anti-age догляді шкіра нерідко виглядає свіжішою вже після першої процедури, підтягнутіший вигляд — зазвичай після 6-8. Пігментні плями часто стають візуально менш помітними після 4-6 процедур.'
        },
        {
          q: 'Чи є період відновлення або небажані реакції?',
          a: 'Як правило, ні. Процедура зазвичай добре переноситься, почервоніння чи набряки виникають рідко. Як правило, можна одразу наносити макіяж та йти на роботу. Ідеально для зайнятих людей.'
        },
        {
          q: 'LED-процедура — це те саме, що IPL або лазер?',
          a: 'Ні. LED — це м\'яке світло без помітного нагріву та, як правило, без періоду відновлення. IPL та лазер працюють з інтенсивним нагрівом. LED особливо дбайливий та підходить для багатьох типів шкіри.'
        },
        {
          q: 'Чи можна поєднувати LED-процедуру з іншими процедурами?',
          a: 'Так! Особливо рекомендуємо з мікрострумами для свіжішого вигляду шкіри, фонофорезом для інтенсивного догляду з активними речовинами, RF-ліфтингом для підтягнутішого вигляду шкіри або чисткою обличчя.'
        },
        {
          q: 'Чи підходить LED-процедура для всіх типів шкіри?',
          a: 'Вона підходить для більшості типів та відтінків шкіри (включно з темною), на відміну від IPL/лазера. Також ідеальна для чутливої шкіри, схильної до почервонінь. Чи підходить процедура саме вам, ми з\'ясуємо на консультації.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      additionalSections={<RecommendedServices />}
      ctaTitle={language === 'de' ? "Bereit für ein strahlendes, gepflegtes Hautbild in München?" : language === 'ru' ? "Готовы к сияющей, ухоженной коже в Мюнхене?" : "Готові до сяючої, доглянутої шкіри у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre LED-Lichtanwendung in unserem Studio in München-Haidhausen und gönnen Sie Ihrer Haut eine sanfte Pflege mit Licht – angenehm und für viele Hauttypen geeignet. Kostenlose Beratung inklusive!"
        : language === 'ru' ? "Запишитесь на LED-процедуру в нашей студии в Мюнхене-Хайдхаузен и подарите коже мягкий уход светом — приятно и подходит для многих типов кожи. Бесплатная консультация включена!"
        : "Запишіться на LED-процедуру в нашій студії у Мюнхені-Хайдхаузен та подаруйте шкірі м’який догляд світлом — приємно та підходить для багатьох типів шкіри. Безкоштовна консультація включена!"}
    />
  );
};

export default Lichttherapie;
