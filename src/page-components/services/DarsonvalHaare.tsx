'use client'

import { ServicePageLayout } from '@/components/ServicePageLayout';
import { Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ProcedureSchema } from '@/components/ProcedureSchema';

const DarsonvalHaare = () => {
  const { language } = useLanguage();

  // Schema section
  const SchemaSection = () => (
    <ProcedureSchema
      germanImages={['/darsonval-haarbehandlung.webp']}
      russianImages={['/190 1.jpg']}
      ukrainianImages={['/darsonval-haarbehandlung-ua.webp']}
      altTextGerman="Darsonval Schema"
      altTextRussian="Схема дарсонваль"
      altTextUkrainian="Схема дарсонвалю"
      scale={0.5}
    />
  );

  return (
    <ServicePageLayout
      icon={Zap}
      title={language === 'de' ? "Darsonval für Haare" : language === 'ru' ? "Дарсонваль для волос" : "Дарсонваль для волосся"}
      subtitle={language === 'de'
        ? "Kosmetische Pflege der Kopfhaut mit Hochfrequenzstrom"
        : language === 'ru'
          ? "Косметический уход за кожей головы с помощью высокочастотного тока"
          : "Косметичний догляд за шкірою голови за допомогою високочастотного струму"}
      aboutTitle={language === 'de' ? "Was ist Darsonval für Haare?" : language === 'ru' ? "Что такое дарсонваль для волос?" : "Що таке дарсонваль для волосся?"}
      aboutDescription={language === 'de' ? [
        'Darsonval ist eine bewährte kosmetische Anwendung mit Hochfrequenzstrom zur Pflege der Kopfhaut. Die Behandlung wird als belebend und erfrischend empfunden.',
        'Die sanften Impulse werden mit einer Kammelektrode über die Kopfhaut geführt und als leichtes Kribbeln wahrgenommen. Die Kopfhaut fühlt sich danach gepflegt und frisch an, das Haar kann kräftiger und vitaler wirken.',
        'Die Behandlung ist angenehm, gut verträglich und besonders empfehlenswert in Kombination mit pflegenden Seren oder als Kur über mehrere Wochen.'
      ] : language === 'ru' ? [
        'Дарсонваль — это проверенная косметическая процедура с высокочастотным током для ухода за кожей головы. Процедура ощущается как освежающая и тонизирующая.',
        'Мягкие импульсы подаются с помощью электрода-гребешка, который проводят по коже головы, — ощущается лёгкое покалывание. После процедуры кожа головы ощущается ухоженной и свежей, а волосы могут выглядеть более крепкими и живыми.',
        'Процедура комфортна, хорошо переносится и особенно рекомендуется в сочетании с питательными сыворотками или курсом в течение нескольких недель.'
      ] : [
        'Дарсонваль — це перевірена косметична процедура з високочастотним струмом для догляду за шкірою голови. Процедура відчувається як освіжаюча та тонізуюча.',
        'М’які імпульси подаються за допомогою електрода-гребінця, який проводять по шкірі голови, — відчувається легке поколювання. Після процедури шкіра голови відчувається доглянутою та свіжою, а волосся може виглядати міцнішим та живішим.',
        'Процедура комфортна, добре переноситься та особливо рекомендується у поєднанні з живильними сироватками або курсом протягом кількох тижнів.'
      ]}
      benefits={language === 'de' ? [
        'Belebende Pflege für die Kopfhaut',
        'Angenehm erfrischendes Kopfhautgefühl',
        'Ideal in Kombination mit pflegenden Kopfhautseren',
        'Für eine gepflegte, vital wirkende Kopfhaut',
        'Kräftiger und gepflegter wirkendes Haar',
        'Für ein gepflegtes Kopfhautgefühl bei trockener Kopfhaut',
        'Pflege bei schnell fettendem Ansatz',
        'Klärende Pflege für die Kopfhaut',
        'Angenehm und entspannend'
      ] : language === 'ru' ? [
        'Тонизирующий уход за кожей головы',
        'Приятное ощущение свежести кожи головы',
        'Идеально в сочетании с ухаживающими сыворотками для кожи головы',
        'Для ухоженной, здоровой на вид кожи головы',
        'Волосы выглядят более крепкими и ухоженными',
        'Для ощущения ухоженности при сухой коже головы',
        'Уход при быстро жирнеющих корнях',
        'Очищающий уход за кожей головы',
        'Комфортно и расслабляюще'
      ] : [
        'Тонізуючий догляд за шкірою голови',
        'Приємне відчуття свіжості шкіри голови',
        'Ідеально у поєднанні з доглядовими сироватками для шкіри голови',
        'Для доглянутої, здорової на вигляд шкіри голови',
        'Волосся виглядає міцнішим та доглянутішим',
        'Для відчуття доглянутості при сухій шкірі голови',
        'Догляд при коренях, що швидко жирніють',
        'Очищувальний догляд за шкірою голови',
        'Комфортно та розслаблююче'
      ]}
      steps={language === 'de' ? [
        {
          title: 'Analyse',
          description: 'Begutachtung der Kopfhaut und Besprechung Ihrer Wünsche zur Haar- und Kopfhautpflege.'
        },
        {
          title: 'Vorbereitung',
          description: 'Optional: Auftragen von pflegenden Seren für die Kopfhaut.'
        },
        {
          title: 'Darsonval-Behandlung',
          description: 'Sanfte Behandlung der Kopfhaut mit Hochfrequenzstrom für 15-20 Minuten.'
        },
        {
          title: 'Abschlusspflege',
          description: 'Leichte Massage und Pflegetipps für zu Hause.'
        }
      ] : language === 'ru' ? [
        {
          title: 'Анализ',
          description: 'Осмотр кожи головы и обсуждение ваших пожеланий по уходу за волосами и кожей головы.'
        },
        {
          title: 'Подготовка',
          description: 'По желанию: нанесение ухаживающих сывороток для кожи головы.'
        },
        {
          title: 'Процедура дарсонваль',
          description: 'Мягкая обработка кожи головы высокочастотным током 15-20 минут.'
        },
        {
          title: 'Завершающий уход',
          description: 'Лёгкий массаж и советы по уходу дома.'
        }
      ] : [
        {
          title: 'Аналіз',
          description: 'Огляд шкіри голови та обговорення ваших побажань щодо догляду за волоссям і шкірою голови.'
        },
        {
          title: 'Підготовка',
          description: 'За бажанням: нанесення доглядових сироваток для шкіри голови.'
        },
        {
          title: 'Процедура дарсонваль',
          description: 'М\'яка обробка шкіри голови високочастотним струмом 15-20 хвилин.'
        },
        {
          title: 'Завершальний догляд',
          description: 'Легкий масаж та поради щодо догляду вдома.'
        }
      ]}
      priceSection="darsonval"
      contraindications={language === 'de' ? [
        'Schwangerschaft',
        'Herzschrittmacher',
        'Epilepsie',
        'Thrombose',
        'Aktive Kopfhautinfektionen oder offene Wunden',
        'Metallimplantate im Kopfbereich',
        'Tumorerkrankungen'
      ] : language === 'ru' ? [
        'Беременность',
        'Кардиостимулятор',
        'Эпилепсия',
        'Тромбоз',
        'Активные инфекции кожи головы или открытые раны',
        'Металлические имплантаты в области головы',
        'Онкологические заболевания'
      ] : [
        'Вагітність',
        'Кардіостимулятор',
        'Епілепсія',
        'Тромбоз',
        'Активні інфекції шкіри голови або відкриті рани',
        'Металеві імплантати в ділянці голови',
        'Онкологічні захворювання'
      ]}
      faq={language === 'de' ? [
        {
          q: 'Wie oft sollte ich Darsonval machen?',
          a: 'Wir empfehlen in der Regel eine Kur von 10-15 Sitzungen, 2-3x pro Woche. Danach als Erhaltung 1-2x monatlich.'
        },
        {
          q: 'Wann sehe ich erste Ergebnisse?',
          a: 'Viele Kunden bemerken nach 4-6 Wochen regelmäßiger Anwendung, dass das Haar kräftiger und gepflegter wirkt. Ergebnisse sind individuell verschieden.'
        },
        {
          q: 'Spürt man etwas bei der Behandlung?',
          a: 'Sie spüren ein leichtes Kribbeln oder Prickeln, das meist als angenehm und entspannend empfunden wird. Die Behandlung ist in der Regel gut verträglich.'
        },
        {
          q: 'Ist Darsonval eine Behandlung bei Haarausfall?',
          a: 'Nein. Darsonval ist eine kosmetische Pflege der Kopfhaut und ersetzt keine ärztliche Behandlung. Bei Haarausfall bieten wir die Anwendung nur nach vorheriger Beratung an und empfehlen, die Ursache ärztlich (dermatologisch) abklären zu lassen.'
        }
      ] : language === 'ru' ? [
        {
          q: 'Как часто нужно делать дарсонваль?',
          a: 'Обычно рекомендуем курс из 10-15 сеансов, 2-3 раза в неделю. Затем для поддержания 1-2 раза в месяц.'
        },
        {
          q: 'Когда я увижу первые результаты?',
          a: 'Многие клиенты замечают через 4-6 недель регулярного применения, что волосы выглядят крепче и ухоженнее. Результаты индивидуальны.'
        },
        {
          q: 'Что ощущается во время процедуры?',
          a: 'Вы ощущаете лёгкое покалывание или пощипывание, которое обычно воспринимается как приятное и расслабляющее. Процедура, как правило, хорошо переносится.'
        },
        {
          q: 'Является ли дарсонваль процедурой при выпадении волос?',
          a: 'Нет. Дарсонваль — это косметический уход за кожей головы, который не заменяет лечение у врача. При выпадении волос мы проводим процедуру только после предварительной консультации и рекомендуем выяснить причину у врача-дерматолога.'
        }
      ] : [
        {
          q: 'Як часто потрібно робити дарсонваль?',
          a: 'Зазвичай рекомендуємо курс із 10-15 сеансів, 2-3 рази на тиждень. Потім для підтримки 1-2 рази на місяць.'
        },
        {
          q: 'Коли я побачу перші результати?',
          a: 'Багато клієнтів помічають через 4-6 тижнів регулярного застосування, що волосся виглядає міцнішим та доглянутішим. Результати індивідуальні.'
        },
        {
          q: 'Що відчувається під час процедури?',
          a: 'Ви відчуваєте легке поколювання або пощипування, яке зазвичай сприймається як приємне та розслаблююче. Процедура, як правило, добре переноситься.'
        },
        {
          q: 'Чи є дарсонваль процедурою при випаданні волосся?',
          a: 'Ні. Дарсонваль — це косметичний догляд за шкірою голови, який не замінює лікування в лікаря. При випаданні волосся ми проводимо процедуру лише після попередньої консультації та рекомендуємо з’ясувати причину в лікаря-дерматолога.'
        }
      ]}
      procedureSchema={<SchemaSection />}
      ctaTitle={language === 'de' ? "Bereit für kräftiger wirkendes, gepflegtes Haar?" : language === 'ru' ? "Готовы к более крепким на вид, ухоженным волосам?" : "Готові до міцнішого на вигляд, доглянутого волосся?"}
      ctaDescription={language === 'de'
        ? "Buchen Sie jetzt Ihre Darsonval-Behandlung und starten Sie Ihre Kopfhautpflege-Kur."
        : language === 'ru'
          ? "Запишитесь на процедуру дарсонваль и начните курс ухода за кожей головы."
          : "Запишіться на процедуру дарсонваль та розпочніть курс догляду за шкірою голови."}
    />
  );
};

export default DarsonvalHaare;
