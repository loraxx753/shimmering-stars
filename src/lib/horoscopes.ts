export type HoroscopeEdition = {
  date: string;
  path: string;
  markdown: string;
  label: string;
  year: string;
  month: string;
};

export type HoroscopeMonthArchive = {
  year: string;
  month: string;
  path: string;
  label: string;
  editions: HoroscopeEdition[];
};

export type HoroscopeYearArchive = {
  year: string;
  path: string;
  months: HoroscopeMonthArchive[];
};

const editionFiles = import.meta.glob('../content/horoscopes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const DATE_IN_PATH = /(\d{4}-\d{2}-\d{2})\.md$/;

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Format without Date math so dry-run dates like 2026-12-33 stay readable. */
const formatLabel = (date: string): string => {
  const [year, month, day] = date.split('-').map(Number);
  const monthName = MONTH_NAMES[month - 1] ?? `Month ${month}`;
  return `${monthName} ${day}, ${year}`;
};

const formatMonthLabel = (year: string, month: string): string => {
  const monthIndex = Number(month) - 1;
  const monthName = MONTH_NAMES[monthIndex] ?? `Month ${month}`;
  return `${monthName} ${year}`;
};

const editions: HoroscopeEdition[] = Object.entries(editionFiles)
  .map(([filePath, markdown]) => {
    const match = filePath.match(DATE_IN_PATH);
    if (!match) return null;
    const date = match[1];
    const [year, month] = date.split('-');
    return {
      date,
      path: `/horoscopes/${date}`,
      markdown,
      label: formatLabel(date),
      year,
      month,
    };
  })
  .filter((edition): edition is HoroscopeEdition => edition !== null)
  .sort((a, b) => b.date.localeCompare(a.date));

const yearArchives: HoroscopeYearArchive[] = (() => {
  const byYear = new Map<string, Map<string, HoroscopeEdition[]>>();

  for (const edition of editions) {
    let byMonth = byYear.get(edition.year);
    if (!byMonth) {
      byMonth = new Map();
      byYear.set(edition.year, byMonth);
    }
    const monthEditions = byMonth.get(edition.month) ?? [];
    monthEditions.push(edition);
    byMonth.set(edition.month, monthEditions);
  }

  return Array.from(byYear.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, byMonth]) => ({
      year,
      path: `/horoscopes/${year}`,
      months: Array.from(byMonth.entries())
        .sort(([a], [b]) => b.localeCompare(a))
        .map(([month, monthEditions]) => ({
          year,
          month,
          path: `/horoscopes/${year}/${month}`,
          label: formatMonthLabel(year, month),
          editions: monthEditions,
        })),
    }));
})();

export const listHoroscopeEditions = (): HoroscopeEdition[] => editions;

export const getLatestHoroscopeEdition = (): HoroscopeEdition | undefined =>
  editions[0];

export const getHoroscopeEdition = (
  date: string | undefined
): HoroscopeEdition | undefined =>
  date ? editions.find((edition) => edition.date === date) : undefined;

export const listHoroscopeYears = (): HoroscopeYearArchive[] => yearArchives;

export const getHoroscopeYear = (
  year: string | undefined
): HoroscopeYearArchive | undefined =>
  year ? yearArchives.find((archive) => archive.year === year) : undefined;

export const getHoroscopeMonth = (
  year: string | undefined,
  month: string | undefined
): HoroscopeMonthArchive | undefined => {
  if (!year || !month) return undefined;
  const paddedMonth = month.padStart(2, '0');
  return getHoroscopeYear(year)?.months.find(
    (archive) => archive.month === paddedMonth
  );
};

export const formatHoroscopeMonthLabel = formatMonthLabel;
