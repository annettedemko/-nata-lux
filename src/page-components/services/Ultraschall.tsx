'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Waves, Droplet, Zap, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';

const Ultraschall = () => {
  const { language } = useLanguage();
  // Custom sections component for procedure links
  const UltraschallProcedures = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-heading font-bold text-brand-espresso mb-8">
        {language === 'de' ? 'Unsere Ultraschall-Behandlungen in München' : language === 'ru' ? 'Наши ультразвуковые процедуры в Мюнхене' : 'Наші ультразвукові процедури у Мюнхені'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard
          title={language === 'de' ? 'Phonophorese' : language === 'ru' ? 'Фонофорез' : 'Фонофорез'}
          description={language === 'de'
            ? 'Intensive Wirkstoffpflege mit Ultraschall'
            : language === 'ru' ? 'Интенсивный уход с активными веществами и ультразвуком'
            : 'Інтенсивний догляд з активними речовинами та ультразвуком'}
          icon={Droplet}
          href="/services/phonophorese"
          image="/ultraschall-gesichtsbehandlung-muenchen.jpeg"
        />
        <ServiceCard
          title={language === 'de' ? 'Kavitation' : language === 'ru' ? 'Кавитация' : 'Кавітація'}
          description={language === 'de'
            ? 'Nicht-invasive kosmetische Ultraschall-Anwendung für den Körper'
            : language === 'ru' ? 'Неинвазивная косметическая ультразвуковая процедура для тела'
            : 'Неінвазивна косметична ультразвукова процедура для тіла'}
          icon={Zap}
          href="/services/koerperbehandlungen/kavitation"
          image="/ultraschall-kavitation-muenchen.jpeg"
        />
        <ServiceCard
          title={language === 'de' ? 'Gesichtsreinigung' : language === 'ru' ? 'Чистка лица' : 'Чистка обличчя'}
          description={language === 'de'
            ? 'Sanfte Tiefenreinigung mit Ultraschall'
            : language === 'ru' ? 'Мягкое глубокое очищение ультразвуком'
            : 'М\'яке глибоке очищення ультразвуком'}
          icon={Sparkles}
          href="/services/gesichtsreinigung"
          image="/gesichtsbehandlung-apparativ.jpg"
        />
      </div>

      <div className="mt-8 p-6 bg-brand-gold/5 rounded-lg border border-brand-gold/20">
        <p className="text-brand-espresso/90 leading-relaxed">
          {language === 'de'
            ? '💡 Alle drei Verfahren nutzen die gleiche physikalische Grundlage — die Wirkung von Ultraschallwellen — unterscheiden sich jedoch in der Frequenz, Intensität, Tiefe, Behandlungszielen und verwendeten Präparaten. Während Phonophorese auf intensive Wirkstoffpflege und Anti-Aging-Pflege abzielt, ist Kavitation eine kosmetische Anwendung für den Körper, und die Ultraschall-Gesichtsreinigung dient der gründlichen, aber sanften Hautreinigung für ein verfeinert wirkendes Porenbild.'
            : language === 'ru' ? '💡 Все три метода используют одну и ту же физическую основу — действие ультразвуковых волн, но различаются по частоте, интенсивности, глубине, целям воздействия и применяемым препаратам. В то время как фонофорез направлен на интенсивный уход с активными веществами и anti-age уход, кавитация — это косметическая процедура для тела, а ультразвуковая чистка лица — тщательное, но деликатное очищение, после которого поры выглядят менее заметными.'
            : '💡 Усі три методи використовують одну й ту саму фізичну основу — дію ультразвукових хвиль, але відрізняються за частотою, інтенсивністю, глибиною, цілями впливу та застосовуваними препаратами. В той час як фонофорез спрямований на інтенсивний догляд з активними речовинами та anti-age догляд, кавітація — це косметична процедура для тіла, а ультразвукове чищення обличчя — ретельне, але делікатне очищення, після якого пори виглядають менш помітними.'
          }
        </p>
      </div>
    </div>
  );

  return (
    <ServicePageLayout
      icon={Waves}
      title={language === 'de' ? "Ultraschall-Behandlungen in München — Moderne Technologien für die Hautpflege" : language === 'ru' ? "Ультразвуковые процедуры в Мюнхене — Современные технологии ухода за кожей" : "Ультразвукові процедури у Мюнхені — Сучасні технології догляду за шкірою"}
      subtitle={language === 'de' ? "Moderne, nicht-invasive Behandlungen für Gesicht und Körper in München-Haidhausen" : language === 'ru' ? "Современные неинвазивные процедуры для лица и тела в Мюнхене-Хайдхаузен" : "Сучасні неінвазивні процедури для обличчя та тіла у Мюнхені-Хайдхаузен"}
      aboutTitle={language === 'de' ? "Was sind Ultraschall-Behandlungen und wie funktionieren sie?" : language === 'ru' ? "Что такое ультразвуковые процедуры и как они проходят?" : "Що таке ультразвукові процедури та як вони проходять?"}
      aboutDescription={[
        language === 'de'
          ? 'Kosmetische Ultraschall-Behandlungen nutzen hochfrequente Schallwellen, die sanfte Mikrovibrationen auf der Haut erzeugen. Diese werden wie eine feine Mikromassage empfunden und können die Haut frischer, glatter und gepflegter wirken lassen — sanft und angenehm.'
          : language === 'ru' ? 'Косметические ультразвуковые процедуры используют высокочастотные волны, создающие мягкие микровибрации на коже. Они ощущаются как лёгкий микромассаж, и кожа может выглядеть свежее, более гладкой и ухоженной — мягко и комфортно.'
          : 'Косметичні ультразвукові процедури використовують високочастотні хвилі, що створюють м’які мікровібрації на шкірі. Вони відчуваються як легкий мікромасаж, і шкіра може виглядати свіжішою, гладшою та доглянутішою — м’яко та комфортно.',

        language === 'de'
          ? 'Wir bieten drei Arten: Phonophorese (Anti-Aging-Pflege), Kavitation (Anwendung für den Körper) und Gesichtsreinigung (gründliche Reinigung).'
          : language === 'ru' ? 'Мы предлагаем три вида: фонофорез (anti-age уход), кавитация (процедура для тела) и чистка лица (тщательное очищение).'
          : 'Ми пропонуємо три види: фонофорез (anti-age догляд), кавітація (процедура для тіла) та чищення обличчя (ретельне очищення).'
      ]}
      benefits={[
        language === 'de' ? 'Belebende Mikromassage für einen frischen Teint' : language === 'ru' ? 'Освежающий микромассаж для свежего цвета лица' : 'Освіжаючий мікромасаж для свіжого кольору обличчя',
        language === 'de' ? 'Für ein straffer und frischer wirkendes Hautbild' : language === 'ru' ? 'Для более подтянутого и свежего вида кожи' : 'Для підтягнутішого та свіжішого вигляду шкіри',
        language === 'de' ? 'Unterstützt die Aufnahme von Pflegewirkstoffen bei Phonophorese' : language === 'ru' ? 'Помогает впитыванию ухаживающих веществ при фонофорезе' : 'Допомагає вбиранню доглядових речовин при фонофорезі',
        language === 'de' ? 'Pflegt und belebt die Haut' : language === 'ru' ? 'Ухаживает за кожей и освежает её' : 'Доглядає за шкірою та освіжає її',
        language === 'de' ? 'Das Gesicht kann weniger geschwollen wirken' : language === 'ru' ? 'Лицо может выглядеть менее отёчным' : 'Обличчя може виглядати менш набряклим',
        language === 'de' ? 'Sanfte, entspannende Mikromassage' : language === 'ru' ? 'Мягкий расслабляющий микромассаж' : 'М\'який розслаблюючий мікромасаж',
        language === 'de' ? 'Für ein angenehm beruhigtes Hautgefühl' : language === 'ru' ? 'Для ощущения успокоенной кожи' : 'Для відчуття заспокоєної шкіри',
        language === 'de' ? 'Für ein verfeinert wirkendes Porenbild und eine glatter wirkende Hautstruktur' : language === 'ru' ? 'Поры выглядят менее заметными, рельеф — более гладким' : 'Пори виглядають менш помітними, рельєф — гладшим',
        language === 'de' ? 'Nicht-invasive kosmetische Körperanwendung (Kavitation)' : language === 'ru' ? 'Неинвазивная косметическая процедура для тела (кавитация)' : 'Неінвазивна косметична процедура для тіла (кавітація)',
        language === 'de' ? 'Gründliche Reinigung ohne mechanisches Ausdrücken' : language === 'ru' ? 'Тщательное очищение без механической чистки' : 'Ретельне очищення без механічного чищення',
        language === 'de' ? 'Angenehm, schonend und entspannend' : language === 'ru' ? 'Приятно, бережно и расслабляюще' : 'Приємно, дбайливо та розслаблююче',
        language === 'de' ? 'In der Regel keine Ausfallzeiten — sofort gesellschaftsfähig' : language === 'ru' ? 'Как правило, без периода восстановления — сразу готовы к общению' : 'Як правило, без періоду відновлення — одразу готові до спілкування',
        language === 'de' ? 'Kombinierbar mit anderen Behandlungen (Mikrostrom, RF, LED-Lichtanwendung)' : language === 'ru' ? 'Можно комбинировать с другими процедурами (микротоки, RF, LED-процедура)' : 'Можна поєднувати з іншими процедурами (мікроструми, RF, LED-процедура)',
        language === 'de' ? 'Geeignet für viele Hauttypen und Altersgruppen' : language === 'ru' ? 'Подходит для многих типов кожи и возрастов' : 'Підходить для багатьох типів шкіри та віку',
        language === 'de' ? 'Seit Jahrzehnten bewährte Technologie in der Kosmetik' : language === 'ru' ? 'Технология, десятилетиями применяемая в косметологии' : 'Технологія, що десятиліттями застосовується в косметології',
        language === 'de' ? 'Sanfte, nicht-invasive Pflege – ganz ohne Injektionen' : language === 'ru' ? 'Мягкий, неинвазивный уход — без инъекций' : 'М’який, неінвазивний догляд — без ін’єкцій'
      ]}
      steps={[
        {
          title: language === 'de' ? '1. Kostenlose Beratung und Hautanalyse' : language === 'ru' ? '1. Бесплатная консультация и анализ кожи' : '1. Безкоштовна консультація та аналіз шкіри',
          description: language === 'de'
            ? 'Analyse von Hauttyp, Hautbedürfnissen und Wünschen. Empfehlung der passenden Ultraschall-Behandlung.'
            : language === 'ru' ? 'Анализ типа кожи, её потребностей и ваших пожеланий. Рекомендация подходящей ультразвуковой процедуры.'
            : 'Аналіз типу шкіри, її потреб та ваших побажань. Рекомендація відповідної ультразвукової процедури.'
        },
        {
          title: language === 'de' ? '2. Vorbereitung der Haut' : language === 'ru' ? '2. Подготовка кожи' : '2. Підготовка шкіри',
          description: language === 'de'
            ? 'Gründliche Reinigung und Auftragen des Kontaktgels. Bei Phonophorese zusätzlich Auftragen hochwertiger Wirkstoffe.'
            : language === 'ru' ? 'Тщательное очищение и нанесение контактного геля. При фонофорезе дополнительно нанесение активных веществ.'
            : 'Ретельне очищення та нанесення контактного гелю. При фонофорезі додатково нанесення активних речовин.'
        },
        {
          title: language === 'de' ? '3. Ultraschall-Behandlung (30-60 Minuten)' : language === 'ru' ? '3. Ультразвуковая процедура (30-60 минут)' : '3. Ультразвукова процедура (30-60 хвилин)',
          description: language === 'de'
            ? 'Sanfte Behandlung mit Ultraschallkopf. Angenehm und entspannend.'
            : language === 'ru' ? 'Мягкая обработка ультразвуковым датчиком. Комфортно и расслабляюще.'
            : 'М\'яка обробка ультразвуковим датчиком. Комфортно та розслаблююче.'
        },
        {
          title: language === 'de' ? '4. Abschlusspflege' : language === 'ru' ? '4. Завершающий уход' : '4. Завершальний догляд',
          description: language === 'de'
            ? 'Beruhigende Maske und Serum. Optional Kombination mit anderen Behandlungen.'
            : language === 'ru' ? 'Успокаивающая маска и сыворотка. Опционально комбинация с другими процедурами.'
            : 'Заспокійлива маска та сироватка. За бажанням комбінація з іншими процедурами.'
        },
        {
          title: language === 'de' ? '5. Pflegeempfehlungen' : language === 'ru' ? '5. Рекомендации' : '5. Рекомендації',
          description: language === 'de'
            ? 'Individuelle Pflegetipps und Behandlungsplan.'
            : language === 'ru' ? 'Индивидуальные рекомендации по уходу и план процедур.'
            : 'Індивідуальні рекомендації з догляду та план процедур.'
        }
      ]}
      // Add custom section for procedures
      additionalSections={<UltraschallProcedures />}
      // No price table - redirect to individual services
      priceSection="apparative-antiaging"
      contraindications={[
        language === 'de' ? 'Schwangerschaft' : language === 'ru' ? 'Беременность' : 'Вагітність',
        language === 'de' ? 'Herzschrittmacher oder Metallimplantate im Behandlungsbereich' : language === 'ru' ? 'Кардиостимулятор или металлические имплантаты в зоне воздействия' : 'Кардіостимулятор або металеві імплантати в зоні впливу',
        language === 'de' ? 'Thrombose oder schwere Venenerkrankungen' : language === 'ru' ? 'Тромбоз или тяжёлые заболевания вен' : 'Тромбоз або тяжкі захворювання вен',
        language === 'de' ? 'Krebs oder Chemotherapie' : language === 'ru' ? 'Онкология или химиотерапия' : 'Онкологія або хіміотерапія',
        language === 'de' ? 'Epilepsie' : language === 'ru' ? 'Эпилепсия' : 'Епілепсія',
        language === 'de' ? 'Aktive Hautinfektionen, Herpes oder offene Wunden' : language === 'ru' ? 'Активные кожные инфекции, герпес или открытые раны' : 'Активні шкірні інфекції, герпес або відкриті рани',
        language === 'de' ? 'Frische Operationen (mind. 3-6 Monate Abstand)' : language === 'ru' ? 'Недавние операции (мин. 3-6 месяцев после)' : 'Нещодавні операції (мін. 3-6 місяців після)',
        language === 'de' ? 'Frische Filler oder Botox (mind. 2 Wochen Abstand)' : language === 'ru' ? 'Недавние филлеры или ботокс (мин. 2 недели после)' : 'Нещодавні філери або ботокс (мін. 2 тижні після)'
      ]}
      faq={[
        {
          q: language === 'de' ? 'Was ist der Unterschied zwischen Phonophorese, Kavitation und Ultraschall-Gesichtsreinigung?' : language === 'ru' ? 'В чём разница между фонофорезом, кавитацией и ультразвуковой чисткой лица?' : 'У чому різниця між фонофорезом, кавітацією та ультразвуковим чищенням обличчя?',
          a: language === 'de'
            ? `Alle drei Verfahren nutzen Ultraschallwellen, unterscheiden sich jedoch in Frequenz, Intensität und Zielsetzung:

🔹 Ultraschall-Phonophorese (1-3 MHz) arbeitet hochwertige Wirkstoffe (Hyaluronsäure, Kollagen, Vitamine, Exosomen) sanft in die Haut ein — ideal für Anti-Aging-Pflege, intensive Feuchtigkeit und ein frisch wirkendes Hautbild.

🔹 Ultraschall-Kavitation (40 kHz) ist eine kosmetische Ultraschall-Anwendung für den Körper — z. B. an Bauch, Hüften und Oberschenkeln, nicht-invasiv und ohne Ausfallzeiten.

🔹 Ultraschall-Gesichtsreinigung (20-30 kHz) entfernt sanft abgestorbene Hautschüppchen, überschüssigen Talg und Unreinheiten — ideal für eine gründliche, aber schonende Reinigung und ein verfeinert wirkendes Porenbild.`
            : language === 'ru' ? `Все три метода используют ультразвуковые волны, но различаются по частоте, интенсивности и целям:

🔹 Ультразвуковой фонофорез (1-3 МГц) мягко вмассирует высококачественные активные вещества (гиалуроновая кислота, коллаген, витамины, экзосомы) в кожу — идеально для anti-age ухода, интенсивного увлажнения и свежего вида кожи.

🔹 Ультразвуковая кавитация (40 кГц) — косметическая ультразвуковая процедура для тела, например на животе, бёдрах, галифе, неинвазивно и без периода восстановления.

🔹 Ультразвуковая чистка лица (20-30 кГц) деликатно удаляет ороговевшие чешуйки, излишки кожного сала и загрязнения — идеально для тщательного, но щадящего очищения, после которого поры выглядят менее заметными.`
            : `Усі три методи використовують ультразвукові хвилі, але відрізняються за частотою, інтенсивністю та цілями:

🔹 Ультразвуковий фонофорез (1-3 МГц) м’яко вмасовує високоякісні активні речовини (гіалуронова кислота, колаген, вітаміни, екзосоми) в шкіру — ідеально для anti-age догляду, інтенсивного зволоження та свіжого вигляду шкіри.

🔹 Ультразвукова кавітація (40 кГц) — косметична ультразвукова процедура для тіла, наприклад на животі, стегнах, галіфе, неінвазивно та без періоду відновлення.

🔹 Ультразвукове чищення обличчя (20-30 кГц) делікатно видаляє ороговілі лусочки, надлишки шкірного сала та забруднення — ідеально для ретельного, але щадного очищення, після якого пори виглядають менш помітними.`
        },
        {
          q: language === 'de' ? 'Ist eine Ultraschall-Behandlung unangenehm?' : language === 'ru' ? 'Неприятна ли ультразвуковая процедура?' : 'Чи неприємна ультразвукова процедура?',
          a: language === 'de'
            ? 'In der Regel nicht – die Ultraschallbehandlung ist gut verträglich, schonend und wird von den meisten Kunden als sehr angenehm und entspannend empfunden. Sie spüren meist lediglich eine sanfte Wärme und leichte Vibrationen auf der Haut. Die Technologie wird seit Jahrzehnten in der ästhetischen Kosmetik eingesetzt. Anders als invasive Verfahren gibt es keine Injektionen, keine Schnitte und in der Regel keine Ausfallzeiten. Zu den Kontraindikationen zählen Schwangerschaft, Herzschrittmacher, Thrombose und einige andere gesundheitliche Zustände, die wir in der Beratung besprechen.'
            : language === 'ru' ? 'Как правило, нет — ультразвуковая процедура хорошо переносится, бережна и большинством клиентов воспринимается как очень приятная и расслабляющая. Обычно вы чувствуете лишь мягкое тепло и лёгкие вибрации на коже. Технология десятилетиями применяется в эстетической косметологии. В отличие от инвазивных процедур, здесь нет инъекций, разрезов и, как правило, периода восстановления. К противопоказаниям относятся беременность, кардиостимулятор, тромбоз и некоторые другие состояния здоровья, которые мы обсуждаем на консультации.'
            : 'Як правило, ні — ультразвукова процедура добре переноситься, дбайлива і більшістю клієнтів сприймається як дуже приємна та розслаблююча. Зазвичай ви відчуваєте лише м’яке тепло та легкі вібрації на шкірі. Технологія десятиліттями застосовується в естетичній косметології. На відміну від інвазивних процедур, тут немає ін’єкцій, розрізів і, як правило, періоду відновлення. До протипоказань належать вагітність, кардіостимулятор, тромбоз та деякі інші стани здоров’я, які ми обговорюємо на консультації.'
        },
        {
          q: language === 'de' ? 'Wie viele Behandlungen brauche ich für sichtbare Ergebnisse?' : language === 'ru' ? 'Сколько процедур нужно для видимого результата?' : 'Скільки процедур потрібно для видимого результату?',
          a: language === 'de'
            ? `Die Anzahl der Behandlungen hängt von der gewählten Methode und Ihren individuellen Zielen ab:

✅ Phonophorese: Die Haut kann bereits nach 1-2 Behandlungen praller und strahlender wirken. Für ein nachhaltigeres Ergebnis empfehlen wir eine Kur von 8-10 Behandlungen, 1-2× pro Woche, gefolgt von Erhaltungsbehandlungen 1× pro Monat.

✅ Kavitation: Erste Veränderungen können nach 3-4 Behandlungen sichtbar werden. Für die Körperanwendung empfehlen wir in der Regel 8-12 Behandlungen, 1× pro Woche, ggf. gefolgt von Erhaltungsbehandlungen alle 2-3 Monate.

✅ Gesichtsreinigung: Die Haut wirkt direkt nach jeder Behandlung frischer und reiner. Für ein kontinuierlich gepflegtes, verfeinert wirkendes Hautbild empfehlen wir 1× alle 4-6 Wochen. Ergebnisse sind individuell verschieden.`
            : language === 'ru' ? `Количество процедур зависит от выбранного метода и ваших индивидуальных целей:

✅ Фонофорез: Кожа может выглядеть более упругой и сияющей уже после 1-2 процедур. Для более стойкого результата мы рекомендуем курс из 8-10 процедур, 1-2× в неделю, после чего поддерживающие сеансы 1× в месяц.

✅ Кавитация: Первые изменения могут быть заметны после 3-4 процедур. Для процедуры для тела мы обычно рекомендуем 8-12 процедур, 1× в неделю, при необходимости с последующими поддерживающими сеансами каждые 2-3 месяца.

✅ Чистка лица: Кожа выглядит свежее и чище сразу после каждой процедуры. Для поддержания ухоженной кожи с более ровным рельефом мы рекомендуем 1× каждые 4-6 недель. Результаты индивидуальны.`
            : `Кількість процедур залежить від обраного методу та ваших індивідуальних цілей:

✅ Фонофорез: Шкіра може виглядати пружнішою та сяючою вже після 1-2 процедур. Для стійкішого результату ми рекомендуємо курс із 8-10 процедур, 1-2× на тиждень, після чого підтримуючі сеанси 1× на місяць.

✅ Кавітація: Перші зміни можуть бути помітні після 3-4 процедур. Для процедури для тіла ми зазвичай рекомендуємо 8-12 процедур, 1× на тиждень, за необхідності з наступними підтримуючими сеансами кожні 2-3 місяці.

✅ Чищення обличчя: Шкіра виглядає свіжішою та чистішою одразу після кожної процедури. Для підтримання доглянутої шкіри з рівнішим рельєфом ми рекомендуємо 1× кожні 4-6 тижнів. Результати індивідуальні.`
        }
      ]}
      ctaTitle={language === 'de' ? "Bereit für moderne Ultraschall-Behandlungen in München?" : language === 'ru' ? "Готовы к современным ультразвуковым процедурам в Мюнхене?" : "Готові до сучасних ультразвукових процедур у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Entdecken Sie die vielfältigen Möglichkeiten der Ultraschall-Behandlungen in unserem Kosmetikstudio in München-Haidhausen: intensive Anti-Aging-Pflege mit Phonophorese, nicht-invasive Körperanwendung mit Kavitation oder gründliche Gesichtsreinigung — sanft, angenehm und individuell auf Sie abgestimmt. Kostenlose Beratung inklusive!"
        : language === 'ru' ? "Откройте для себя разнообразные возможности ультразвуковых процедур в нашей косметологической студии в Мюнхене-Хайдхаузен: интенсивный anti-age уход с фонофорезом, неинвазивная процедура для тела — кавитация или тщательная чистка лица — мягко, комфортно и индивидуально. Бесплатная консультация включена!"
        : "Відкрийте для себе різноманітні можливості ультразвукових процедур у нашій косметологічній студії у Мюнхені-Хайдхаузен: інтенсивний anti-age догляд з фонофорезом, неінвазивна процедура для тіла — кавітація або ретельне чищення обличчя — м’яко, комфортно та індивідуально. Безкоштовна консультація включена!"
      }
    />
  );
};

export default Ultraschall;
