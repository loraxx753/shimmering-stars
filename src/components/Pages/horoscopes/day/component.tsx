import { useParams } from 'react-router-dom';
import { Button } from '@/components/ThirdParty/ShadCn/Button';
import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import { getHoroscopeEdition } from '@/lib/horoscopes';
import { markdownToHtml } from '@/lib/markdown';
import { PageComponentType } from '@/lib/types';
import { ArrowLeft, Sparkle } from 'lucide-react';

const HoroscopeDayPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.cosmic);
  const { date } = useParams<{ date: string }>();
  const edition = getHoroscopeEdition(date);
  const html = edition ? markdownToHtml(edition.markdown) : '';


  if (!edition) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="moon-panel w-full p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Missing edition
          </p>
          <h1 className="moon-heading mt-2 text-4xl">No reading for that day</h1>
          <p className="mt-4 text-gray-600">
            We could not find a horoscope for{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
              {date ?? 'unknown'}
            </code>
            .
          </p>
          <Button variant="moon" size="lg" asChild className="mt-6">
            <a href="/horoscopes">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All horoscopes
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <section
        aria-labelledby="horoscope-day-title"
        className="relative mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          <Sparkle aria-hidden="true" className="h-3.5 w-3.5 text-moon-gold" />
          Daily horoscope
        </p>
        <h1
          id="horoscope-day-title"
          className="moon-shimmer-text moon-shimmer-text--light mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-6xl"
        >
          {edition.label}
        </h1>
        <div className="mt-6">
          <Button variant="outline" asChild className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white">
            <a href="/horoscopes">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All horoscopes
            </a>
          </Button>
        </div>
      </section>

      <section
        aria-label={`Horoscope for ${edition.label}`}
        className="mx-auto max-w-3xl px-4"
      >
        <article className="moon-panel p-6 sm:p-10">
          <div
            className="horoscope-prose"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </section>
    </div>
  );
};

HoroscopeDayPage.path = '/horoscopes/:date';

export default HoroscopeDayPage;
