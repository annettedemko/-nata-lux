'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Waves, Star, Zap, Droplet } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { ProcedureSchema } from '@/components/ProcedureSchema';
import { PremiumGallery } from '@/components/PremiumGallery';

const Kavitation = () => {
  const { language } = useLanguage();

  // Schema section
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/kavitation-behandlung.webp']}
      russianImages={['/kavitation-zertifikat-muenchen.webp']}
      ukrainianImages={['/kavitation-zertifikat-muenchen-ua.webp']}
      altTextGerman="Kavitation Schema"
      altTextRussian="Схема кавитации"
      altTextUkrainian="Схема кавітації"
      scale={0.5}
    />
  );

  // Additional sections with gallery and recommended services
  const AdditionalSections = () => (
    <>
      <PremiumGallery
        images={['/ultraschall-kavitation-muenchen.jpeg', '/kavitation-fettreduktion.jpeg', '/kavitation-ergebnis.jpeg']}
        title={language === 'de' ? 'Unsere Arbeiten' : language === 'ru' ? 'Наши работы' : 'Наші роботи'}
      />
      <div className="mt-12">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6 text-center">
          {language === 'de' ? 'Empfohlene Kombinationen' : language === 'ru' ? 'Рекомендуемые комбинации' : 'Рекомендовані комбінації'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard
            title="RF-Vakuum"
            description={language === 'de' ? 'Radiofrequenz mit Vakuum, kann das Erscheinungsbild von Cellulite (Orangenhaut) mildern' : language === 'ru' ? 'Радиочастоты с вакуумом, могут сделать «апельсиновую корку» менее заметной' : 'Радіочастоти з вакуумом, можуть зробити «апельсинову шкірку» менш помітною'}
            icon={Star}
            href="/services/koerperbehandlungen/rf-vakuum"
            image="/rf-vakuum-koerperbehandlung-muenchen.webp"
          />
          <ServiceCard
            title="RF-Lifting"
            description={language === 'de' ? 'Radiofrequenz für ein straffer wirkendes Hautbild' : language === 'ru' ? 'Радиочастоты для более подтянутого вида кожи' : 'Радіочастоти для більш підтягнутого вигляду шкіри'}
            icon={Zap}
            href="/services/apparative-anti-aging/rf-lifting"
            image="/rf-lifting-behandlung-muenchen.jpeg"
          />
          <ServiceCard
            title={language === 'de' ? 'Ultraschall' : language === 'ru' ? 'Ультразвук' : 'Ультразвук'}
            description={language === 'de' ? 'Intensive Hautpflege mit Ultraschall' : language === 'ru' ? 'Интенсивный уход за кожей с ультразвуком' : 'Інтенсивний догляд за шкірою з ультразвуком'}
            icon={Droplet}
            href="/services/apparative-anti-aging/ultraschall"
            image="/kavitation-behandlung-muenchen.jpeg"
          />
        </div>
      </div>
    </>
  );

  return (
    <ServicePageLayout
      icon={Waves}
      title={language === 'de' ? "Ultraschallkavitation in München — schonendes Body-Contouring ohne Operation" : language === 'ru' ? "Кавитация в Мюнхене — бережное моделирование тела с помощью ультразвука" : "Кавітація у Мюнхені — дбайливе моделювання тіла за допомогою ультразвуку"}
      subtitle={language === 'de' ? "Nicht-invasive Körperformung und Silhouetten-Modellierung mit moderner Ultraschalltechnologie in München-Haidhausen" : language === 'ru' ? "Неинвазивная коррекция фигуры и моделирование силуэта с помощью современной ультразвуковой технологии в Мюнхене-Хайдхаузен" : "Неінвазивна корекція фігури та моделювання силуету за допомогою сучасної ультразвукової технології у Мюнхені-Хайдхаузен"}
      aboutTitle={language === 'de' ? "Was ist Ultraschallkavitation?" : language === 'ru' ? "Что такое ультразвуковая кавитация" : "Що таке ультразвукова кавітація"}
      aboutDescription={[
        language === 'de'
          ? 'Ultraschallkavitation ist eine nicht-invasive kosmetische Methode mit niederfrequentem Ultraschall (28–40 kHz), die die gezielte Formung lokaler Problemzonen unterstützen kann. Der Ultraschallkopf wird sanft über die Haut der gewünschten Zone geführt — ohne Operation, ohne Schnitte und in der Regel ohne Ausfallzeiten.'
          : language === 'ru'
            ? 'Ультразвуковая кавитация — это неинвазивный косметический метод с использованием низкочастотного ультразвука (28–40 кГц), который может способствовать целенаправленному моделированию локальных проблемных зон. Ультразвуковую насадку мягко ведут по коже выбранной зоны — без операции, без разрезов и, как правило, без периода восстановления.'
            : 'Ультразвукова кавітація — це неінвазивний косметичний метод із використанням низькочастотного ультразвуку (28–40 кГц), який може сприяти цілеспрямованому моделюванню локальних проблемних зон. Ультразвукову насадку м\'яко ведуть по шкірі обраної зони — без операції, без розрізів і, як правило, без періоду відновлення.',

        language === 'de'
          ? 'Die Kavitation ist eine kosmetische Behandlung und ersetzt keine ausgewogene Ernährung und Bewegung. Unterstützend empfehlen wir: viel Wasser trinken, moderate Bewegung, gesunde Ernährung.'
          : language === 'ru'
            ? 'Кавитация — это косметическая процедура, она не заменяет сбалансированное питание и движение. Для поддержки результата рекомендуем: пить много воды, умеренно двигаться, правильно питаться.'
            : 'Кавітація — це косметична процедура, вона не замінює збалансоване харчування та рух. Для підтримки результату рекомендуємо: пити багато води, помірно рухатися, правильно харчуватися.',

        language === 'de'
          ? 'Geeignet für hartnäckige Problemzonen bei BMI 18–30. Typische Zonen: Bauch, Hüften, Oberschenkel, Gesäß, Arme. Kombinierbar mit RF-Lifting, Vakuum-Massage und kosmetischer Lymphdrainage-Massage.'
          : language === 'ru'
            ? 'Подходит для упорных проблемных зон при ИМТ 18–30. Типичные зоны: живот, бёдра, галифе, ягодицы, руки. Можно комбинировать с RF-лифтингом, вакуумным массажем и косметическим лимфодренажным массажем.'
            : 'Підходить для наполегливих проблемних зон при ІМТ 18–30. Типові зони: живіт, стегна, галіфе, сідниці, руки. Можна поєднувати з RF-ліфтингом, вакуумним масажем та косметичним лімфодренажним масажем.'
      ]}
      benefits={[
        language === 'de' ? 'Kann die gezielte Figurformung ohne Operation unterstützen' : language === 'ru' ? 'Может способствовать моделированию фигуры без операции' : 'Може сприяти моделюванню фігури без операції',
        language === 'de' ? 'Kann die Silhouette in den behandelten Zonen sichtbar formen' : language === 'ru' ? 'Может визуально подчеркнуть силуэт в обработанных зонах' : 'Може візуально підкреслити силует в оброблених зонах',
        language === 'de' ? 'Kann das Erscheinungsbild von Cellulite (Orangenhaut) mildern' : language === 'ru' ? 'Может сделать проявления целлюлита менее заметными' : 'Може зробити прояви целюліту менш помітними',
        language === 'de' ? 'In der Regel gut verträglich und entspannend' : language === 'ru' ? 'Как правило, хорошо переносится' : 'Як правило, добре переноситься',
        language === 'de' ? 'In der Regel keine Ausfallzeiten' : language === 'ru' ? 'Как правило, без периода восстановления' : 'Як правило, без періоду відновлення',
        language === 'de' ? 'Schonende, nicht-invasive Option ohne Operation' : language === 'ru' ? 'Бережный неинвазивный вариант без операции' : 'Дбайливий неінвазивний варіант без операції',
        language === 'de' ? 'Erste Veränderungen oft nach 3–4 Behandlungen sichtbar' : language === 'ru' ? 'Первые изменения часто заметны после 3–4 процедур' : 'Перші зміни часто помітні після 3–4 процедур'
      ]}
      steps={[
        {
          title: language === 'de' ? '1. Beratung und Vermessung' : language === 'ru' ? '1. Консультация и замеры' : '1. Консультація та заміри',
          description: language === 'de'
            ? 'Analyse der Problemzonen, Messung der Umfänge, Besprechung der Ziele.'
            : language === 'ru'
              ? 'Анализ проблемных зон, измерение объёмов, обсуждение целей.'
              : 'Аналіз проблемних зон, вимірювання об\'ємів, обговорення цілей.'
        },
        {
          title: language === 'de' ? '2. Vorbereitung' : language === 'ru' ? '2. Подготовка' : '2. Підготовка',
          description: language === 'de'
            ? 'Reinigung der Zone und Auftragen des Ultraschall-Gels.'
            : language === 'ru'
              ? 'Очищение зоны и нанесение ультразвукового геля.'
              : 'Очищення зони та нанесення ультразвукового гелю.'
        },
        {
          title: language === 'de' ? '3. Kavitation (30-60 Min.)' : language === 'ru' ? '3. Кавитация (30-60 мин.)' : '3. Кавітація (30-60 хв.)',
          description: language === 'de'
            ? 'Sanfte Behandlung mit Ultraschall. In der Regel gut verträglich.'
            : language === 'ru'
              ? 'Мягкая обработка ультразвуком. Как правило, хорошо переносится.'
              : 'М\'яка обробка ультразвуком. Як правило, добре переноситься.'
        },
        {
          title: language === 'de' ? '4. Nachbehandlung' : language === 'ru' ? '4. Последующий уход' : '4. Подальший догляд',
          description: language === 'de'
            ? 'Optional Kombination mit kosmetischer Lymphdrainage-Massage, RF-Lifting oder Vakuum-Massage.'
            : language === 'ru'
              ? 'Опционально комбинация с косметическим лимфодренажным массажем, RF-лифтингом или вакуумным массажем.'
              : 'За бажанням поєднання з косметичним лімфодренажним масажем, RF-ліфтингом або вакуумним масажем.'
        },
        {
          title: language === 'de' ? '5. Empfehlungen' : language === 'ru' ? '5. Рекомендации' : '5. Рекомендації',
          description: language === 'de'
            ? 'Viel Wasser, Bewegung, gesunde Ernährung. Kur: 8–12 Behandlungen, 1× pro Woche.'
            : language === 'ru'
              ? 'Много воды, движение, здоровое питание. Курс: 8–12 процедур, 1× в неделю.'
              : 'Багато води, рух, здорове харчування. Курс: 8–12 процедур, 1× на тиждень.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      additionalSections={<AdditionalSections />}
      priceSection="body-treatments"
      contraindications={[
        language === 'de' ? 'Schwangerschaft und Stillzeit' : language === 'ru' ? 'Беременность и кормление грудью' : 'Вагітність та годування грудьми',
        language === 'de' ? 'Herzschrittmacher oder implantierte elektronische Geräte' : language === 'ru' ? 'Кардиостимулятор или имплантированные электронные устройства' : 'Кардіостимулятор або імплантовані електронні пристрої',
        language === 'de' ? 'Leber- oder Nierenerkrankungen' : language === 'ru' ? 'Заболевания печени или почек' : 'Захворювання печінки або нирок',
        language === 'de' ? 'Diabetes oder schwere Stoffwechselerkrankungen' : language === 'ru' ? 'Диабет или тяжёлые метаболические заболевания' : 'Діабет або тяжкі метаболічні захворювання',
        language === 'de' ? 'Thrombose, Krampfadern oder schwere Venenerkrankungen im Behandlungsbereich' : language === 'ru' ? 'Тромбоз, варикоз или тяжёлые заболевания вен в зоне обработки' : 'Тромбоз, варикоз або тяжкі захворювання вен у зоні обробки',
        language === 'de' ? 'Krebs, Chemotherapie oder Strahlentherapie' : language === 'ru' ? 'Онкология, химиотерапия или лучевая терапия' : 'Онкологія, хіміотерапія або променева терапія',
        language === 'de' ? 'Epilepsie oder neurologische Erkrankungen' : language === 'ru' ? 'Эпилепсия или неврологические заболевания' : 'Епілепсія або неврологічні захворювання',
        language === 'de' ? 'Frische Operationen im Behandlungsbereich (mind. 6 Monate Abstand)' : language === 'ru' ? 'Недавние операции в зоне обработки (мин. 6 месяцев после)' : 'Нещодавні операції в зоні обробки (мін. 6 місяців після)',
        language === 'de' ? 'Metallimplantate, Spirale oder andere Fremdkörper im Behandlungsbereich' : language === 'ru' ? 'Металлические имплантаты, спираль или другие инородные тела в зоне обработки' : 'Металеві імплантати, спіраль або інші сторонні тіла в зоні обробки',
        language === 'de' ? 'Hautinfektionen, Entzündungen oder offene Wunden' : language === 'ru' ? 'Кожные инфекции, воспаления или открытые раны' : 'Шкірні інфекції, запалення або відкриті рани',
        language === 'de' ? 'BMI über 30 (Kavitation ist keine Methode zur Gewichtsreduktion)' : language === 'ru' ? 'ИМТ выше 30 (кавитация не является методом снижения веса)' : 'ІМТ вище 30 (кавітація не є методом зниження ваги)'
      ]}
      faq={[
        {
          q: language === 'de' ? 'Wie viele Kavitationsbehandlungen brauche ich für sichtbare Ergebnisse?' : language === 'ru' ? 'Сколько процедур кавитации нужно для видимого результата?' : 'Скільки процедур кавітації потрібно для видимого результату?',
          a: language === 'de'
            ? "Für ein bestmögliches Ergebnis empfehlen wir eine Kur von 8–12 Behandlungen, idealerweise 1× pro Woche (mind. 5–7 Tage Abstand zwischen den Sitzungen). Erste sichtbare Veränderungen zeigen sich oft nach 3–4 Behandlungen — die Haut kann straffer und glatter wirken, die Problemzone definierter. Die Effekte bauen sich über die gesamte Kur hinweg auf; wie stark sich die Silhouette in den behandelten Zonen verändert, ist individuell sehr unterschiedlich (abhängig von Ausgangssituation, Hauttyp und Lebensweise) und kann nicht garantiert werden. Nach Abschluss der Kur können Erhaltungsbehandlungen alle 2–3 Monate sinnvoll sein, um das Ergebnis möglichst lange zu bewahren."
            : language === 'ru'
              ? "Для наилучшего результата мы рекомендуем курс из 8–12 процедур, в идеале 1× в неделю (мин. 5–7 дней перерыв между сеансами). Первые видимые изменения часто заметны после 3–4 процедур — кожа может выглядеть более упругой и гладкой, а проблемная зона — более очерченной. Эффект накапливается в течение всего курса; насколько изменится силуэт в обработанных зонах, очень индивидуально (зависит от исходной ситуации, типа кожи и образа жизни) и не может быть гарантировано. После завершения курса могут быть целесообразны поддерживающие сеансы каждые 2–3 месяца, чтобы как можно дольше сохранить результат."
              : "Для найкращого результату ми рекомендуємо курс із 8–12 процедур, в ідеалі 1× на тиждень (мін. 5–7 днів перерва між сеансами). Перші видимі зміни часто помітні після 3–4 процедур — шкіра може виглядати більш пружною та гладкою, а проблемна зона — більш окресленою. Ефект накопичується протягом усього курсу; наскільки зміниться силует в оброблених зонах, дуже індивідуально (залежить від вихідної ситуації, типу шкіри та способу життя) і не може бути гарантовано. Після завершення курсу можуть бути доцільними підтримуючі сеанси кожні 2–3 місяці, щоб якомога довше зберегти результат."
        },
        {
          q: language === 'de' ? 'Ist die Ultraschallkavitation schmerzhaft?' : language === 'ru' ? 'Ультразвуковая кавитация болезненна?' : 'Ультразвукова кавітація болісна?',
          a: language === 'de'
            ? "Die Ultraschallkavitation ist in der Regel gut verträglich und wird von den meisten Kunden als angenehm und entspannend empfunden. Während der Behandlung spüren Sie meist nur ein leichtes Summen oder Vibrieren des Ultraschallkopfes, eventuell eine sanfte Wärme. Manche Kunden berichten von einem leichten Kribbeln oder „innerlichen Vibrieren“ — das ist eine typische Begleiterscheinung der Kavitation. Die Behandlung erfolgt von außen über die Haut, ohne Nadeln und ohne Schnitte. Das Empfinden ist individuell; sagen Sie uns jederzeit Bescheid, wenn Ihnen etwas unangenehm ist — wir passen die Intensität dann an."
            : language === 'ru'
              ? "Ультразвуковая кавитация, как правило, хорошо переносится, и большинство клиентов воспринимают её как приятную и расслабляющую. Во время процедуры вы обычно чувствуете лишь лёгкое жужжание или вибрацию ультразвуковой насадки, возможно мягкое тепло. Некоторые клиенты отмечают лёгкое покалывание или «внутреннюю вибрацию» — это типичное ощущение при кавитации. Процедура проводится снаружи, через кожу, без игл и без разрезов. Ощущения индивидуальны; сообщите нам в любой момент, если вам что-то неприятно, — мы скорректируем интенсивность."
              : "Ультразвукова кавітація, як правило, добре переноситься, і більшість клієнтів сприймають її як приємну та розслаблюючу. Під час процедури ви зазвичай відчуваєте лише легке гудіння або вібрацію ультразвукової насадки, можливо м’яке тепло. Деякі клієнти відзначають легке поколювання або «внутрішню вібрацію» — це типове відчуття під час кавітації. Процедура проводиться ззовні, через шкіру, без голок і без розрізів. Відчуття індивідуальні; повідомте нам будь-коли, якщо вам щось неприємно, — ми скоригуємо інтенсивність."
        },
        {
          q: language === 'de' ? 'Was sollte ich nach der Kavitation beachten?' : language === 'ru' ? 'Что нужно учитывать после кавитации?' : 'Що потрібно враховувати після кавітації?',
          a: language === 'de'
            ? "Nach der Behandlung empfehlen wir, ausreichend Wasser zu trinken (ca. 2–3 Liter täglich, sofern ärztlich nichts dagegen spricht), sich moderat zu bewegen (z. B. ein Spaziergang) und 48 Stunden auf Alkohol zu verzichten. Eine ausgewogene Ernährung und regelmäßige Bewegung bleiben die Grundlage für eine schöne Silhouette — die Kavitation ist eine kosmetische Ergänzung, kein Ersatz dafür. Diese Empfehlungen können dazu beitragen, das Behandlungsergebnis zu unterstützen. Bei Fragen oder Unsicherheiten beraten wir Sie gerne persönlich."
            : language === 'ru'
              ? "После процедуры мы рекомендуем пить достаточно воды (около 2–3 литров в день, если нет медицинских ограничений), умеренно двигаться (например, прогулка) и 48 часов воздерживаться от алкоголя. Сбалансированное питание и регулярное движение остаются основой красивого силуэта — кавитация является косметическим дополнением, а не их заменой. Соблюдение этих рекомендаций может помочь поддержать результат процедуры. Если у вас есть вопросы или сомнения, мы с радостью проконсультируем вас лично."
              : "Після процедури ми рекомендуємо пити достатньо води (близько 2–3 літрів на день, якщо немає медичних обмежень), помірно рухатися (наприклад, прогулянка) та 48 годин утримуватися від алкоголю. Збалансоване харчування та регулярний рух залишаються основою гарного силуету — кавітація є косметичним доповненням, а не їх заміною. Дотримання цих рекомендацій може допомогти підтримати результат процедури. Якщо у вас є запитання чи сумніви, ми з радістю проконсультуємо вас особисто."
        },
        {
          q: language === 'de' ? 'Nehme ich durch Kavitation ab (verliere ich Gewicht)?' : language === 'ru' ? 'Я похудею с помощью кавитации (потеряю вес)?' : 'Чи схудну я за допомогою кавітації (чи втрачу вагу)?',
          a: language === 'de'
            ? "Nein — Kavitation ist keine Methode zur Gewichtsreduktion, sondern eine kosmetische Behandlung, die die gezielte Körperkonturierung und Formung unterstützen kann. Mögliche Veränderungen zeigen sich, wenn überhaupt, an der Silhouette der behandelten Zonen und fallen individuell unterschiedlich aus — nicht auf der Waage. Kavitation eignet sich für Menschen mit normalem oder leicht erhöhtem BMI (18–30), die einzelne „Problemzonen“ gezielt formen möchten. Wenn Ihr Ziel eine allgemeine Gewichtsabnahme ist, wenden Sie sich bitte an Ihren Arzt oder eine Ernährungsberatung — Kavitation kann später als kosmetische Ergänzung zur Feinmodellierung der Silhouette eingesetzt werden."
            : language === 'ru'
              ? "Нет — кавитация не является методом снижения веса, это косметическая процедура, которая может способствовать целенаправленной коррекции контуров тела. Возможные изменения, если они наступают, проявляются в силуэте обработанных зон и индивидуальны — а не в показаниях весов. Кавитация подходит людям с нормальным или слегка повышенным ИМТ (18–30), которые хотят целенаправленно скорректировать отдельные «проблемные зоны». Если ваша цель — общее снижение веса, обратитесь, пожалуйста, к врачу или специалисту по питанию — кавитацию можно затем использовать как косметическое дополнение для точной коррекции силуэта."
              : "Ні — кавітація не є методом зниження ваги, це косметична процедура, яка може сприяти цілеспрямованій корекції контурів тіла. Можливі зміни, якщо вони настають, проявляються в силуеті оброблених зон та є індивідуальними — а не в показниках ваг. Кавітація підходить людям з нормальним або злегка підвищеним ІМТ (18–30), які хочуть цілеспрямовано скоригувати окремі «проблемні зони». Якщо ваша мета — загальне зниження ваги, зверніться, будь ласка, до лікаря або фахівця з харчування — кавітацію можна потім використовувати як косметичне доповнення для точної корекції силуету."
        },
        {
          q: language === 'de' ? 'Was ist der Unterschied zwischen Kavitation und Liposuktion (Fettabsaugung)?' : language === 'ru' ? 'В чём разница между кавитацией и липосакцией?' : 'У чому різниця між кавітацією та ліпосакцією?',
          a: language === 'de'
            ? "Es handelt sich um zwei grundlegend verschiedene Dinge: 🔹 Die Liposuktion (Fettabsaugung) ist ein ärztlicher, chirurgischer Eingriff unter Narkose oder örtlicher Betäubung, der nur von Ärztinnen und Ärzten durchgeführt wird und mit einer entsprechenden Erholungszeit verbunden ist. 🔸 Die Kavitation ist eine nicht-invasive kosmetische Behandlung ohne Betäubung, ohne Schnitte und ohne Nadeln, bei der Ultraschall von außen über die Haut angewendet wird und die die Körperformung unterstützen kann. In der Regel gibt es keine Ausfallzeiten. Mögliche Veränderungen entwickeln sich graduell über die Kur hinweg, fallen individuell unterschiedlich aus und sind nicht mit dem Ergebnis eines chirurgischen Eingriffs vergleichbar. Die Kavitation ersetzt keinen ärztlichen Eingriff — sie ist eine sanfte kosmetische Option für Menschen, die lokale Problemzonen ohne Operation pflegen und formen möchten. Bei Fragen zu chirurgischen Verfahren wenden Sie sich bitte an eine Fachärztin oder einen Facharzt."
            : language === 'ru'
              ? "Это два принципиально разных подхода: 🔹 Липосакция — это врачебное хирургическое вмешательство под наркозом или местной анестезией, которое проводят только врачи и после которого требуется соответствующий период восстановления. 🔸 Кавитация — это неинвазивная косметическая процедура без анестезии, без разрезов и без игл, при которой ультразвук применяется снаружи, через кожу, и может способствовать коррекции фигуры. Как правило, период восстановления не требуется. Возможные изменения развиваются постепенно в течение курса, индивидуальны и несопоставимы с результатом хирургического вмешательства. Кавитация не заменяет врачебное вмешательство — это мягкий косметический вариант для тех, кто хочет ухаживать за локальными проблемными зонами и корректировать их без операции. По вопросам хирургических методов обращайтесь, пожалуйста, к врачу-специалисту."
              : "Це два принципово різні підходи: 🔹 Ліпосакція — це лікарське хірургічне втручання під наркозом або місцевою анестезією, яке проводять лише лікарі і після якого потрібен відповідний період відновлення. 🔸 Кавітація — це неінвазивна косметична процедура без анестезії, без розрізів і без голок, під час якої ультразвук застосовується ззовні, через шкіру, і може сприяти корекції фігури. Як правило, період відновлення не потрібен. Можливі зміни розвиваються поступово протягом курсу, є індивідуальними та не порівнянні з результатом хірургічного втручання. Кавітація не замінює лікарське втручання — це м’який косметичний варіант для тих, хто хоче доглядати за локальними проблемними зонами та коригувати їх без операції. З питань хірургічних методів звертайтеся, будь ласка, до лікаря-спеціаліста."
        },
        {
          q: language === 'de' ? 'Kann ich Kavitation mit anderen Behandlungen kombinieren?' : language === 'ru' ? 'Можно ли комбинировать кавитацию с другими процедурами?' : 'Чи можна поєднувати кавітацію з іншими процедурами?',
          a: language === 'de'
            ? "Ja, Kavitation lässt sich gut mit anderen Behandlungen kombinieren — die Kombination kann die Wirkung sinnvoll ergänzen. Besonders beliebte Kombinationen: 🔸 Kavitation + kosmetische Lymphdrainage-Massage = wohltuende Massage für ein angenehm leichtes Körpergefühl. 🔸 Kavitation + RF-Lifting Körper = Körperformung + ein straffer wirkendes Hautbild für eine harmonischere Kontur, z. B. nach einer Gewichtsabnahme oder Schwangerschaft. 🔸 Kavitation + Vakuum-Massage = belebt die Haut und kann das Erscheinungsbild von Cellulite (Orangenhaut) mildern. Die Kombinationen können individuell auf Ihre Body-Sculpting-Ziele abgestimmt werden. Wir beraten Sie gerne in unserem Studio in München-Haidhausen zu den passenden Kombinationen für Ihre Ziele."
            : language === 'ru'
              ? "Да, кавитацию хорошо сочетать с другими процедурами — комбинация может удачно дополнить эффект. Особенно популярные комбинации: 🔸 Кавитация + косметический лимфодренажный массаж = приятный массаж для ощущения лёгкости в теле. 🔸 Кавитация + RF-лифтинг тела = моделирование фигуры + более подтянутый вид кожи для гармоничного контура, например после снижения веса или беременности. 🔸 Кавитация + вакуумный массаж = освежает кожу и может сделать «апельсиновую корку» менее заметной. Комбинации могут быть индивидуально адаптированы к вашим целям body-sculpting. Мы с радостью проконсультируем вас в нашей студии в Мюнхене-Хайдхаузен и подберём подходящие комбинации под ваши цели."
              : "Так, кавітацію добре поєднувати з іншими процедурами — поєднання може вдало доповнити ефект. Особливо популярні комбінації: 🔸 Кавітація + косметичний лімфодренажний масаж = приємний масаж для відчуття легкості в тілі. 🔸 Кавітація + RF-ліфтинг тіла = моделювання фігури + більш підтягнутий вигляд шкіри для гармонійного контуру, наприклад після зниження ваги або вагітності. 🔸 Кавітація + вакуумний масаж = освіжає шкіру та може зробити «апельсинову шкірку» менш помітною. Комбінації можуть бути індивідуально адаптовані до ваших цілей body-sculpting. Ми з радістю проконсультуємо вас у нашій студії у Мюнхені-Хайдхаузен та підберемо відповідні комбінації під ваші цілі."
        },
        {
          q: language === 'de' ? 'Gibt es Ausfallzeiten nach der Kavitation?' : language === 'ru' ? 'Есть ли период восстановления после кавитации?' : 'Чи є період відновлення після кавітації?',
          a: language === 'de'
            ? "In der Regel gibt es keine Ausfallzeiten nach der Kavitation. Sie können meist direkt nach der Behandlung Ihrem normalen Alltag nachgehen, arbeiten gehen, Auto fahren oder leichten Sport treiben. Die Haut kann unmittelbar nach der Behandlung leicht gerötet sein oder sich warm anfühlen, was meist innerhalb von 30–60 Minuten abklingt. Manche Kunden berichten von einem leichten Druck- oder Völlegefühl in der behandelten Zone, das in der Regel innerhalb von 24 Stunden abklingt. Sollten ungewöhnliche Beschwerden auftreten, melden Sie sich bitte bei uns. Das macht Kavitation zu einer gut planbaren Body-Contouring-Behandlung für Berufstätige."
            : language === 'ru'
              ? "Как правило, период восстановления после кавитации не требуется. Обычно вы можете сразу после процедуры вернуться к привычной жизни, идти на работу, водить машину или заниматься лёгким спортом. Кожа сразу после процедуры может быть слегка покрасневшей или тёплой на ощупь, обычно это проходит в течение 30–60 минут. Некоторые клиенты отмечают лёгкое чувство давления или наполненности в обработанной зоне, которое, как правило, проходит в течение 24 часов. Если появятся необычные ощущения, пожалуйста, свяжитесь с нами. Поэтому кавитацию удобно планировать даже при плотном рабочем графике."
              : "Як правило, період відновлення після кавітації не потрібен. Зазвичай ви можете одразу після процедури повернутися до звичного життя, йти на роботу, водити машину або займатися легким спортом. Шкіра одразу після процедури може бути злегка почервонілою або теплою на дотик, зазвичай це минає протягом 30–60 хвилин. Деякі клієнти відзначають легке відчуття тиску або наповненості в обробленій зоні, яке, як правило, минає протягом 24 годин. Якщо з’являться незвичні відчуття, будь ласка, зв’яжіться з нами. Тому кавітацію зручно планувати навіть за щільного робочого графіка."
        },
        {
          q: language === 'de' ? 'Für wen ist Kavitation geeignet?' : language === 'ru' ? 'Для кого подходит кавитация?' : 'Для кого підходить кавітація?',
          a: language === 'de'
            ? "Kavitation eignet sich für Frauen und Männer mit normalem oder leicht erhöhtem BMI (18–30), die einzelne Problemzonen gezielt formen möchten — ergänzend zu ausgewogener Ernährung und Bewegung. Typische Zonen: Bauch (Unterbauch, „Love Handles“), Hüften („Reiterhosen“), Oberschenkel (Innen- und Außenseite), Gesäß, Oberarme, Knie, unterer Rücken. Auch nach einer Schwangerschaft (nach Ende der Stillzeit) oder einer Gewichtsabnahme kann Kavitation zur Feinmodellierung der Silhouette eingesetzt werden. Nicht geeignet ist Kavitation bei starkem Übergewicht (BMI > 30), in Schwangerschaft und Stillzeit, bei Leber-/Nierenerkrankungen, Herzschrittmachern, Thrombose/Krampfadern und einigen anderen gesundheitlichen Zuständen (siehe Kontraindikationen). Wir besprechen alle Kontraindikationen in der kostenlosen Beratung in unserem Kosmetikstudio in München."
            : language === 'ru'
              ? "Кавитация подходит женщинам и мужчинам с нормальным или слегка повышенным ИМТ (18–30), которые хотят целенаправленно скорректировать отдельные проблемные зоны — в дополнение к сбалансированному питанию и движению. Типичные зоны: живот (нижняя часть живота, «ушки»), бока («галифе»), внутренняя и наружная поверхность бёдер, ягодицы, плечи, колени, поясница. Также после беременности (по окончании грудного вскармливания) или снижения веса кавитацию можно использовать для точной коррекции силуэта. Кавитация не подходит при сильном избыточном весе (ИМТ > 30), во время беременности и кормления грудью, при заболеваниях печени/почек, кардиостимуляторе, тромбозе/варикозе и некоторых других состояниях здоровья (см. противопоказания). Мы обсуждаем все противопоказания на бесплатной консультации в нашей косметологической студии в Мюнхене."
              : "Кавітація підходить жінкам і чоловікам з нормальним або злегка підвищеним ІМТ (18–30), які хочуть цілеспрямовано скоригувати окремі проблемні зони — на додаток до збалансованого харчування та руху. Типові зони: живіт (нижня частина живота, «вушка»), боки («галіфе»), внутрішня та зовнішня поверхня стегон, сідниці, плечі, коліна, поперек. Також після вагітності (після завершення грудного вигодовування) або зниження ваги кавітацію можна використовувати для точної корекції силуету. Кавітація не підходить при значній надмірній вазі (ІМТ > 30), під час вагітності та годування грудьми, при захворюваннях печінки/нирок, кардіостимуляторі, тромбозі/варикозі та деяких інших станах здоров’я (див. протипоказання). Ми обговорюємо всі протипоказання на безкоштовній консультації в нашій косметологічній студії у Мюнхені."
        }
      ]}
      ctaTitle={language === 'de' ? "Bereit für eine definiertere Silhouette in München?" : language === 'ru' ? "Готовы к более очерченному силуэту в Мюнхене?" : "Готові до більш окресленого силуету у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre Ultraschallkavitation in unserem Kosmetikstudio in München-Haidhausen und unterstützen Sie die Formung hartnäckiger Problemzonen — sanft, in der Regel gut verträglich und ohne Operation. Kostenlose Beratung inklusive!"
        : language === 'ru'
          ? "Запишитесь сейчас на ультразвуковую кавитацию в нашей косметологической студии в Мюнхене-Хайдхаузен и поддержите моделирование упорных проблемных зон — мягко, как правило, хорошо переносится и без операции. Бесплатная консультация включена!"
          : "Запишіться зараз на ультразвукову кавітацію в нашій косметологічній студії у Мюнхені-Хайдхаузен та підтримайте моделювання наполегливих проблемних зон — м'яко, як правило, добре переноситься та без операції. Безкоштовна консультація включена!"
      }
    />
  );
};

export default Kavitation;
