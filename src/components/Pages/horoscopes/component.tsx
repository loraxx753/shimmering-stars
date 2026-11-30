import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import { listHoroscopeEditions } from '@/lib/horoscopes';
import { PageComponentType } from '@/lib/types';
import { ArrowRight, Sparkle } from 'lucide-react';

const HoroscopesPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.cosmic);
  const editions = listHoroscopeEditions();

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
          Daily transit readings, published about once a week. Open a date for
          the full sky notes.
        </p>
      </section>

      <section
        aria-labelledby="horoscope-editions-title"
        className="mx-auto max-w-4xl px-4"
      >
        <h2 id="horoscope-editions-title" className="sr-only">
          Horoscope editions
        </h2>
        {editions.length === 0 ? (
          <div className="moon-panel p-6 sm:p-8">
            <p className="text-gray-600">No editions yet — check back soon.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {editions.map((edition) => (
              <li key={edition.date}>
                <a
                  href={edition.path}
                  className="moon-panel flex items-center justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5 sm:p-6"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                      {edition.date}
                    </p>
                    <p className="moon-heading mt-1 text-2xl sm:text-3xl">
                      {edition.label}
                    </p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

HoroscopesPage.path = '/horoscopes';

export default HoroscopesPage;
