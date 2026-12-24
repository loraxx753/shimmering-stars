import { Link } from 'react-router-dom';
import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import { learnArticles, learnGroups } from '@/lib/learnContent';
import { markdownToHtml } from '@/lib/markdown';
import { PageComponentType } from '@/lib/types';

const indexProse = (markdown: string): string =>
  markdown.replace(/^#\s+.+\n+/, '');

const LearnPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.zodiac);
  const index = learnArticles.find((article) => article.slug === 'index');
  const html = index ? markdownToHtml(indexProse(index.markdown)) : '';

  return (
    <div className="pb-12">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">Static library</p>
        <h1 className="moon-heading mt-2 text-5xl">Learn the chart</h1>
        <p className="mt-4 text-lg text-gray-700">
          Sign, decan, house, and quadrant notes are bundled with the app. A birth chart is still calculated from date, time, and place.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4">
        {learnGroups.map((group) => {
          const articles = learnArticles.filter((article) => article.group === group);
          if (articles.length === 0) return null;
          return (
            <div key={group} className="moon-panel p-6">
              <h2 className="text-2xl font-bold text-gray-800">{group}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link className="font-semibold text-primary hover:underline" to={`/learn/${article.slug}`}>
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        {html && (
          <article className="moon-panel p-6 sm:p-10">
            <div className="horoscope-prose" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
        )}
      </section>
    </div>
  );
};

export default LearnPage;

LearnPage.path = '/learn';
