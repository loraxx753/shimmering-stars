export type HoroscopeEdition = {
  date: string;
  path: string;
  markdown: string;
  label: string;
};

const editionFiles = import.meta.glob('../content/horoscopes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const DATE_IN_PATH = /(\d{4}-\d{2}-\d{2})\.md$/;

const formatLabel = (date: string): string => {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

const editions: HoroscopeEdition[] = Object.entries(editionFiles)
  .map(([filePath, markdown]) => {
    const match = filePath.match(DATE_IN_PATH);
    if (!match) return null;
    const date = match[1];
    return {
      date,
      path: `/horoscopes/${date}`,
      markdown,
      label: formatLabel(date),
    };
  })
  .filter((edition): edition is HoroscopeEdition => edition !== null)
  .sort((a, b) => b.date.localeCompare(a.date));

export const listHoroscopeEditions = (): HoroscopeEdition[] => editions;

export const getHoroscopeEdition = (
  date: string | undefined
): HoroscopeEdition | undefined =>
  date ? editions.find((edition) => edition.date === date) : undefined;
