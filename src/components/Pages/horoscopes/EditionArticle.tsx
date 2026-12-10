import { markdownToHtml } from '@/lib/markdown';
import type { HoroscopeEdition } from '@/lib/horoscopes';

type EditionArticleProps = {
  edition: HoroscopeEdition;
};

export const EditionArticle = ({ edition }: EditionArticleProps) => {
  const html = markdownToHtml(edition.markdown);

  return (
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
  );
};
