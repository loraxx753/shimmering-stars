import { Button } from '@/components/ThirdParty/ShadCn/Button';
import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import { getHoroscopeMonth } from '@/lib/horoscopes';
import { PageComponentType } from '@/lib/types';
import { ArrowLeft, Sparkle } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ArchiveNav } from '../ArchiveNav';
import { editionArchiveLinks } from '../archiveLinks';

const HoroscopeMonthPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.cosmic);
  const { year, month } = useParams<{ year: string; month: string }>();
  const archive = getHoroscopeMonth(year, month);

  if (!archive) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="moon-panel w-full p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Missing archive
          </p>
          <h1 className="moon-heading mt-2 text-4xl">No editions for that month</h1>
          <p className="mt-4 text-gray-600">
            We could not find horoscopes for{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
              {year ?? '????'}-{month ?? '??'}
            </code>
            .
          </p>
          <Button variant="moon" size="lg" asChild className="mt-6">
            <a href={year ? `/horoscopes/${year}` : '/horoscopes'}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              {year ? `${year} archive` : 'Latest horoscope'}
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <section
        aria-labelledby="horoscope-month-title"
        className="relative mx-auto max-w-5xl px-4 pb-10 pt-14 text-center sm:pt-20"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          <Sparkle aria-hidden="true" className="h-3.5 w-3.5 text-moon-gold" />
          Horoscope archive
        </p>
        <h1
          id="horoscope-month-title"
          className="moon-shimmer-text moon-shimmer-text--light mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl"
        >
          {archive.label}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          Daily editions from {archive.label}.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            asChild
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <a href={`/horoscopes/${archive.year}`}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              {archive.year}
            </a>
          </Button>
          <Button
            variant="outline"
            asChild
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <a href="/horoscopes">Latest horoscope</a>
          </Button>
        </div>
      </section>

      <ArchiveNav
        title="Editions"
        titleId="horoscope-month-editions-title"
        emptyMessage="No editions published for this month."
        links={editionArchiveLinks(archive.editions)}
      />
    </div>
  );
};

HoroscopeMonthPage.path = '/horoscopes/:year/:month';

export default HoroscopeMonthPage;
