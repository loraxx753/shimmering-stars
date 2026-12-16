import { Button } from '@/components/ThirdParty/ShadCn/Button';
import { getHoroscopeYear } from '@/lib/horoscopes';
import { ArrowLeft, Sparkle } from 'lucide-react';
import { ArchiveNav } from '../ArchiveNav';
import { monthArchiveLinks } from '../archiveLinks';

type HoroscopeYearViewProps = {
  year: string;
};

export const HoroscopeYearView = ({ year }: HoroscopeYearViewProps) => {
  const archive = getHoroscopeYear(year);

  if (!archive) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="moon-panel w-full p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Missing archive
          </p>
          <h1 className="moon-heading mt-2 text-4xl">No editions for that year</h1>
          <p className="mt-4 text-gray-600">
            We could not find horoscopes for{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{year}</code>.
          </p>
          <Button variant="moon" size="lg" asChild className="mt-6">
            <a href="/horoscopes">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Latest horoscope
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <section
        aria-labelledby="horoscope-year-title"
        className="relative mx-auto max-w-5xl px-4 pb-10 pt-14 text-center sm:pt-20"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          <Sparkle aria-hidden="true" className="h-3.5 w-3.5 text-moon-gold" />
          Horoscope archive
        </p>
        <h1
          id="horoscope-year-title"
          className="moon-shimmer-text moon-shimmer-text--light mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl"
        >
          {archive.year}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          Browse by month for daily transit readings from {archive.year}.
        </p>
        <div className="mt-6">
          <Button
            variant="outline"
            asChild
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <a href="/horoscopes">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Latest horoscope
            </a>
          </Button>
        </div>
      </section>

      <ArchiveNav
        title="Months"
        titleId="horoscope-year-months-title"
        emptyMessage="No months published for this year."
        links={monthArchiveLinks(archive.months)}
      />
    </div>
  );
};

export default HoroscopeYearView;
