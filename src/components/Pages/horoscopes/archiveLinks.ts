import type { HoroscopeMonthArchive, HoroscopeYearArchive } from '@/lib/horoscopes';

export type ArchiveLink = {
  key: string;
  href: string;
  eyebrow: string;
  title: string;
};

export const yearArchiveLinks = (
  years: HoroscopeYearArchive[]
): ArchiveLink[] =>
  years.map((year) => ({
    key: year.year,
    href: year.path,
    eyebrow: `${year.months.length} month${year.months.length === 1 ? '' : 's'}`,
    title: year.year,
  }));

export const monthArchiveLinks = (
  months: HoroscopeMonthArchive[]
): ArchiveLink[] =>
  months.map((month) => ({
    key: `${month.year}-${month.month}`,
    href: month.path,
    eyebrow: `${month.editions.length} edition${month.editions.length === 1 ? '' : 's'}`,
    title: month.label,
  }));

export const editionArchiveLinks = (
  editions: { date: string; path: string; label: string }[]
): ArchiveLink[] =>
  editions.map((edition) => ({
    key: edition.date,
    href: edition.path,
    eyebrow: edition.date,
    title: edition.label,
  }));
