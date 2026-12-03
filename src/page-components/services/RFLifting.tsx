'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Zap, Droplet, Activity, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ServiceCard } from '@/components/ServiceCard';
import { ProcedureSchema } from '@/components/ProcedureSchema';
import { PremiumGallery } from '@/components/PremiumGallery';

const RFLifting = () => {
  const { language } = useLanguage();
  // Schema section
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/rf-lifting-zertifikat-muenchen.webp']}
      russianImages={['/rf-lifting-gesicht.webp']}
      ukrainianImages={['/rf-lifting-gesicht-ua.webp']}
      altTextGerman="RF-Lifting Gesicht Schema"
      altTextRussian="Схема RF-лифтинга лица"
      altTextUkrainian="Схема RF-ліфтингу обличчя"
      scale={0.67}
    />
  );

  // Custom section for Face RF benefits
  const RFApplications = () => (
    <div className="space-y-6 mb-12">
      <div className="glass rounded-2xl p-8">
        <h2 className="text-2xl font-heading font-semibold text-brand-espresso mb-6">
          {language === 'de' ? 'Was gibt RF-Lifting Gesicht' : language === 'ru' ? 'Что даёт RF-лифтинг лица' : 'Що дає RF-ліфтинг обличчя'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-brand-gold mb-3">
              {language === 'de' ? 'Ergebnisse' : language === 'ru' ? 'Результаты' : 'Результати'}
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold mt-1">✓</span>
                <span>{language === 'de' ? 'Das Gesichtsoval kann straffer wirken' : language === 'ru' ? 'Овал лица может выглядеть более подтянутым' : 'Овал обличчя може виглядати підтягнутішим'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold mt-1">✓</span>
                <span>{language === 'de' ? 'Das Doppelkinn kann weniger ausgeprägt wirken' : language === 'ru' ? 'Второй подбородок может стать менее выраженным' : 'Друге підборіддя може стати менш вираженим'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold mt-1">✓</span>
                <span>{language === 'de' ? 'Fältchen und Linien können weniger sichtbar werden' : language === 'ru' ? 'Морщины могут стать менее заметными' : 'Зморшки можуть стати менш помітними'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold mt-1">✓</span>
                <span>{language === 'de' ? 'Eine glatter wirkende Hautstruktur' : language === 'ru' ? 'Более гладкий на вид рельеф кожи' : 'Гладкіший на вигляд рельєф шкіри'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold mt-1">✓</span>
                <span>{language === 'de' ? 'Ein erholt wirkendes Gesicht' : language === 'ru' ? 'Лицо выглядит более отдохнувшим' : 'Обличчя виглядає більш відпочилим'}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-brand-gold mb-3">
              {language === 'de' ? 'Vorteile' : language === 'ru' ? 'Преимущества' : 'Переваги'}
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold">→</span>
                <span>{language === 'de' ? 'Ein frischeres Aussehen ist oft schon nach der 1. Behandlung möglich' : language === 'ru' ? 'Более свежий вид часто возможен уже после 1 процедуры' : 'Свіжіший вигляд часто можливий уже після 1 процедури'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold">→</span>
                <span>{language === 'de' ? 'Angenehm und ohne Injektionen' : language === 'ru' ? 'Комфортно и без инъекций' : 'Комфортно та без ін’єкцій'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold">→</span>
                <span>{language === 'de' ? 'In der Regel keine Ausfallzeiten' : language === 'ru' ? 'Как правило, без периода восстановления' : 'Як правило, без періоду відновлення'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold">→</span>
                <span>{language === 'de' ? 'Ganzjährig möglich' : language === 'ru' ? 'Можно проводить круглый год' : 'Можна проводити цілий рік'}</span>
              </li>
              <li className="flex items-start gap-2 text-brand-espresso/80">
                <span className="text-brand-gold">→</span>
                <span>{language === 'de' ? 'Für Frauen und Männer' : language === 'ru' ? 'Для женщин и мужчин' : 'Для жінок та чоловіків'}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ideal Combinations */}
      <div className="glass rounded-2xl p-8">
        <h3 className="text-2xl font-heading font-semibold text-brand-espresso mb-4">
          {language === 'de' ? 'Ideale Kombinationen' : language === 'ru' ? 'Идеальные сочетания' : 'Ідеальні поєднання'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <span className="text-brand-gold text-xl">•</span>
            <div>
              <p className="font-semibold text-brand-espresso">
                {language === 'de' ? 'RF + Mikrostrom-Anwendung' : language === 'ru' ? 'RF + микротоки' : 'RF + мікроструми'}
              </p>
              <p className="text-sm text-brand-espresso/70">
                {language === 'de' ? 'Für ein noch frischer und straffer wirkendes Hautbild' : language === 'ru' ? 'Для ещё более свежего и подтянутого вида кожи' : 'Для ще свіжішого та підтягнутішого вигляду шкіри'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-brand-gold text-xl">•</span>
            <div>
              <p className="font-semibold text-brand-espresso">
                {language === 'de' ? 'RF + Phonophorese' : language === 'ru' ? 'RF + фонофорез' : 'RF + фонофорез'}
              </p>
              <p className="text-sm text-brand-espresso/70">
                {language === 'de' ? 'Intensive Feuchtigkeitspflege' : language === 'ru' ? 'Интенсивный увлажняющий уход' : 'Інтенсивний зволожувальний догляд'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <PremiumGallery
        images={['/rf-lifting-behandlung-muenchen.jpeg', '/rf-lifting-ergebnis.webp', '/rf-lifting-vorher-nachher.webp']}
        title={language === 'de' ? 'Vorher-Nachher – Ergebnisse sind individuell verschieden' : language === 'ru' ? 'До и после — результаты индивидуальны' : 'До та після — результати індивідуальні'}
      />

      {/* Related Services */}
      <div className="mt-12">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-espresso mb-6 text-center">
          {language === 'de' ? 'Weitere empfohlene Behandlungen' : language === 'ru' ? 'Рекомендуемые процедуры' : 'Рекомендовані процедури'}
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
            title={language === 'de' ? 'RF-Vakuum (Körper)' : language === 'ru' ? 'RF-вакуум (тело)' : 'RF-вакуум (тіло)'}
            description={language === 'de' ? 'Radiofrequenz mit Vakuum für eine straffer wirkende Haut am Körper' : language === 'ru' ? 'Радиочастоты с вакуумом для более подтянутого вида кожи тела' : 'Радіочастоти з вакуумом для підтягнутішого вигляду шкіри тіла'}
            icon={Star}
            href="/services/koerperbehandlungen/rf-vakuum"
            image="/rf-vakuum-koerperbehandlung-muenchen.webp"
          />
          <ServiceCard
            title={language === 'de' ? 'Biostrom' : language === 'ru' ? 'Биотоки' : 'Біоструми'}
            description={language === 'de' ? 'Sanfte Mikrostrom-Anwendung für ein frischer wirkendes Hautbild' : language === 'ru' ? 'Мягкая микротоковая процедура для более свежего вида кожи' : 'М\'яка мікрострумова процедура для свіжішого вигляду шкіри'}
            icon={Activity}
            href="/services/apparative-anti-aging/biostrom"
            image="/apparative-anti-aging-geraet-muenchen.webp"
          />
        </div>
      </div>
    </div>
  );

  return (
    <ServicePageLayout
      icon={Zap}
      title={language === 'de' ? "RF-Lifting Gesicht in München — Für ein straffer und frischer wirkendes Hautbild ohne Operation" : language === 'ru' ? "RF-лифтинг лица в Мюнхене — для более подтянутого и свежего вида кожи без операции" : "RF-ліфтинг обличчя у Мюнхені — для підтягнутішого та свіжішого вигляду шкіри без операції"}
      subtitle={language === 'de' ? "Kosmetische Radiofrequenz-Behandlung für ein natürlich straffer wirkendes Gesicht in München-Haidhausen" : language === 'ru' ? "Косметическая радиочастотная процедура для естественно подтянутого вида лица в Мюнхене-Хайдхаузен" : "Косметична радіочастотна процедура для природно підтягнутого вигляду обличчя у Мюнхені-Хайдхаузен"}
      aboutTitle={language === 'de' ? "Was ist RF-Lifting (Radiofrequenz-Lifting)?" : language === 'ru' ? "Что такое RF-лифтинг" : "Що таке RF-ліфтинг"}
      aboutDescription={[
        language === 'de'
          ? 'RF-Lifting Gesicht ist eine nicht-invasive kosmetische Anti-Aging-Behandlung mit Radiofrequenz-Technologie. Die Haut wird dabei kontrolliert und angenehm erwärmt. Das kann die Haut straffer, glatter und frischer wirken lassen.'
          : language === 'ru' ? 'RF-лифтинг лица — это неинвазивная косметическая anti-age процедура с использованием радиочастотной технологии. Кожа при этом контролируемо и приятно прогревается. Благодаря этому кожа может выглядеть более подтянутой, гладкой и свежей.'
          : 'RF-ліфтинг обличчя — це неінвазивна косметична anti-age процедура з використанням радіочастотної технології. Шкіра при цьому контрольовано та приємно прогрівається. Завдяки цьому шкіра може виглядати підтягнутішою, гладшою та свіжішою.',

        language === 'de'
          ? 'Anders als Botox oder Filler kommt RF-Lifting ganz ohne Nadeln aus — in der Regel ohne Ausfallzeiten und mit angenehmem Wärmegefühl. Ideal für Gesicht, Hals und Dekolleté.'
          : language === 'ru' ? 'В отличие от ботокса или филлеров, RF-лифтинг обходится без игл — как правило, без периода восстановления и с приятным ощущением тепла. Идеально для лица, шеи и декольте.'
          : 'На відміну від ботоксу або філерів, RF-ліфтинг обходиться без голок — як правило, без періоду відновлення та з приємним відчуттям тепла. Ідеально для обличчя, шиї та декольте.'
      ]}
      benefits={[
        language === 'de' ? 'Die Haut kann oft schon nach der ersten Behandlung straffer wirken' : language === 'ru' ? 'Кожа часто может выглядеть более подтянутой уже после первой процедуры' : 'Шкіра часто може виглядати підтягнутішою вже після першої процедури',
        language === 'de' ? 'Kann die hauteigene Spannkraft unterstützen – für ein frisch wirkendes Hautbild' : language === 'ru' ? 'Может поддерживать упругость кожи — для свежего вида кожи' : 'Може підтримувати пружність шкіри — для свіжого вигляду шкіри',
        language === 'de' ? 'Ohne Injektionen, ohne OP, in der Regel ohne Ausfallzeiten' : language === 'ru' ? 'Без инъекций, без операции, как правило, без периода восстановления' : 'Без ін\'єкцій, без операції, як правило, без періоду відновлення',
        language === 'de' ? 'Für ein straffer wirkendes Gesichtsoval, eine definierter wirkende Kinnpartie und glatter wirkende Haut' : language === 'ru' ? 'Для более подтянутого на вид овала, более чёткой на вид линии подбородка и более гладкого вида кожи' : 'Для підтягнутішого на вигляд овалу, чіткішої на вигляд лінії підборіддя та гладшого вигляду шкіри',
        language === 'de' ? 'Angenehm — meist nur ein wohliges Wärmegefühl' : language === 'ru' ? 'Комфортно — обычно лишь приятное тепло' : 'Комфортно — зазвичай лише приємне тепло',
        language === 'de' ? 'Für viele Hauttypen ab 25 Jahren' : language === 'ru' ? 'Для многих типов кожи от 25 лет' : 'Для багатьох типів шкіри від 25 років'
      ]}
      steps={[
        {
          title: language === 'de' ? '1. Beratung' : language === 'ru' ? '1. Консультация' : '1. Консультація',
          description: language === 'de'
            ? 'Analyse Ihres Hauttyps und Behandlungsziele. Klärung aller Fragen.'
            : language === 'ru' ? 'Анализ типа кожи и целей. Ответы на все вопросы.'
            : 'Аналіз типу шкіри та цілей. Відповіді на всі питання.'
        },
        {
          title: language === 'de' ? '2. Vorbereitung' : language === 'ru' ? '2. Подготовка' : '2. Підготовка',
          description: language === 'de'
            ? 'Reinigung und Auftragen des Kontaktgels.'
            : language === 'ru' ? 'Очищение и нанесение контактного геля.'
            : 'Очищення та нанесення контактного гелю.'
        },
        {
          title: language === 'de' ? '3. Behandlung (60 Min.)' : language === 'ru' ? '3. Процедура (60 мин.)' : '3. Процедура (60 хв.)',
          description: language === 'de'
            ? 'Sanfte RF-Behandlung mit angenehmer Wärme. Die Gesamtbehandlungsdauer beträgt ca. 60 Min.: Gesicht 30 Min., Hals 15 Min., Dekolleté 15 Min.'
            : language === 'ru' ? 'Мягкая RF-обработка с приятным теплом. Общая продолжительность процедуры около 60 мин.: лицо 30 мин., шея 15 мин., декольте 15 мин.'
            : 'М\'яка RF-обробка з приємним теплом. Загальна тривалість процедури близько 60 хв.: обличчя 30 хв., шия 15 хв., декольте 15 хв.'
        },
        {
          title: language === 'de' ? '4. Empfehlung' : language === 'ru' ? '4. Рекомендации' : '4. Рекомендації',
          description: language === 'de'
            ? '8–12 Behandlungen, 1–2× pro Woche. Erhaltung: 1× pro Monat.'
            : language === 'ru' ? '8–12 процедур, 1–2× в неделю. Поддержание: 1× в месяц.'
            : '8–12 процедур, 1–2× на тиждень. Підтримка: 1× на місяць.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      // Add custom section for Face vs Body RF
      additionalSections={<RFApplications />}
      priceSection="apparative-antiaging"
      contraindications={[
        language === 'de' ? 'Schwangerschaft und Stillzeit' : language === 'ru' ? 'Беременность и кормление грудью' : 'Вагітність та годування груддю',
        language === 'de' ? 'Herzschrittmacher oder implantierte elektronische Geräte (ICD, Insulinpumpe)' : language === 'ru' ? 'Кардиостимулятор или имплантированные электронные устройства (ИКД, инсулиновая помпа)' : 'Кардіостимулятор або імплантовані електронні пристрої (ІКД, інсулінова помпа)',
        language === 'de' ? 'Metallimplantate im Behandlungsbereich (Platten, Schrauben, Zahnimplantate)' : language === 'ru' ? 'Металлические имплантаты в зоне обработки (пластины, винты, зубные имплантаты)' : 'Металеві імплантати в зоні обробки (пластини, гвинти, зубні імплантати)',
        language === 'de' ? 'Aktive Hautinfektionen, Herpes, offene Wunden oder Entzündungen' : language === 'ru' ? 'Активные кожные инфекции, герпес, открытые раны или воспаления' : 'Активні шкірні інфекції, герпес, відкриті рани або запалення',
        language === 'de' ? 'Frische Filler oder Botox im Behandlungsbereich (mind. 2 Wochen Abstand)' : language === 'ru' ? 'Недавние филлеры или ботокс в зоне обработки (мин. 2 недели после)' : 'Нещодавні філери або ботокс у зоні обробки (мін. 2 тижні після)',
        language === 'de' ? 'Autoimmunerkrankungen (Lupus, Sklerodermie)' : language === 'ru' ? 'Аутоиммунные заболевания (волчанка, склеродермия)' : 'Автоімунні захворювання (вовчак, склеродермія)',
        language === 'de' ? 'Krebs, Chemotherapie oder Strahlentherapie' : language === 'ru' ? 'Онкология, химиотерапия или лучевая терапия' : 'Онкологія, хіміотерапія або променева терапія',
        language === 'de' ? 'Epilepsie oder neurologische Erkrankungen' : language === 'ru' ? 'Эпилепсия или неврологические заболевания' : 'Епілепсія або неврологічні захворювання',
        language === 'de' ? 'Schwere Herz-Kreislauf-Erkrankungen' : language === 'ru' ? 'Тяжёлые сердечно-сосудистые заболевания' : 'Тяжкі серцево-судинні захворювання',
        language === 'de' ? 'Thrombose oder schwere Venenerkrankungen im Behandlungsbereich' : language === 'ru' ? 'Тромбоз или тяжёлые заболевания вен в зоне обработки' : 'Тромбоз або тяжкі захворювання вен у зоні обробки'
      ]}
      faq={[
        {
          q: language === 'de' ? 'Wie viele Behandlungen brauche ich?' : language === 'ru' ? 'Сколько процедур нужно?' : 'Скільки процедур потрібно?',
          a: language === 'de'
            ? 'Wir empfehlen meist 8–12 Behandlungen, 1–2× pro Woche. Die Haut kann oft schon direkt nach der Behandlung straffer wirken, ein deutlicheres Ergebnis zeigt sich meist nach 2–3 Monaten. Das Ergebnis hält erfahrungsgemäß mehrere Monate an und ist individuell verschieden. Erhaltung: 1× monatlich.'
            : language === 'ru' ? 'Обычно рекомендуем 8–12 процедур, 1–2× в неделю. Кожа часто может выглядеть более подтянутой сразу после процедуры, более выраженный результат — обычно через 2–3 месяца. Результат, как правило, сохраняется несколько месяцев и индивидуален. Поддержание: 1× в месяц.'
            : 'Зазвичай рекомендуємо 8–12 процедур, 1–2× на тиждень. Шкіра часто може виглядати підтягнутішою одразу після процедури, виразніший результат — зазвичай через 2–3 місяці. Результат, як правило, зберігається кілька місяців та є індивідуальним. Підтримка: 1× на місяць.'
        },
        {
          q: language === 'de' ? 'Ist RF-Lifting unangenehm?' : language === 'ru' ? 'Это неприятно?' : 'Це неприємно?',
          a: language === 'de'
            ? 'In der Regel nicht – die Behandlung wird meist als sehr angenehm empfunden. Sie spüren in der Regel nur eine wohlige Wärme — viele Kunden entspannen sich so sehr, dass sie einschlafen.'
            : language === 'ru' ? 'Как правило, нет — процедура обычно ощущается очень комфортной. Как правило, вы чувствуете только приятное тепло — многие клиенты расслабляются так, что засыпают.'
            : 'Як правило, ні — процедура зазвичай відчувається дуже комфортною. Як правило, ви відчуваєте лише приємне тепло — багато клієнтів розслабляються так, що засинають.'
        },
        {
          q: language === 'de' ? 'Gibt es Ausfallzeiten?' : language === 'ru' ? 'Нужен период восстановления?' : 'Чи потрібен період відновлення?',
          a: language === 'de'
            ? 'In der Regel nicht – Sie können direkt zurück in den Alltag. Eine leichte Rötung klingt meist innerhalb von 1–3 Stunden ab.'
            : language === 'ru' ? 'Как правило, нет — можно сразу вернуться к обычной жизни. Лёгкое покраснение обычно проходит за 1–3 часа.'
            : 'Як правило, ні — можна одразу повернутися до звичного життя. Легке почервоніння зазвичай минає за 1–3 години.'
        },
        {
          q: language === 'de' ? 'Für wen ist RF-Lifting geeignet?' : language === 'ru' ? 'Для кого подходит?' : 'Для кого підходить?',
          a: language === 'de'
            ? 'Für viele Hauttypen ab 25 Jahren. Ideal bei nachlassender Spannkraft, weicher Kinnpartie, Fältchen und müde wirkender Haut. Für Frauen und Männer.'
            : language === 'ru' ? 'Для многих типов кожи от 25 лет. Идеально при снижении упругости, нечётком контуре подбородка, мелких морщинах и усталом виде кожи. Для женщин и мужчин.'
            : 'Для багатьох типів шкіри від 25 років. Ідеально при зниженні пружності, нечіткому контурі підборіддя, дрібних зморшках та втомленому вигляді шкіри. Для жінок та чоловіків.'
        },
      ]}
      ctaTitle={language === 'de' ? "Bereit für ein straffer wirkendes Hautbild in München?" : language === 'ru' ? "Готовы к более подтянутому виду кожи в Мюнхене?" : "Готові до підтягнутішого вигляду шкіри у Мюнхені?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre RF-Lifting Gesicht Behandlung in München-Haidhausen — für ein straffer und frischer wirkendes Hautbild ohne Operation und mit angenehmem Wärmegefühl. Kostenlose Beratung inklusive!"
        : language === 'ru' ? "Запишитесь на RF-лифтинг лица в Мюнхене-Хайдхаузен — для более подтянутого и свежего вида кожи без операции и с приятным ощущением тепла. Бесплатная консультация включена!"
        : "Запишіться на RF-ліфтинг обличчя у Мюнхені-Хайдхаузен — для підтягнутішого та свіжішого вигляду шкіри без операції та з приємним відчуттям тепла. Безкоштовна консультація включена!"
      }
    />
  );
};

export default RFLifting;
