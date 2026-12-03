'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Scissors } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { PremiumGallery } from '@/components/PremiumGallery';
import { ProcedureSchema } from '@/components/ProcedureSchema';

const Microneedling = () => {
  const { language } = useLanguage();

  const galleryImages = ['/microneedling-gesicht-muenchen.webp', '/microneedling-behandlung.webp', '/microneedling-ergebnis.webp', '/microneedling-vorher-nachher.webp', '/microneedling-resultat.webp'];

  // Schema section
  const schemaSection = (
    <ProcedureSchema
      germanImages={['/microneedling-zertifikat-muenchen.webp']}
      russianImages={['/microneedling-detail.webp']}
      ukrainianImages={['/microneedling-detail-ua.webp']}
      altTextGerman="Microneedling Schema"
      altTextRussian="Схема микронидлинга"
      altTextUkrainian="Схема мікронідлінгу"
      scale={0.67}
    />
  );

  const photoGallery = (
    <PremiumGallery images={galleryImages} />
  );

  return (
    <ServicePageLayout
      icon={Scissors}
      title="Microneedling"
      subtitle={language === 'de'
        ? "Kosmetische Hautbehandlung für ein frischeres Hautbild, eine ebenmäßiger wirkende Hautstruktur und eine gepflegte Kopfhaut"
        : language === 'ru' ? "Косметическая процедура для более свежего вида кожи, визуально более ровного рельефа и ухода за кожей головы"
        : "Косметична процедура для свіжішого вигляду шкіри, візуально рівнішого рельєфу та догляду за шкірою голови"}
      aboutTitle={language === 'de' ? "Was ist Microneedling?" : language === 'ru' ? "Что такое микронидлинг?" : "Що таке мікронідлінг?"}
      aboutDescription={language === 'de' ? [
        'Microneedling ist eine moderne kosmetische Behandlung für ein frischeres, ebenmäßiger wirkendes Hautbild. Mit einem speziellen Gerät werden feine Mikrokanäle in der oberen Hautschicht erzeugt, über die anschließend aufgetragene Pflegewirkstoffe besser aufgenommen werden können.',
        'In Kombination mit Pflegewirkstoffen wie Hyaluronsäure, Vitaminen und Exosomen kann die Haut dadurch straffer, glatter und frischer wirken.',
        'Microneedling kann eingesetzt werden, um feine Linien und Fältchen weniger sichtbar zu machen und das Erscheinungsbild von Unebenheiten der Hautstruktur, Pigmentflecken, vergrößerten Poren und Dehnungsstreifen optisch zu mildern. An der Kopfhaut wird es als pflegende Kopfhautbehandlung eingesetzt. Bei Hauterkrankungen oder krankhaftem Haarausfall wenden Sie sich bitte an eine Hautärztin oder einen Hautarzt.',
        'Die Behandlung ist für Gesicht, Hals, Dekolleté, Kopfhaut und andere Körperzonen geeignet und kann je nach Hautzustand und Behandlungsziel individuell angepasst werden.'
      ] : language === 'ru' ? [
        'Микронидлинг — современная косметическая процедура для более свежего и ровного вида кожи. С помощью специального аппарата в верхнем слое кожи создаются тонкие микроканалы, через которые нанесённые затем ухаживающие активные вещества могут лучше проникать.',
        'В сочетании с ухаживающими активными веществами — гиалуроновой кислотой, витаминами и экзосомами — кожа может выглядеть более упругой, гладкой и свежей.',
        'Микронидлинг может применяться для того, чтобы мелкие морщины стали менее заметными, а неровности рельефа, пигментные пятна, расширенные поры и растяжки — визуально мягче. На коже головы процедура применяется как ухаживающая. При кожных заболеваниях или патологическом выпадении волос, пожалуйста, обратитесь к врачу-дерматологу.',
        'Процедура подходит для лица, шеи, декольте, кожи головы и других зон тела и может быть индивидуально адаптирована в зависимости от состояния кожи и целей процедуры.'
      ] : [
        'Мікронідлінг — сучасна косметична процедура для свіжішого та рівнішого вигляду шкіри. За допомогою спеціального апарату у верхньому шарі шкіри створюються тонкі мікроканали, через які нанесені потім доглядові активні речовини можуть краще проникати.',
        'У поєднанні з доглядовими активними речовинами — гіалуроновою кислотою, вітамінами та екзосомами — шкіра може виглядати пружнішою, гладшою та свіжішою.',
        'Мікронідлінг може застосовуватися для того, щоб дрібні зморшки стали менш помітними, а нерівності рельєфу, пігментні плями, розширені пори та розтяжки — візуально м’якшими. На шкірі голови процедура застосовується як доглядова. При шкірних захворюваннях або патологічному випадінні волосся, будь ласка, зверніться до лікаря-дерматолога.',
        'Процедура підходить для обличчя, шиї, декольте, шкіри голови та інших зон тіла і може бути індивідуально адаптована залежно від стану шкіри та цілей процедури.'
      ]}
      benefits={language === 'de' ? [
        'Für ein frischeres, ebenmäßiger wirkendes Hautbild',
        'Kann feine Linien und Fältchen weniger sichtbar machen',
        'Kann Unebenheiten der Hautstruktur optisch mildern',
        'Poren können feiner wirken',
        'Für einen ebenmäßigeren Hautton',
        'Für ein strafferes, festeres Hautgefühl',
        'Pflegt die Kopfhaut',
        'Kann die Aufnahme von Pflegewirkstoffen verbessern',
        'Kann Dehnungsstreifen optisch mildern',
        'Für viele Hauttypen geeignet',
        'Geringe Ausfallzeit',
        'Natürlich wirkendes Ergebnis ohne Füllstoffe'
      ] : language === 'ru' ? [
        'Для более свежего и ровного вида кожи',
        'Мелкие морщины могут стать менее заметными',
        'Может визуально сгладить неровности рельефа кожи',
        'Поры могут выглядеть менее заметными',
        'Для более ровного тона кожи',
        'Для ощущения более упругой и подтянутой кожи',
        'Уход за кожей головы',
        'Может улучшить проникновение ухаживающих веществ',
        'Может визуально смягчить растяжки',
        'Подходит для многих типов кожи',
        'Минимальный период восстановления',
        'Естественный результат без филлеров'
      ] : [
        'Для свіжішого та рівнішого вигляду шкіри',
        'Дрібні зморшки можуть стати менш помітними',
        'Може візуально згладити нерівності рельєфу шкіри',
        'Пори можуть виглядати менш помітними',
        'Для рівнішого тону шкіри',
        'Для відчуття пружнішої та підтягнутої шкіри',
        'Догляд за шкірою голови',
        'Може покращити проникнення доглядових речовин',
        'Може візуально пом’якшити розтяжки',
        'Підходить для багатьох типів шкіри',
        'Мінімальний період відновлення',
        'Природний результат без філерів'
      ]}
      steps={language === 'de' ? [
        {
          title: 'Hautvorbereitung',
          description: 'Gründliche Reinigung und Desinfektion. Bei Bedarf Auftragen einer betäubenden Creme für mehr Komfort.'
        },
        {
          title: 'Microneedling-Behandlung',
          description: 'Präzise Behandlung mit dem Microneedling-Gerät. Tiefe und Intensität werden individuell angepasst.'
        },
        {
          title: 'Auftragen der Pflegewirkstoffe',
          description: 'Auftragen von Seren mit Exosomen, Hyaluronsäure, Vitaminen oder Kollagen – abgestimmt auf Ihr Behandlungsziel.'
        },
        {
          title: 'Abschluss & Pflege',
          description: 'Beruhigende Maske, Darsonval oder Peeling falls nötig. Pflegeanweisungen für zu Hause.'
        }
      ] : language === 'ru' ? [
        {
          title: 'Подготовка кожи',
          description: 'Тщательное очищение и дезинфекция. При необходимости нанесение анестезирующего крема для большего комфорта.'
        },
        {
          title: 'Процедура микронидлинг',
          description: 'Точная обработка аппаратом для микронидлинга. Глубина и интенсивность подбираются индивидуально.'
        },
        {
          title: 'Нанесение активных веществ',
          description: 'Нанесение сывороток с экзосомами, гиалуроновой кислотой, витаминами или коллагеном — с учётом ваших целей.'
        },
        {
          title: 'Завершение и уход',
          description: 'Успокаивающая маска, дарсонваль или пилинг при необходимости. Инструкции по уходу дома.'
        }
      ] : [
        {
          title: 'Підготовка шкіри',
          description: 'Ретельне очищення та дезінфекція. За потреби нанесення знеболювального крему для більшого комфорту.'
        },
        {
          title: 'Процедура мікронідлінг',
          description: 'Точна обробка апаратом для мікронідлінгу. Глибина та інтенсивність підбираються індивідуально.'
        },
        {
          title: 'Нанесення активних речовин',
          description: 'Нанесення сироваток з екзосомами, гіалуроновою кислотою, вітамінами або колагеном — з урахуванням ваших цілей.'
        },
        {
          title: 'Завершення та догляд',
          description: 'Заспокійлива маска, дарсонваль або пілінг за потреби. Інструкції з догляду вдома.'
        }
      ]}
      procedureSchema={schemaSection}
      additionalSections={photoGallery}
      priceSection="microneedling"
      contraindications={language === 'de' ? [
        'Aktive Akne oder Hautinfektionen',
        'Akuter Herpes (Behandlung frühestens 2 Wochen nach Abheilung)',
        'Schwangerschaft und Stillzeit',
        'Einnahme von Blutverdünnern oder Isotretinoin',
        'Diabetes (nur mit ärztlicher Erlaubnis)',
        'Keloidneigung',
        'Frische Sonnenbräune oder Sonnenbrand',
        'Rosacea im aktiven Stadium',
        'Autoimmunerkrankungen'
      ] : language === 'ru' ? [
        'Активные акне или кожные инфекции',
        'Активный герпес (процедура не ранее чем через 2 недели после заживления)',
        'Беременность и период кормления',
        'Приём препаратов, разжижающих кровь, или изотретиноина',
        'Диабет (только с разрешения врача)',
        'Склонность к келоидным рубцам',
        'Свежий загар или солнечный ожог',
        'Розацеа в активной стадии',
        'Аутоиммунные заболевания'
      ] : [
        'Активне акне або шкірні інфекції',
        'Активний герпес (процедура не раніше ніж через 2 тижні після загоєння)',
        'Вагітність та період годування',
        'Прийом препаратів, що розріджують кров, або ізотретиноїну',
        'Діабет (тільки з дозволу лікаря)',
        'Схильність до келоїдних рубців',
        'Свіжа засмага або сонячний опік',
        'Розацеа в активній стадії',
        'Автоімунні захворювання'
      ]}
      faq={language === 'de' ? [
        {
          q: 'Ist Microneedling schmerzhaft?',
          a: 'Mit betäubender Creme ist die Behandlung gut erträglich. Sie spüren ein leichtes Kribbeln oder Prickeln. Die Empfindlichkeit variiert je nach behandelter Zone.'
        },
        {
          q: 'Wie viele Behandlungen brauche ich?',
          a: 'Je nach Ziel empfehlen wir in der Regel 3-6 Sitzungen im Abstand von 2-4 Wochen. Bei der Kopfhautbehandlung ist eine Kur über mehrere Monate sinnvoll.'
        },
        {
          q: 'Wie lange dauert die Erholungsphase?',
          a: 'Die Haut ist 1-3 Tage gerötet (wie leichter Sonnenbrand). Nach 5-7 Tagen hat sich die Haut in der Regel wieder vollständig beruhigt. Make-up ist nach 24h möglich.'
        },
        {
          q: 'Wann sehe ich Ergebnisse?',
          a: 'Erste sichtbare Veränderungen zeigen sich häufig nach 1-2 Wochen, das volle Ergebnis meist nach 4-6 Wochen. Ergebnisse sind individuell verschieden.'
        },
        {
          q: 'Was sind Exosome und warum werden sie verwendet?',
          a: 'Exosome sind winzige Botenstoff-Bläschen, die in der Kosmetik als Pflegewirkstoff eingesetzt werden. Sie pflegen die Haut und ergänzen die Microneedling-Behandlung.'
        }
      ] : language === 'ru' ? [
        {
          q: 'Болезненен ли микронидлинг?',
          a: 'С анестезирующим кремом процедура хорошо переносится. Вы ощущаете лёгкое покалывание. Чувствительность варьируется в зависимости от обрабатываемой зоны.'
        },
        {
          q: 'Сколько процедур мне нужно?',
          a: 'В зависимости от цели обычно рекомендуем 3-6 сеансов с интервалом 2-4 недели. Для процедур на коже головы целесообразен курс в течение нескольких месяцев.'
        },
        {
          q: 'Как долго длится восстановление?',
          a: 'Кожа покрасневшая 1-3 дня (как лёгкий загар). Через 5-7 дней кожа, как правило, полностью успокаивается. Макияж возможен через 24 часа.'
        },
        {
          q: 'Когда я увижу результаты?',
          a: 'Первые заметные изменения часто видны через 1-2 недели, полный результат — обычно через 4-6 недель. Результаты индивидуальны.'
        },
        {
          q: 'Что такое экзосомы и зачем они используются?',
          a: 'Экзосомы — крошечные везикулы-мессенджеры, которые используются в косметологии как ухаживающий компонент. Они ухаживают за кожей и дополняют процедуру микронидлинга.'
        }
      ] : [
        {
          q: 'Чи болісний мікронідлінг?',
          a: 'Зі знеболювальним кремом процедура добре переноситься. Ви відчуваєте легке поколювання. Чутливість варіюється залежно від оброблюваної зони.'
        },
        {
          q: 'Скільки процедур мені потрібно?',
          a: 'Залежно від мети зазвичай рекомендуємо 3-6 сеансів з інтервалом 2-4 тижні. Для процедур на шкірі голови доцільний курс протягом кількох місяців.'
        },
        {
          q: 'Як довго триває відновлення?',
          a: 'Шкіра почервоніла 1-3 дні (як легка засмага). Через 5-7 днів шкіра, як правило, повністю заспокоюється. Макіяж можливий через 24 години.'
        },
        {
          q: 'Коли я побачу результати?',
          a: 'Перші помітні зміни часто видно через 1-2 тижні, повний результат — зазвичай через 4-6 тижнів. Результати індивідуальні.'
        },
        {
          q: 'Що таке екзосоми і навіщо вони використовуються?',
          a: 'Екзосоми — крихітні везикули-месенджери, які використовуються в косметології як доглядовий компонент. Вони доглядають за шкірою та доповнюють процедуру мікронідлінгу.'
        }
      ]}
      ctaTitle={language === 'de' ? "Bereit für ein strahlendes, frisches Hautbild?" : language === 'ru' ? "Готовы к сияющей, свежей коже?" : "Готові до сяючої, свіжої шкіри?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre Microneedling-Behandlung oder vereinbaren Sie eine kostenlose Beratung."
        : language === 'ru' ? "Запишитесь на процедуру микронидлинг или договоритесь о бесплатной консультации."
        : "Запишіться на процедуру мікронідлінг або домовтеся про безкоштовну консультацію."}
    />
  );
};

export default Microneedling;
