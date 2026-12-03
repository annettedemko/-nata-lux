'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Droplet, Activity, Sun, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { ProcedureSchema } from '@/components/ProcedureSchema';

const Phonophorese = () => {
  const { language } = useLanguage();

  // Schema section
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/phonophorese-behandlung.webp']}
      russianImages={['/phonophorese-zertifikat-muenchen.webp']}
      ukrainianImages={['/phonophorese-zertifikat-muenchen-ua.webp']}
      altTextGerman="Ultraschall-Phonophorese Schema"
      altTextRussian="Схема ультразвукового фонофореза"
      altTextUkrainian="Схема ультразвукового фонофорезу"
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
          title={language === 'de' ? 'Biostrom' : language === 'ru' ? 'Биотоки' : 'Біотоки'}
          description={language === 'de' ? 'Sanfte Mikrostrom-Anwendung für ein frischer wirkendes Hautbild' : language === 'ru' ? 'Мягкая микротоковая процедура для более свежего вида кожи' : 'М\'яка мікрострумова процедура для свіжішого вигляду шкіри'}
          icon={Activity}
          href="/services/apparative-anti-aging/biostrom"
          image="/apparative-anti-aging-geraet-muenchen.webp"
        />
        <ServiceCard
          title={language === 'de' ? 'Lichttherapie' : language === 'ru' ? 'Светотерапия' : 'Світлотерапія'}
          description={language === 'de' ? 'LED-Lichtanwendung für ein ruhiger und frischer wirkendes Hautbild' : language === 'ru' ? 'LED-процедура для более спокойного и свежего вида кожи' : 'LED-процедура для спокійнішого та свіжішого вигляду шкіри'}
          icon={Sun}
          href="/services/apparative-anti-aging/lichttherapie"
          image="/biostrom-behandlung-muenchen.jpeg"
        />
        <ServiceCard
          title="RF-Lifting"
          description={language === 'de' ? 'Radiofrequenz für ein straffer wirkendes Hautbild' : language === 'ru' ? 'Радиочастоты для более подтянутого вида кожи' : 'Радіочастоти для підтягнутішого вигляду шкіри'}
          icon={Zap}
          href="/services/apparative-anti-aging/rf-lifting"
          image="/rf-lifting-behandlung-muenchen.jpeg"
        />
      </div>
    </div>
  );

  return (
    <ServicePageLayout
      icon={Droplet}
      title={language === 'de' ? "Ultraschall-Phonophorese in München" : language === 'ru' ? "Ультразвуковой фонофорез в Мюнхене" : "Ультразвуковий фонофорез у Мюнхені"}
      subtitle={language === 'de'
        ? "Pflege mit hochwertigen Wirkstoffen und Ultraschall – Intensive Hautpflege in München-Haidhausen"
        : language === 'ru'
          ? "Уход с высококачественными активными веществами и ультразвуком – Интенсивный уход за кожей в Мюнхене-Хайдхаузен"
          : "Догляд з високоякісними активними речовинами та ультразвуком – Інтенсивний догляд за шкірою у Мюнхені-Хайдхаузен"
      }
      aboutTitle={language === 'de' ? "Was ist Ultraschall-Phonophorese?" : language === 'ru' ? "Что такое ультразвуковой фонофорез?" : "Що таке ультразвуковий фонофорез?"}
      aboutDescription={[
        language === 'de'
          ? 'Die Ultraschall-Phonophorese (auch Ultraphonophorese oder Sonophorese genannt) ist eine moderne, nicht-invasive Methode der ästhetischen Kosmetik, bei der hochwertige kosmetische Wirkstoffe mithilfe von Ultraschallwellen sanft in die Haut einmassiert werden. In unserem Kosmetikstudio in München-Haidhausen arbeiten wir mit modernen Ultraschallgeräten und professionellen, hochwertigen Präparaten.'
          : language === 'ru'
            ? 'Ультразвуковой фонофорез (также называемый ультрафонофорезом или сонофорезом) — это современный неинвазивный метод эстетической косметологии, при котором высококачественные косметические активные вещества мягко вмассируются в кожу с помощью ультразвуковых волн. В нашей косметологической студии в Мюнхене-Хайдхаузен мы работаем с современными ультразвуковыми аппаратами и профессиональными препаратами высокого качества.'
            : 'Ультразвуковий фонофорез (також називається ультрафонофорезом або сонофорезом) — це сучасний неінвазивний метод естетичної косметології, при якому високоякісні косметичні активні речовини м\'яко вмасовуються в шкіру за допомогою ультразвукових хвиль. У нашій косметологічній студії у Мюнхені-Хайдхаузен ми працюємо із сучасними ультразвуковими апаратами та професійними препаратами високої якості.',
        language === 'de'
          ? 'Die Ultraschallwellen erzeugen Mikrovibrationen, die die Aufnahme von Pflegewirkstoffen unterstützen können. So können Hyaluronsäure, Kollagen, Vitamine, Öle, Peptide oder moderne Exosomen ihre pflegende Wirkung gut entfalten.'
          : language === 'ru'
            ? 'Ультразвуковые волны создают микровибрации, которые могут поддерживать впитывание ухаживающих активных веществ. Так гиалуроновая кислота, коллаген, витамины, масла, пептиды или современные экзосомы могут хорошо раскрыть своё ухаживающее действие.'
            : 'Ультразвукові хвилі створюють мікровібрації, які можуть підтримувати вбирання доглядових активних речовин. Так гіалуронова кислота, колаген, вітаміни, олії, пептиди або сучасні екзосоми можуть добре розкрити свою доглядову дію.',
        language === 'de'
          ? 'Gleichzeitig wirkt der Ultraschall wie eine sanfte Mikromassage, die als angenehm und belebend empfunden wird. Das Ergebnis kann eine intensiv durchfeuchtete, gepflegte, straffer und strahlender wirkende Haut sein – ganz ohne Nadeln oder Injektionen.'
          : language === 'ru'
            ? 'Одновременно ультразвук действует как мягкий микромассаж, который ощущается приятным и освежающим. В результате кожа может выглядеть интенсивно увлажнённой, ухоженной, более упругой и сияющей — совершенно без игл и инъекций.'
            : 'Одночасно ультразвук діє як м’який мікромасаж, який відчувається приємним та освіжаючим. У результаті шкіра може виглядати інтенсивно зволоженою, доглянутою, пружнішою та сяючою — зовсім без голок та ін’єкцій.',
        language === 'de'
          ? 'Die Phonophorese in München eignet sich als Pflege bei trockener und feuchtigkeitsarmer Haut, ersten sichtbaren Zeichen der Hautalterung, ungleichmäßigem Teint, empfindlicher, zu Rötungen neigender oder zu Unreinheiten neigender Haut sowie nachlassender Spannkraft. Viele unserer Kunden aus München und Umgebung schätzen diese Behandlung als sanfte, nadelfreie Pflege und genießen das Gefühl tief durchfeuchteter, vitalisierter Haut bereits nach der ersten Sitzung.'
          : language === 'ru'
            ? 'Фонофорез в Мюнхене подходит как уход при сухой и обезвоженной коже, первых видимых признаках возрастных изменений, неровном тоне, чувствительной коже, склонной к покраснениям, или коже, склонной к несовершенствам, а также при снижении упругости. Многие наши клиенты из Мюнхена и окрестностей ценят эту процедуру как мягкий уход без игл и наслаждаются ощущением глубоко увлажненной, оживленной кожи уже после первого сеанса.'
            : 'Фонофорез у Мюнхені підходить як догляд при сухій та зневодненій шкірі, перших видимих ознаках вікових змін, нерівному тоні, чутливій шкірі, схильній до почервонінь, або шкірі, схильній до недосконалостей, а також при зниженні пружності. Багато наших клієнтів з Мюнхена та околиць цінують цю процедуру як м’який догляд без голок та насолоджуються відчуттям глибоко зволоженої, оживленої шкіри вже після першого сеансу.',
        language === 'de'
          ? 'Ob als eigenständige Behandlung oder in Kombination mit Mikrostrom-Anwendung, RF-Lifting oder LED-Lichtanwendung – die Ultraschall-Phonophorese ist eine vielseitige Methode für intensive Hautpflege und Anti-Aging-Pflege in der modernen ästhetischen Kosmetik.'
          : language === 'ru'
            ? 'Как самостоятельная процедура или в сочетании с микротоковой процедурой, RF-лифтингом или LED-процедурой — ультразвуковой фонофорез является универсальным методом интенсивного ухода за кожей и anti-age ухода в современной эстетической косметологии.'
            : 'Як самостійна процедура або у поєднанні з мікрострумовою процедурою, RF-ліфтингом або LED-процедурою — ультразвуковий фонофорез є універсальним методом інтенсивного догляду за шкірою та anti-age догляду у сучасній естетичній косметології.'
      ]}
      benefits={language === 'de' ? [
        'Unterstützt die Aufnahme von Pflegewirkstoffen',
        'Intensive Feuchtigkeitspflege der Haut',
        'Kann die Haut straffer wirken lassen – ohne Injektionen',
        'Kann Fältchen und Schwellungen optisch mildern',
        'Kann Pigmentflecken optisch aufhellen',
        'Kann die hauteigene Spannkraft unterstützen',
        'Pflegende Anwendung für ein ebenmäßiger wirkendes Hautbild',
        'Angenehm und in der Regel ohne Ausfallzeiten',
        'Kombinierbar mit anderen Behandlungen',
        'Für viele Hauttypen geeignet'
      ] : language === 'ru' ? [
        'Помогает впитыванию ухаживающих веществ',
        'Интенсивный увлажняющий уход за кожей',
        'Кожа может выглядеть более подтянутой — без инъекций',
        'Может визуально смягчить морщины и отёчность',
        'Может визуально осветлить пигментные пятна',
        'Может поддерживать упругость кожи',
        'Ухаживающая процедура для более ровного вида кожи',
        'Комфортно и, как правило, без периода восстановления',
        'Комбинируется с другими процедурами',
        'Подходит для многих типов кожи'
      ] : [
        'Допомагає вбиранню доглядових речовин',
        'Інтенсивний зволожувальний догляд за шкірою',
        'Шкіра може виглядати підтягнутішою — без ін\'єкцій',
        'Може візуально пом’якшити зморшки та набряклість',
        'Може візуально освітлити пігментні плями',
        'Може підтримувати пружність шкіри',
        'Доглядова процедура для рівнішого вигляду шкіри',
        'Комфортно та, як правило, без періоду відновлення',
        'Поєднується з іншими процедурами',
        'Підходить для багатьох типів шкіри'
      ]}
      steps={language === 'de' ? [
        {
          title: '1. Kostenlose Beratung und Hautanalyse',
          description: 'Zu Beginn analysieren wir Ihren Hauttyp und Ihre individuellen Bedürfnisse. Wir besprechen Ihre Hautbedürfnisse (Trockenheit, Fältchen, Pigmentierung, unebene Hautstruktur etc.) und legen gemeinsam die Behandlungsziele fest. Auf Basis dieser Analyse wählen wir die optimal geeigneten Wirkstoffe für Ihre Haut aus.'
        },
        {
          title: '2. Gründliche Hautreinigung und Vorbereitung',
          description: 'Die Haut wird sanft aber gründlich von Make-up, Talg, Schmutz und abgestorbenen Hautzellen befreit. Eine saubere Haut ist die beste Voraussetzung für die anschließende Wirkstoffpflege. Anschließend wird ein Tonic aufgetragen, um den pH-Wert auszugleichen und die Haut auf die Behandlung vorzubereiten.'
        },
        {
          title: '3. Auswahl und Auftragen der hochwertigen Wirkstoffe',
          description: 'Je nach Hautbedürfnis tragen wir hochkonzentrierte professionelle Seren auf: Hyaluronsäure für intensive Feuchtigkeit, Kollagen für ein strafferes Hautgefühl, Vitamine (A, C, E) für ein frisches Hautbild, klärende Pflege bei zu Unreinheiten neigender Haut, Wirkstoffe für einen ebenmäßiger wirkenden Teint oder moderne Exosomen für die intensive Anti-Aging-Pflege. In unserem Studio in München arbeiten wir mit Premium-Marken wie Renew, Derma Series und weiteren professionellen Kosmetikmarken.'
        },
        {
          title: '4. Ultraschall-Phonophorese (60-75 Minuten)',
          description: 'Mit einem speziellen Ultraschallkopf werden die aufgetragenen Wirkstoffe sanft in die Haut einmassiert. Die Ultraschallwellen erzeugen Mikrovibrationen (ca. 1-3 MHz), die die Aufnahme der Wirkstoffe in die Haut unterstützen können. Gleichzeitig wirkt der Ultraschall wie eine sanfte Mikromassage, die die Haut angenehm belebt. Die Behandlung ist sehr angenehm und entspannend – viele Kunden beschreiben ein leichtes Kribbeln oder Wärmegefühl.'
        },
        {
          title: '5. Abschlusspflege und optionale Zusatzbehandlungen',
          description: 'Nach der Ultraschallbehandlung tragen wir eine beruhigende, nährende Maske auf, um die Wirkstoffe zu versiegeln und die Haut zu beruhigen. Optional kann die Phonophorese mit LED-Lichtanwendung (für ein ruhiger wirkendes Hautbild), Mikrostrom-Anwendung (für ein frischer und straffer wirkendes Hautbild) oder hochwertigen Ampullen kombiniert werden. Zum Abschluss erfolgt eine Abschlusspflege mit SPF bei Tagesbehandlungen.'
        },
        {
          title: '6. Pflegeempfehlungen für zu Hause',
          description: 'Sie erhalten individuelle Empfehlungen für Ihre häusliche Pflege und einen Plan für Folgebehandlungen. Für ein möglichst nachhaltiges Ergebnis empfehlen wir eine Kur von 8-10 Behandlungen sowie anschließend regelmäßige Erhaltungsbehandlungen.'
        }
      ] : language === 'ru' ? [
        {
          title: '1. Бесплатная консультация и анализ кожи',
          description: 'В начале мы анализируем ваш тип кожи и индивидуальные потребности. Мы обсуждаем потребности вашей кожи (сухость, морщины, пигментация, неровный рельеф и т.д.) и совместно определяем цели процедуры. На основе этого анализа мы выбираем оптимально подходящие активные вещества для вашей кожи.'
        },
        {
          title: '2. Тщательное очищение и подготовка кожи',
          description: 'Кожа мягко, но тщательно очищается от макияжа, кожного сала, загрязнений и омертвевших клеток. Чистая кожа — лучшая подготовка к последующему уходу с активными веществами. Затем наносится тоник для выравнивания pH-баланса и подготовки кожи к процедуре.'
        },
        {
          title: '3. Выбор и нанесение высококачественных активных веществ',
          description: 'В зависимости от потребностей кожи мы наносим высококонцентрированные профессиональные сыворотки: гиалуроновую кислоту для интенсивного увлажнения, коллаген для ощущения упругости, витамины (A, C, E) для свежего вида кожи, очищающий уход для кожи, склонной к несовершенствам, компоненты для более ровного вида тона или современные экзосомы для интенсивного anti-age ухода. В нашей студии в Мюнхене мы работаем с премиальными брендами, такими как Renew, Derma Series, и другими профессиональными косметическими марками.'
        },
        {
          title: '4. Ультразвуковой фонофорез (60-75 минут)',
          description: 'С помощью специальной ультразвуковой насадки нанесенные активные вещества мягко вмассируются в кожу. Ультразвуковые волны создают микровибрации (примерно 1-3 МГц), которые могут поддерживать впитывание активных веществ. Одновременно ультразвук действует как мягкий микромассаж, который приятно освежает кожу. Процедура очень комфортна и приятно расслабляет – многие клиенты описывают легкое покалывание или приятное ощущение тепла.'
        },
        {
          title: '5. Завершающий уход и дополнительные процедуры',
          description: 'После ультразвуковой обработки мы наносим успокаивающую, питательную маску для закрепления активных веществ и успокоения кожи. По желанию фонофорез можно комбинировать с LED-процедурой (для более спокойного вида кожи), микротоковой процедурой (для более свежего и подтянутого вида кожи) или высококачественными ампулами. В завершение наносится финальный уход с SPF при дневных процедурах.'
        },
        {
          title: '6. Рекомендации по домашнему уходу',
          description: 'Вы получите индивидуальные рекомендации по домашнему уходу и план последующих процедур. Для максимально стойкого результата мы рекомендуем курс из 8-10 процедур, а затем регулярные поддерживающие сеансы.'
        }
      ] : [
        {
          title: '1. Безкоштовна консультація та аналіз шкіри',
          description: 'На початку ми аналізуємо ваш тип шкіри та індивідуальні потреби. Ми обговорюємо потреби вашої шкіри (сухість, зморшки, пігментація, нерівний рельєф тощо) та спільно визначаємо цілі процедури. На основі цього аналізу ми обираємо оптимально підходящі активні речовини для вашої шкіри.'
        },
        {
          title: '2. Ретельне очищення та підготовка шкіри',
          description: 'Шкіра м\'яко, але ретельно очищується від макіяжу, шкірного сала, забруднень та відмерлих клітин. Чиста шкіра — найкраща підготовка до подальшого догляду з активними речовинами. Потім наноситься тонік для вирівнювання pH-балансу та підготовки шкіри до процедури.'
        },
        {
          title: '3. Вибір та нанесення високоякісних активних речовин',
          description: 'Залежно від потреб шкіри ми наносимо висококонцентровані професійні сироватки: гіалуронову кислоту для інтенсивного зволоження, колаген для відчуття пружності, вітаміни (A, C, E) для свіжого вигляду шкіри, очищувальний догляд для шкіри, схильної до недосконалостей, компоненти для рівнішого вигляду тону або сучасні екзосоми для інтенсивного anti-age догляду. У нашій студії у Мюнхені ми працюємо з преміальними брендами, такими як Renew, Derma Series, та іншими професійними косметичними марками.'
        },
        {
          title: '4. Ультразвуковий фонофорез (60-75 хвилин)',
          description: 'За допомогою спеціальної ультразвукової насадки нанесені активні речовини м\'яко вмасовуються у шкіру. Ультразвукові хвилі створюють мікровібрації (приблизно 1-3 МГц), які можуть підтримувати вбирання активних речовин. Одночасно ультразвук діє як м\'який мікромасаж, який приємно освіжає шкіру. Процедура дуже комфортна та приємно розслаблює — багато клієнтів описують легке поколювання або приємне відчуття тепла.'
        },
        {
          title: '5. Завершальний догляд та додаткові процедури',
          description: 'Після ультразвукової обробки ми наносимо заспокійливу, живильну маску для закріплення активних речовин та заспокоєння шкіри. За бажанням фонофорез можна поєднувати з LED-процедурою (для спокійнішого вигляду шкіри), мікрострумовою процедурою (для свіжішого та підтягнутішого вигляду шкіри) або високоякісними ампулами. На завершення наноситься фінальний догляд з SPF при денних процедурах.'
        },
        {
          title: '6. Рекомендації щодо домашнього догляду',
          description: 'Ви отримаєте індивідуальні рекомендації щодо домашнього догляду та план подальших процедур. Для максимально стійкого результату ми рекомендуємо курс із 8-10 процедур, а потім регулярні підтримуючі сеанси.'
        }
      ]}
      priceSection="facial-care"
      contraindications={language === 'de' ? [
        'Schwangerschaft',
        'Herzschrittmacher oder Metallimplantate im Gesicht',
        'Aktive Hautinfektionen oder Herpes',
        'Thrombose',
        'Epilepsie',
        'Frische Operationen oder Injektionen (mind. 2 Wochen Abstand)'
      ] : language === 'ru' ? [
        'Беременность',
        'Кардиостимулятор или металлические имплантаты на лице',
        'Активные кожные инфекции или герпес',
        'Тромбоз',
        'Эпилепсия',
        'Недавние операции или инъекции (минимум 2 недели перерыва)'
      ] : [
        'Вагітність',
        'Кардіостимулятор або металеві імплантати на обличчі',
        'Активні шкірні інфекції або герпес',
        'Тромбоз',
        'Епілепсія',
        'Нещодавні операції або ін\'єкції (мінімум 2 тижні перерви)'
      ]}
      faq={language === 'de' ? [
        {
          q: 'Wie oft sollte ich die Ultraschall-Phonophorese machen?',
          a: 'In der Regel empfehlen wir eine Kur von 8–10 Behandlungen, idealerweise 1–2 Mal pro Woche. Nach Abschluss der Kur genügt eine Erhaltungsbehandlung 1× pro Monat, um das gepflegte Hautbild zu erhalten und die Haut kontinuierlich mit hochwertigen Wirkstoffen zu versorgen. Bei sehr trockener Haut oder nach ästhetischen Eingriffen können auch intensivere Kurse sinnvoll sein – wir beraten Sie gerne individuell.'
        },
        {
          q: 'Wann sehe ich erste Ergebnisse der Phonophorese?',
          a: 'Bereits nach der ersten Behandlung kann die Haut praller, straffer, strahlender und intensiv durchfeuchtet wirken. Dieser Effekt kann einige Tage anhalten. Nachhaltigere Effekte wie ein strafferes Hautbild, optisch gemilderte Fältchen und eine verfeinerte Hautstruktur zeigen sich meist nach 6–10 Sitzungen und lassen sich durch regelmäßige Erhaltungsbehandlungen bewahren. Ergebnisse sind individuell verschieden.'
        },
        {
          q: 'Ist die Ultraschall-Phonophorese unangenehm?',
          a: 'In der Regel nicht – die Phonophorese wird meist als angenehm und entspannend empfunden. Sie spüren eine sanfte Massage mit dem Ultraschallkopf und eventuell ein leichtes Kribbeln oder Wärmegefühl. Viele Kunden entspannen dabei so sehr, dass sie einschlafen. Die Behandlung erfolgt ohne Nadeln und ohne Injektionen.'
        },
        {
          q: 'Was sind Exosomen und warum werden sie eingesetzt?',
          a: 'Exosomen sind winzige extrazelluläre Vesikel (Nanopartikel), die u. a. Proteine und Botenstoffe enthalten. In der Kosmetik werden sie als moderner Pflegewirkstoff eingesetzt, der die Haut pflegen und ihr ein frischeres Aussehen verleihen soll. Exosomen gehören zu den neuesten Trends in der Anti-Aging-Pflege. In Kombination mit der Ultraschall-Phonophorese kann ihre Aufnahme in die Haut unterstützt werden.'
        },
        {
          q: 'Kann ich Phonophorese mit anderen Behandlungen kombinieren?',
          a: 'Ja, die Ultraschall-Phonophorese lässt sich hervorragend mit anderen Behandlungen kombinieren und ergänzt diese ideal. Besonders empfehlenswert sind Kombinationen mit: Mikrostrom-Anwendung (für ein frischer und straffer wirkendes Hautbild), LED-Lichtanwendung (für ein ruhiger wirkendes Hautbild), RF-Lifting (für ein straffer wirkendes Hautbild), Gesichtsreinigung (als Vorbereitung) oder hochwertigen Ampullen und Masken. Wir beraten Sie gerne zu den besten Kombinationen für Ihre individuellen Hautbedürfnisse.'
        },
        {
          q: 'Gibt es Ausfallzeiten oder unerwünschte Reaktionen?',
          a: 'In der Regel gibt es keine Ausfallzeiten. Die Haut kann unmittelbar nach der Behandlung leicht gerötet sein, was aber innerhalb von 1-2 Stunden abklingt. Sie können direkt danach Make-up auftragen, arbeiten gehen oder Sport treiben. Unerwünschte Reaktionen sind selten – bei empfindlicher Haut kann es vereinzelt zu leichten Irritationen kommen, die in der Regel schnell abklingen. Das macht die Phonophorese ideal für Menschen mit vollem Terminkalender.'
        },
        {
          q: 'Für welche Hautbedürfnisse ist Phonophorese geeignet?',
          a: 'Die Ultraschall-Phonophorese ist vielseitig einsetzbar und eignet sich bei: trockener, dehydrierter Haut | feinen Linien und ersten sichtbaren Zeichen der Hautalterung | ungleichmäßigem Teint und Pigmentflecken (optisch) | zu Unreinheiten neigender Haut | unebener Hautstruktur (pflegend) | empfindlicher, zu Rötungen neigender Haut | nachlassender Spannkraft | müdem, fahlem Teint | Vorbereitung auf besondere Events (z.B. Hochzeit) | Pflege nach ästhetischen Behandlungen.'
        },
        {
          q: 'Unterschied zwischen Phonophorese und Ultraschall-Gesichtsbehandlung?',
          a: 'Bei der reinen Ultraschall-Gesichtsbehandlung (Sonophorese) wird der Ultraschall hauptsächlich zur Tiefenreinigung, zum Peeling und zur Massage eingesetzt. Bei der Phonophorese hingegen steht das Einarbeiten von hochwertigen Wirkstoffen (Hyaluron, Kollagen, Vitamine, Exosomen etc.) im Vordergrund. Der Ultraschall kann dabei die Aufnahme der Wirkstoffe in die Haut unterstützen. Die Phonophorese eignet sich daher besonders für Anti-Aging-Pflege und intensive Feuchtigkeit.'
        }
      ] : language === 'ru' ? [
        {
          q: 'Как часто нужно делать ультразвуковой фонофорез?',
          a: 'Обычно мы рекомендуем курс из 8–10 процедур, в идеале 1–2 раза в неделю. После завершения курса достаточно поддерживающей процедуры 1× в месяц, чтобы поддерживать ухоженный вид кожи и постоянно снабжать её высококачественными активными веществами. При очень сухой коже или после эстетических процедур, могут быть полезны и более интенсивные курсы — мы с радостью проконсультируем вас индивидуально.'
        },
        {
          q: 'Когда я увижу первые результаты фонофореза?',
          a: 'Уже после первой процедуры кожа может выглядеть более упругой, подтянутой, сияющей и интенсивно увлажненной. Этот эффект может сохраняться несколько дней. Более стойкие эффекты, такие как более подтянутый вид кожи, визуально смягчённые морщины и более ровный рельеф, обычно проявляются после 6–10 сеансов и поддерживаются регулярными процедурами. Результаты индивидуальны.'
        },
        {
          q: 'Неприятен ли ультразвуковой фонофорез?',
          a: 'Как правило, нет — фонофорез обычно воспринимается как приятный и расслабляющий. Вы ощущаете легкий массаж ультразвуковой насадкой и, возможно, легкое покалывание или тепло. Многие клиенты расслабляются настолько, что засыпают. Процедура проводится без игл и без инъекций.'
        },
        {
          q: 'Что такое экзосомы и зачем их используют?',
          a: 'Экзосомы — это крошечные внеклеточные везикулы (наночастицы), содержащие, в частности, белки и сигнальные молекулы. В косметологии они используются как современный ухаживающий компонент, призванный ухаживать за кожей и придавать ей более свежий вид. Экзосомы — один из новейших трендов anti-age ухода. В сочетании с ультразвуковым фонофорезом ультразвук может поддерживать их впитывание.'
        },
        {
          q: 'Можно ли комбинировать фонофорез с другими процедурами?',
          a: 'Да, ультразвуковой фонофорез отлично комбинируется с другими процедурами и идеально их дополняет. Особенно рекомендуются комбинации с: микротоковой процедурой (для более свежего и подтянутого вида кожи), LED-процедурой (для более спокойного вида кожи), RF-лифтингом (для более подтянутого вида кожи), чисткой лица (в качестве подготовки) или высококачественными ампулами и масками. Мы с радостью проконсультируем вас о лучших комбинациях для ваших индивидуальных потребностей кожи.'
        },
        {
          q: 'Есть ли период восстановления или нежелательные реакции?',
          a: 'Как правило, периода восстановления нет. Кожа может быть слегка покрасневшей сразу после процедуры, но это проходит в течение 1-2 часов. Вы можете сразу после процедуры наносить макияж, идти на работу или заниматься спортом. Нежелательные реакции бывают редко — у чувствительной кожи иногда могут возникнуть легкие раздражения, которые, как правило, быстро проходят. Это делает фонофорез идеальным для людей с плотным графиком.'
        },
        {
          q: 'Для каких потребностей кожи подходит фонофорез?',
          a: 'Ультразвуковой фонофорез универсален и подходит при: сухой, обезвоженной коже | мелких морщинах и первых видимых признаках возрастных изменений | неровном тоне и пигментных пятнах (визуально) | коже, склонной к несовершенствам | неровном рельефе кожи (уход) | чувствительной коже, склонной к покраснениям | снижении упругости кожи | усталом, тусклом цвете лица | подготовке к особым событиям (например, свадьбе) | последующем уходе после эстетических процедур.'
        },
        {
          q: 'Разница между фонофорезом и ультразвуковой чисткой лица?',
          a: 'При обычной ультразвуковой чистке лица (сонофорезе) ультразвук используется в основном для глубокой очистки, пилинга и массажа. При фонофорезе же основное внимание уделяется уходу с высококачественными активными веществами (гиалурон, коллаген, витамины, экзосомы и т.д.). Ультразвук при этом может поддерживать их впитывание. Поэтому фонофорез особенно подходит для anti-age ухода и интенсивного увлажнения.'
        }
      ] : [
        {
          q: 'Як часто потрібно робити ультразвуковий фонофорез?',
          a: 'Зазвичай ми рекомендуємо курс із 8–10 процедур, в ідеалі 1–2 рази на тиждень. Після завершення курсу достатньо підтримуючої процедури 1× на місяць, щоб підтримувати доглянутий вигляд шкіри та постійно постачати її високоякісними активними речовинами. При дуже сухій шкірі або після естетичних процедур, можуть бути корисні й більш інтенсивні курси — ми з радістю проконсультуємо вас індивідуально.'
        },
        {
          q: 'Коли я побачу перші результати фонофорезу?',
          a: 'Вже після першої процедури шкіра може виглядати більш пружною, підтягнутою, сяючою та інтенсивно зволоженою. Цей ефект може зберігатися кілька днів. Стійкіші ефекти, такі як підтягнутіший вигляд шкіри, візуально пом’якшені зморшки та рівніший рельєф, зазвичай проявляються після 6–10 сеансів і підтримуються регулярними процедурами. Результати індивідуальні.'
        },
        {
          q: 'Чи неприємний ультразвуковий фонофорез?',
          a: 'Як правило, ні — фонофорез зазвичай сприймається як приємний та розслаблюючий. Ви відчуваєте легкий масаж ультразвуковою насадкою та, можливо, легке поколювання або тепло. Багато клієнтів розслабляються настільки, що засинають. Процедура проводиться без голок і без ін\'єкцій.'
        },
        {
          q: 'Що таке екзосоми і навіщо їх використовують?',
          a: 'Екзосоми — це крихітні позаклітинні везикули (наночастинки), що містять, зокрема, білки та сигнальні молекули. У косметології вони використовуються як сучасний доглядовий компонент, покликаний доглядати за шкірою та надавати їй свіжішого вигляду. Екзосоми — один із найновіших трендів anti-age догляду. У поєднанні з ультразвуковим фонофорезом ультразвук може підтримувати їх вбирання.'
        },
        {
          q: 'Чи можна поєднувати фонофорез з іншими процедурами?',
          a: 'Так, ультразвуковий фонофорез чудово поєднується з іншими процедурами та ідеально їх доповнює. Особливо рекомендуються поєднання з: мікрострумовою процедурою (для свіжішого та підтягнутішого вигляду шкіри), LED-процедурою (для спокійнішого вигляду шкіри), RF-ліфтингом (для підтягнутішого вигляду шкіри), чисткою обличчя (як підготовка) або високоякісними ампулами та масками. Ми з радістю проконсультуємо вас щодо найкращих комбінацій для ваших індивідуальних потреб шкіри.'
        },
        {
          q: 'Чи є період відновлення або небажані реакції?',
          a: 'Як правило, періоду відновлення немає. Шкіра може бути злегка почервонілою одразу після процедури, але це проходить протягом 1-2 годин. Ви можете одразу після процедури наносити макіяж, йти на роботу або займатися спортом. Небажані реакції бувають рідко — у чутливої шкіри іноді можуть виникнути легкі подразнення, які, як правило, швидко минають. Це робить фонофорез ідеальним для людей з щільним графіком.'
        },
        {
          q: 'Для яких потреб шкіри підходить фонофорез?',
          a: 'Ультразвуковий фонофорез універсальний та підходить при: сухій, зневодненій шкірі | дрібних зморшках та перших видимих ознаках вікових змін | нерівному тоні та пігментних плямах (візуально) | шкірі, схильній до недосконалостей | нерівному рельєфі шкіри (догляд) | чутливій шкірі, схильній до почервонінь | зниженні пружності шкіри | втомленому, тьмяному кольорі обличчя | підготовці до особливих подій (наприклад, весілля) | подальшому догляді після естетичних процедур.'
        },
        {
          q: 'Різниця між фонофорезом та ультразвуковою чисткою обличчя?',
          a: 'При звичайній ультразвуковій чистці обличчя (сонофорезі) ультразвук використовується переважно для глибокого очищення, пілінгу та масажу. При фонофорезі ж основна увага приділяється догляду з високоякісними активними речовинами (гіалурон, колаген, вітаміни, екзосоми тощо). Ультразвук при цьому може підтримувати їх вбирання. Тому фонофорез особливо підходить для anti-age догляду та інтенсивного зволоження.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      additionalSections={<RecommendedServices />}
      ctaTitle={language === 'de' ? "Bereit für intensive Hautpflege in München?" : language === 'ru' ? "Готовы к интенсивному уходу за кожей в Мюнхене?" : "Готові до інтенсивного догляду за шкірою у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre Ultraschall-Phonophorese in unserem Studio in München-Haidhausen und erleben Sie intensive Feuchtigkeitspflege für eine strahlend und frisch wirkende Haut – ohne Nadeln, angenehm und oft schon nach der ersten Sitzung spürbar. Kostenlose Beratung inklusive!"
        : language === 'ru'
          ? "Забронируйте сейчас ваш ультразвуковой фонофорез в нашей студии в Мюнхене-Хайдхаузен и ощутите интенсивный увлажняющий уход для сияющего и свежего вида кожи – без игл, комфортно и часто ощутимо уже после первого сеанса. Бесплатная консультация включена!"
          : "Запишіться зараз на ультразвуковий фонофорез у нашій студії у Мюнхені-Хайдхаузен та відчуйте інтенсивний зволожувальний догляд для сяючого та свіжого вигляду шкіри — без голок, комфортно та часто відчутно вже після першого сеансу. Безкоштовна консультація включена!"
      }
    />
  );
};

export default Phonophorese;
