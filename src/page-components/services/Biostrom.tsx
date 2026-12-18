'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Activity, Droplet, Sun, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { ProcedureSchema } from '@/components/ProcedureSchema';

const Biostrom = () => {
  const { language } = useLanguage();
  // Procedure photo
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/mikrostrom-behandlung-goldmaske.webp']}
      russianImages={['/mikrostrom-behandlung-goldmaske.webp']}
      ukrainianImages={['/mikrostrom-behandlung-goldmaske.webp']}
      altTextGerman="Mikrostrom-Behandlung im Gesicht mit Elektroden und Goldmaske"
      altTextRussian="Микротоковая процедура для лица с электродами и золотой маской"
      altTextUkrainian="Мікрострумова процедура для обличчя з електродами та золотою маскою"
      scale={0.67}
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
          title={language === 'de' ? 'Phonophorese' : language === 'ru' ? 'Фонофорез' : 'Фонофорез'}
          description={language === 'de' ? 'Ultraschall-Pflege mit hochwertigen Wirkstoffen' : language === 'ru' ? 'Ультразвуковой уход с активными веществами' : 'Ультразвуковий догляд з активними речовинами'}
          icon={Droplet}
          href="/services/phonophorese"
          image="/ultraschall-gesichtsbehandlung-muenchen.jpeg"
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
      icon={Activity}
      title={language === 'de' ? "Mikrostrom-Behandlung (Biostrom) in München" : language === 'ru' ? "Микротоковая процедура (биотоки) в Мюнхене" : "Мікрострумова процедура (біоструми) у Мюнхені"}
      subtitle={language === 'de'
        ? "Für ein straffer und frischer wirkendes Hautbild ohne Injektionen – Ihre Kosmetik in München-Haidhausen"
        : language === 'ru' ? "Для более подтянутого и свежего вида кожи без инъекций – Ваша косметология в Мюнхене-Хайдхаузен"
        : "Для підтягнутішого та свіжішого вигляду шкіри без ін’єкцій – Ваша косметологія у Мюнхені-Хайдхаузен"}
      aboutTitle={language === 'de' ? "Was ist eine Mikrostrom-Behandlung (Biostrom)?" : language === 'ru' ? "Что такое микротоковая процедура (биотоки)?" : "Що таке мікрострумова процедура (біоструми)?"}
      aboutDescription={language === 'de' ? [
        'Die Mikrostrom-Behandlung, auch als Biostrom oder Biolifting bekannt, ist eine moderne, nicht-invasive Anti-Aging-Pflege aus der apparativen Kosmetik. In unserem Studio in München-Haidhausen arbeiten wir mit professionellen Geräten, die sehr schwache elektrische Impulse im Mikroampere-Bereich aussenden.',
        'Die sanften Impulse werden als angenehm und belebend empfunden. Nach der Behandlung kann die Haut straffer, frischer und erholter wirken, feine Linien können weniger sichtbar erscheinen – angenehm, ohne Nadeln und in der Regel ohne Ausfallzeiten.',
        'Die Behandlung eignet sich für viele Hauttypen und ist besonders beliebt bei nachlassender Spannkraft, geschwollen wirkender Haut, müdem Teint und feinen Linien. Viele unserer Kunden aus München und Umgebung schätzen die Mikrostrom-Behandlung als sanfte, nadelfreie Pflegebehandlung – ganz ohne Botox oder Filler.',
        'Ob als regelmäßige Anti-Age-Pflege, als Pflege nach ästhetischen Behandlungen oder für gestresste Haut – die Mikrostrom-Behandlung in München ist eine sanfte, angenehme Anwendung für ein natürlich frisch und gepflegt wirkendes Hautbild.'
      ] : language === 'ru' ? [
        'Микротоковая процедура, также известная как биотоки или биолифтинг, — это современный неинвазивный anti-age уход в аппаратной косметологии. В нашей студии в Мюнхене-Хайдхаузен мы работаем с профессиональным оборудованием, которое посылает очень слабые электрические импульсы в микроамперном диапазоне.',
        'Мягкие импульсы ощущаются как приятные и освежающие. После процедуры кожа может выглядеть более подтянутой, свежей и отдохнувшей, а мелкие морщины — менее заметными. Комфортно, без игл и, как правило, без периода восстановления.',
        'Процедура подходит для многих типов кожи и особенно популярна при снижении упругости, отёчном виде кожи, усталом цвете лица и мелких морщинах. Многие наши клиенты из Мюнхена и окрестностей ценят микротоковую процедуру как мягкий уход без игл — без ботокса и филлеров.',
        'Как регулярный anti-age уход, уход после эстетических процедур или для уставшей кожи — микротоковая процедура в Мюнхене — это мягкая, комфортная процедура для естественно свежего и ухоженного вида кожи.'
      ] : [
        'Мікрострумова процедура, також відома як біоструми або біоліфтинг, — це сучасний неінвазивний anti-age догляд в апаратній косметології. У нашій студії у Мюнхені-Хайдхаузен ми працюємо з професійним обладнанням, яке посилає дуже слабкі електричні імпульси в мікроамперному діапазоні.',
        'М’які імпульси відчуваються як приємні та освіжаючі. Після процедури шкіра може виглядати підтягнутішою, свіжішою та відпочилою, а дрібні зморшки — менш помітними. Комфортно, без голок і, як правило, без періоду відновлення.',
        'Процедура підходить для багатьох типів шкіри і особливо популярна при зниженні пружності, набряклому вигляді шкіри, втомленому кольорі обличчя та дрібних зморшках. Багато наших клієнтів з Мюнхена та околиць цінують мікрострумову процедуру як м’який догляд без голок — без ботоксу та філерів.',
        'Як регулярний anti-age догляд, догляд після естетичних процедур або для втомленої шкіри — мікрострумова процедура у Мюнхені — це м’яка, комфортна процедура для природно свіжого та доглянутого вигляду шкіри.'
      ]}
      benefits={language === 'de' ? [
        'Kann die Haut straffer wirken lassen – ohne Injektionen oder Skalpell',
        'Für definierter wirkende Gesichtskonturen',
        'Kann die hauteigene Spannkraft unterstützen',
        'Belebende und entspannende Anwendung',
        'Kann feine Linien und Fältchen weniger sichtbar machen und Schwellungen optisch mildern',
        'Für ein strafferes Hautgefühl und ein verfeinert wirkendes Hautbild',
        'Für ein frisches, weniger geschwollen wirkendes Hautbild',
        'Die Augenpartie kann frischer und weniger geschwollen wirken',
        'Strahlender, erholt wirkender Teint – ideal nach Stress oder Schlafmangel',
        'Angenehm, entspannend und in der Regel ohne Ausfallzeiten',
        'Kombinierbar mit anderen Behandlungen (Phonophorese, Ultraschall, LED-Lichtanwendung)',
        'Geeignet für viele Hauttypen und Altersgruppen'
      ] : language === 'ru' ? [
        'Кожа может выглядеть более подтянутой — без инъекций и скальпеля',
        'Для более чётких на вид контуров лица',
        'Может поддерживать упругость кожи',
        'Освежающая и расслабляющая процедура',
        'Мелкие морщины могут стать менее заметными, отёчность — визуально меньше',
        'Для ощущения более упругой кожи и более ровного на вид рельефа',
        'Для свежего, менее отёчного вида кожи',
        'Зона вокруг глаз может выглядеть свежее и менее отёчной',
        'Сияющий, отдохнувший на вид цвет лица – идеально после стресса или недосыпа',
        'Комфортно, расслабляюще и, как правило, без периода восстановления',
        'Комбинируется с другими процедурами (фонофорез, ультразвук, LED-процедура)',
        'Подходит для многих типов кожи и возрастных групп'
      ] : [
        'Шкіра може виглядати підтягнутішою — без ін\'єкцій та скальпеля',
        'Для чіткіших на вигляд контурів обличчя',
        'Може підтримувати пружність шкіри',
        'Освіжаюча та розслаблююча процедура',
        'Дрібні зморшки можуть стати менш помітними, набряклість — візуально меншою',
        'Для відчуття пружнішої шкіри та рівнішого на вигляд рельєфу',
        'Для свіжого, менш набряклого вигляду шкіри',
        'Зона навколо очей може виглядати свіжішою та менш набряклою',
        'Сяючий, відпочилий на вигляд колір обличчя – ідеально після стресу або недосипання',
        'Комфортно, розслаблююче та, як правило, без періоду відновлення',
        'Поєднується з іншими процедурами (фонофорез, ультразвук, LED-процедура)',
        'Підходить для багатьох типів шкіри та вікових груп'
      ]}
      steps={language === 'de' ? [
        {
          title: '1. Kostenlose Beratung und Hautanalyse',
          description: 'Wir besprechen Ihre Hautbedürfnisse, analysieren Ihren Hauttyp und legen die Behandlungszonen fest. Dabei klären wir alle Fragen zu Ablauf, möglichen Ergebnissen und empfohlener Anzahl der Sitzungen.'
        },
        {
          title: '2. Gründliche Reinigung der Haut',
          description: 'Die Haut wird sanft gereinigt und von Make-up, Talg und Unreinheiten befreit. Anschließend wird ein spezielles leitfähiges Gel aufgetragen, das die Mikroströme optimal übertragen kann.'
        },
        {
          title: '3. Mikrostrom-Behandlung (45-90 Minuten)',
          description: 'Mit speziellen Elektroden werden sanfte Mikroströme nach einer festgelegten Technik über die einzelnen Gesichtspartien geführt. Die Behandlung wird meist als sehr angenehm und entspannend empfunden – viele Kunden schlafen dabei sogar ein. Die sanften Impulse können die Haut frischer und belebter wirken lassen.'
        },
        {
          title: '4. Abschlusspflege und Nachbehandlung',
          description: 'Nach der Mikrostrom-Behandlung tragen wir eine beruhigende Maske und pflegende Produkte auf, um die Haut zu pflegen und das Ergebnis abzurunden. Optional kann die Behandlung mit Phonophorese, LED-Lichtanwendung oder hochwertigen Seren kombiniert werden.'
        },
        {
          title: '5. Empfehlungen für zu Hause',
          description: 'Für ein möglichst lang anhaltendes Ergebnis erhalten Sie individuelle Pflegeempfehlungen für zu Hause sowie einen Plan für Folgebehandlungen.'
        }
      ] : language === 'ru' ? [
        {
          title: '1. Бесплатная консультация и анализ кожи',
          description: 'Мы обсуждаем ваши потребности кожи, анализируем тип кожи и определяем зоны обработки. Отвечаем на все вопросы о процедуре, возможных результатах и рекомендуемом количестве сеансов.'
        },
        {
          title: '2. Тщательное очищение кожи',
          description: 'Кожа мягко очищается от макияжа, кожного сала и загрязнений. Затем наносится специальный проводящий гель для оптимальной передачи микротоков.'
        },
        {
          title: '3. Микротоковая процедура (45-90 минут)',
          description: 'Специальными электродами мягкие микротоки проводятся по определённой технике по отдельным зонам лица. Процедура обычно ощущается очень комфортной и приятно расслабляет – многие клиенты даже засыпают. Мягкие импульсы помогают коже выглядеть свежее и бодрее.'
        },
        {
          title: '4. Завершающий уход',
          description: 'После микротоковой процедуры наносим успокаивающую маску и питательные средства для ухода за кожей и завершения процедуры. По желанию процедуру можно комбинировать с фонофорезом, LED-процедурой или сыворотками.'
        },
        {
          title: '5. Рекомендации для дома',
          description: 'Чтобы результат сохранялся как можно дольше, вы получите индивидуальные рекомендации по уходу дома и план последующих процедур.'
        }
      ] : [
        {
          title: '1. Безкоштовна консультація та аналіз шкіри',
          description: 'Ми обговорюємо ваші потреби шкіри, аналізуємо тип шкіри та визначаємо зони обробки. Відповідаємо на всі питання про процедуру, можливі результати та рекомендовану кількість сеансів.'
        },
        {
          title: '2. Ретельне очищення шкіри',
          description: 'Шкіра м\'яко очищується від макіяжу, шкірного сала та забруднень. Потім наноситься спеціальний провідний гель для оптимальної передачі мікрострумів.'
        },
        {
          title: '3. Мікрострумова процедура (45-90 хвилин)',
          description: 'Спеціальними електродами м\'які мікроструми проводяться за визначеною технікою по окремих зонах обличчя. Процедура зазвичай відчувається дуже комфортною та приємно розслаблює – багато клієнтів навіть засинають. М\'які імпульси допомагають шкірі виглядати свіжішою та бадьорішою.'
        },
        {
          title: '4. Завершальний догляд',
          description: 'Після мікрострумової процедури наносимо заспокійливу маску та поживні засоби для догляду за шкірою та завершення процедури. За бажанням процедуру можна поєднувати з фонофорезом, LED-процедурою або сироватками.'
        },
        {
          title: '5. Рекомендації для дому',
          description: 'Щоб результат зберігався якомога довше, ви отримаєте індивідуальні рекомендації з догляду вдома та план наступних процедур.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      priceSection="apparative-antiaging"
      contraindications={language === 'de' ? [
        'Schwangerschaft',
        'Herzschrittmacher',
        'Epilepsie',
        'Metallimplantate im Gesicht',
        'Krebs oder Chemotherapie',
        'Thrombose',
        'Frische Filler oder Botox (mind. 2 Wochen Abstand)'
      ] : language === 'ru' ? [
        'Беременность',
        'Кардиостимулятор',
        'Эпилепсия',
        'Металлические имплантаты на лице',
        'Онкология или химиотерапия',
        'Тромбоз',
        'Свежие филлеры или ботокс (минимум 2 недели перерыва)'
      ] : [
        'Вагітність',
        'Кардіостимулятор',
        'Епілепсія',
        'Металеві імплантати на обличчі',
        'Онкологія або хіміотерапія',
        'Тромбоз',
        'Нещодавні філери або ботокс (мінімум 2 тижні перерви)'
      ]}
      faq={language === 'de' ? [
        {
          q: 'Wie oft sollte ich die Mikrostrom-Behandlung machen?',
          a: 'In der Regel empfehlen wir eine Kur von 8–12 Behandlungen, idealerweise 1–2 Mal pro Woche. Nach Abschluss der Kur genügt meist eine Erhaltungsbehandlung alle 3–4 Wochen, um das straffer wirkende Hautbild zu pflegen.'
        },
        {
          q: 'Spürt man die Mikroströme während der Behandlung?',
          a: 'Die Mikroströme sind so schwach, dass sie in der Regel kaum oder gar nicht spürbar sind. Die Behandlung wird von den meisten Kunden als sehr angenehm und entspannend empfunden – viele schlafen sogar dabei ein.'
        },
        {
          q: 'Wann sehe ich erste Ergebnisse der Mikrostrom-Behandlung?',
          a: 'Viele Kunden bemerken bereits nach der ersten Behandlung ein frischer und straffer wirkendes Hautbild. Ein deutlicheres Ergebnis zeigt sich meist nach 6–10 Sitzungen – Ergebnisse sind individuell verschieden.'
        },
        {
          q: 'Ist die Mikrostrom-Behandlung vergleichbar mit Botox oder Fillern?',
          a: 'Nein. Botox und Filler sind ärztliche Injektionsbehandlungen. Die Mikrostrom-Behandlung ist eine sanfte kosmetische Anwendung ohne Injektionen, die die Haut frischer und straffer wirken lassen kann.'
        }
      ] : language === 'ru' ? [
        {
          q: 'Как часто нужно делать микротоковую процедуру?',
          a: 'Обычно рекомендуем курс из 8–12 процедур, в идеале 1–2 раза в неделю. После курса, как правило, достаточно поддерживающей процедуры раз в 3–4 недели, чтобы поддерживать подтянутый вид кожи.'
        },
        {
          q: 'Чувствуются ли микротоки во время процедуры?',
          a: 'Микротоки настолько слабые, что обычно почти или совсем не ощущаются. Большинство клиентов воспринимает процедуру как очень комфортную и расслабляющую – многие даже засыпают.'
        },
        {
          q: 'Когда я увижу первые результаты микротоковой процедуры?',
          a: 'Многие клиенты замечают более свежий и подтянутый вид кожи уже после первой процедуры. Более выраженный результат обычно заметен после 6–10 сеансов — результаты индивидуальны.'
        },
        {
          q: 'Сравнима ли микротоковая процедура с ботоксом или филлерами?',
          a: 'Нет. Ботокс и филлеры — это врачебные инъекционные процедуры. Микротоковая процедура — мягкий косметический уход без инъекций, после которого кожа может выглядеть свежее и подтянутее.'
        }
      ] : [
        {
          q: 'Як часто потрібно робити мікрострумову процедуру?',
          a: 'Зазвичай рекомендуємо курс із 8–12 процедур, в ідеалі 1–2 рази на тиждень. Після курсу, як правило, достатньо підтримуючої процедури раз на 3–4 тижні, щоб підтримувати підтягнутий вигляд шкіри.'
        },
        {
          q: 'Чи відчуваються мікроструми під час процедури?',
          a: 'Мікроструми настільки слабкі, що зазвичай майже або зовсім не відчуваються. Більшість клієнтів сприймає процедуру як дуже комфортну та розслаблюючу – багато хто навіть засинає.'
        },
        {
          q: 'Коли я побачу перші результати мікрострумової процедури?',
          a: 'Багато клієнтів помічають свіжіший та підтягнутіший вигляд шкіри вже після першої процедури. Виразніший результат зазвичай помітний після 6–10 сеансів — результати індивідуальні.'
        },
        {
          q: 'Чи порівнянна мікрострумова процедура з ботоксом або філерами?',
          a: 'Ні. Ботокс і філери — це лікарські ін’єкційні процедури. Мікрострумова процедура — м’який косметичний догляд без ін’єкцій, після якого шкіра може виглядати свіжішою та підтягнутішою.'
        }
      ]}
      additionalSections={<RecommendedServices />}
      ctaTitle={language === 'de' ? "Bereit für ein frischer wirkendes Hautbild in München?" : language === 'ru' ? "Готовы к более свежему виду кожи в Мюнхене?" : "Готові до свіжішого вигляду шкіри у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre Mikrostrom-Behandlung in unserem Studio in München-Haidhausen und gönnen Sie Ihrer Haut eine belebende Pflege – ohne Nadeln, angenehm und in der Regel ohne Ausfallzeiten. Kostenlose Beratung inklusive!"
        : language === 'ru' ? "Запишитесь на микротоковую процедуру в нашей студии в Мюнхене-Хайдхаузен и подарите коже освежающий уход — без игл, комфортно и, как правило, без периода восстановления. Бесплатная консультация включена!"
        : "Запишіться на мікрострумову процедуру в нашій студії у Мюнхені-Хайдхаузен та подаруйте шкірі освіжаючий догляд — без голок, комфортно та, як правило, без періоду відновлення. Безкоштовна консультація включена!"}
    />
  );
};

export default Biostrom;
