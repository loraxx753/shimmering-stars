import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import {
  getLatestHoroscopeEdition,
  listHoroscopeEditions,
  listHoroscopeYears,
} from '@/lib/horoscopes';
import { PageComponentType } from '@/lib/types';
import { ArrowRight, Sparkle } from 'lucide-react';
import { ArchiveNav } from './ArchiveNav';
import { yearArchiveLinks } from './archiveLinks';

const HoroscopesPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.cosmic);
  const latest = getLatestHoroscopeEdition();
  const hasArchive = listHoroscopeEditions().length > 1;
  const years = listHoroscopeYears();

  return (
    <div className="pb-12">
      <section
        aria-labelledby="horoscopes-title"
        className="relative mx-auto max-w-5xl px-4 pb-10 pt-14 text-center sm:pt-20"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          <Sparkle aria-hidden="true" className="h-3.5 w-3.5 text-moon-gold" />
          Weekly sky notes
        </p>
        <h1
          id="horoscopes-title"
          className="moon-shimmer-text moon-shimmer-text--light mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl"
        >
          Horoscopes
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          Daily transit readings, published about once a week. Open the latest
          edition, or browse earlier days by year and month.
        </p>
      </section>

      <section
        aria-labelledby="horoscope-latest-title"
        className="mx-auto max-w-4xl px-4"
      >
        <h2 id="horoscope-latest-title" className="sr-only">
          Latest edition
        </h2>
        {latest ? (
          <a
            href={latest.path}
            className="moon-panel flex items-center justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5 sm:p-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Latest · {latest.date}
              </p>
              <p className="moon-heading mt-1 text-2xl sm:text-3xl">
                {latest.label}
              </p>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary"
            />
          </a>
        ) : (
          <div className="moon-panel p-6 sm:p-8">
            <p className="text-gray-600">No editions yet — check back soon.</p>
          </div>
        )}
      </section>

      {hasArchive ? (
        <div id="horoscope-archive" className="mt-10">
          <ArchiveNav
            title="Archive"
            titleId="horoscope-archive-title"
            emptyMessage="No earlier editions yet."
            links={yearArchiveLinks(years)}
          />
        </div>
      ) : null}
    </div>
  );
};

HoroscopesPage.path = '/horoscopes';

export default HoroscopesPage;
