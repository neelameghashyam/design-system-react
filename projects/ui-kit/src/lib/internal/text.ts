/** Lower case without accents, so "Zurich" finds "Zürich". */
export const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
