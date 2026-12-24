import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ThirdParty/ShadCn/Button';
import { usePageBackground, pageBackgrounds } from '@/lib/hooks/usePageBackground';
import { getLearnArticle } from '@/lib/learnContent';
import { markdownToHtml } from '@/lib/markdown';
import { PageComponentType } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';

const LearnTopicPage: PageComponentType = () => {
  usePageBackground(pageBackgrounds.zodiac);
  const { slug } = useParams<{ slug: string }>();
  const article = getLearnArticle(slug);
  const html = article ? markdownToHtml(article.markdown) : '';

  if (!article || article.slug === 'index') {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="moon-panel w-full p-8">
          <h1 className="moon-heading text-4xl">No note for that topic</h1>
          <p className="mt-4 text-gray-600">That learn page is not in the static library.</p>
          <Button variant="moon" size="lg" asChild className="mt-6">
            <Link to="/learn">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All learn notes
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-14 sm:pt-20">
        <Button variant="outline" asChild>
          <Link to="/learn">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All learn notes
          </Link>
        </Button>
      </section>
      <section className="mx-auto max-w-3xl px-4">
        <article className="moon-panel p-6 sm:p-10">
          <div className="horoscope-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </section>
    </div>
  );
};

LearnTopicPage.path = '/learn/:slug';

export default LearnTopicPage;
