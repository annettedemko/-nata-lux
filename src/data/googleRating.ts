// Google Maps rating of the studio. Update rating, count and date together
// whenever the numbers change (shown on the home and contact pages).
export const GOOGLE_RATING = {
  rating: '4,9',
  count: 59,
  asOf: { de: 'Oktober 2026', ru: 'октябрь 2026 г.', ua: 'жовтень 2026 р.' },
} as const

export const googleRatingLabel = (lang: 'de' | 'ru' | 'ua') =>
  lang === 'de'
    ? `${GOOGLE_RATING.count} Google-Bewertungen`
    : lang === 'ru'
    ? `${GOOGLE_RATING.count} отзывов в Google`
    : `${GOOGLE_RATING.count} відгуків у Google`

export const googleRatingAsOf = (lang: 'de' | 'ru' | 'ua') =>
  lang === 'de' ? `Stand: ${GOOGLE_RATING.asOf.de}` : lang === 'ru' ? `на ${GOOGLE_RATING.asOf.ru}` : `станом на ${GOOGLE_RATING.asOf.ua}`
