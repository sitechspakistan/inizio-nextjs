// New Year look (snow, fireworks, gold accents). It switches itself off after the end date.
// To use it again, change these two lines. To remove it early, set END to a past date.
export const NEW_YEAR = 2027;
const END = new Date("2027-01-16T00:00:00-05:00"); // last day is 15 January, US Eastern time

export const isNewYear = () => Date.now() < END.getTime();
