import { Button } from '@/components/ThirdParty/ShadCn/Button';
import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import {
  getLatestHoroscopeEdition,
  listHoroscopeEditions,
  listHoroscopeYears,
} from '@/lib/horoscopes';
import { PageComponentType } from '@/lib/types';
import { ArrowRight, Sparkle } from 'lucide-react';
import { EditionArticle } from './EditionArticle';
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
        className="relative mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          <Sparkle aria-hidden="true" className="h-3.5 w-3.5 text-moon-gold" />
          {latest ? 'Latest daily horoscope' : 'Weekly sky notes'}
        </p>
        <h1
          id="horoscopes-title"
          className="moon-shimmer-text moon-shimmer-text--light mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl"
        >
          {latest ? latest.label : 'Horoscopes'}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          {latest
            ? 'Daily transit reading for the newest published edition. Earlier days live in the archive by year and month.'
            : 'Daily transit readings, published about once a week. Check back soon for the first edition.'}
        </p>
        {latest && hasArchive ? (
          <div className="mt-6">
            <Button
              variant="outline"
              asChild
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <a href="#horoscope-archive">
                Browse archive
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
          </div>
        ) : null}
      </section>

      {latest ? (
        <EditionArticle edition={latest} />
      ) : (
        <div className="mx-auto max-w-4xl px-4">
          <div className="moon-panel p-6 sm:p-8">
            <p className="text-gray-600">No editions yet — check back soon.</p>
          </div>
        </div>
      )}

      {hasArchive ? (
        <div id="horoscope-archive" className="mt-12 scroll-mt-24">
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
