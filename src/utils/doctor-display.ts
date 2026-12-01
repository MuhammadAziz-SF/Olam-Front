type Locale = 'ru' | 'uz';
const days = [
  ['monday', 'mon', 'понедельник', 'пн', 'dushanba', 'du'],
  ['tuesday', 'tue', 'вторник', 'вт', 'seshanba', 'se'],
  ['wednesday', 'wed', 'среда', 'ср', 'chorshanba', 'ch'],
  ['thursday', 'thu', 'четверг', 'чт', 'payshanba', 'pa'],
  ['friday', 'fri', 'пятница', 'пт', 'juma', 'ju'],
  ['saturday', 'sat', 'суббота', 'сб', 'shanba', 'sh'],
  ['sunday', 'sun', 'воскресенье', 'вс', 'yakshanba', 'ya'],
];
const dayLabels = {
  ru: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
  uz: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'],
};
export function formatWorkDays(value: string | string[] | null | undefined, locale: Locale): string {
  const tokens = Array.isArray(value) ? value : (value || '').split(/[,;\n]+/);
  const labels = tokens.map((token) => {
    const clean = token.trim();
    const index = days.findIndex((aliases) => aliases.includes(clean.toLowerCase()));
    return index < 0 ? clean : dayLabels[locale][index];
  }).filter(Boolean);
  return [...new Set(labels)].join(', ') || '—';
}
const spokenLanguages = [
  { aliases: ['ru', 'russian', 'русский', 'rus', 'rus tili'], ru: 'Русский', uz: 'Rus tili' },
  { aliases: ['uz', 'uzbek', 'узбекский', 'o‘zbek', 'o‘zbek tili'], ru: 'Узбекский', uz: 'O‘zbek tili' },
  { aliases: ['en', 'english', 'английский', 'ingliz', 'ingliz tili'], ru: 'Английский', uz: 'Ingliz tili' },
  { aliases: ['tr', 'turkish', 'турецкий', 'turk', 'turk tili'], ru: 'Турецкий', uz: 'Turk tili' },
];
export function formatDoctorLanguage(value: string, locale: Locale): string {
  const normalized = value.trim().toLowerCase().replace(/['’`ʻ]/g, '‘');
  return spokenLanguages.find((item) => item.aliases.includes(normalized))?.[locale] || value;
}
