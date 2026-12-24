export type LearnArticle = {
  slug: string;
  title: string;
  markdown: string;
  group: string;
};

const articleFiles = import.meta.glob('../content/learn/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const SLUG_IN_PATH = /\/([^/]+)\.mdx$/;

const SIGN_ORDER = [
  'aries',
  'taurus',
  'gemini',
  'cancer',
  'leo',
  'virgo',
  'libra',
  'scorpio',
  'sagittarius',
  'capricorn',
  'aquarius',
  'pisces',
] as const;

const FOUNDATION_ORDER = [
  'elements',
  'modalities',
  'polarity',
  'angularity',
  'quadrants',
  'hemispheres',
  'dwads',
] as const;

const CHART_FACTOR_ORDER = ['bodies', 'aspects'] as const;

const groupFor = (slug: string): string => {
  if (slug.startsWith('sign-')) return 'Signs';
  if (slug.startsWith('decan-')) return 'Decans';
  if (slug.startsWith('house-')) return 'Houses';
  if (slug === 'index') return 'Index';
  if ((FOUNDATION_ORDER as readonly string[]).includes(slug)) {
    return 'Foundations';
  }
  return 'Chart factors';
};

const orderIndex = (items: readonly string[], value: string): number => {
  const index = items.indexOf(value);
  return index === -1 ? items.length : index;
};

const articleOrder = (slug: string): [number, number, number] => {
  if (slug === 'index') return [0, 0, 0];
  if ((FOUNDATION_ORDER as readonly string[]).includes(slug)) {
    return [1, orderIndex(FOUNDATION_ORDER, slug), 0];
  }
  if (slug.startsWith('sign-')) {
    return [2, orderIndex(SIGN_ORDER, slug.slice('sign-'.length)), 0];
  }
  if (slug.startsWith('house-')) {
    return [3, Number(slug.slice('house-'.length)) || 99, 0];
  }
  const decan = slug.match(/^decan-([a-z]+)-(\d)$/);
  if (decan) {
    return [4, orderIndex(SIGN_ORDER, decan[1]), Number(decan[2])];
  }
  return [5, orderIndex(CHART_FACTOR_ORDER, slug), 0];
};

const titleFromMarkdown = (markdown: string, slug: string): string => {
  const heading = markdown.match(/^#\s+(.+)$/m);
  return heading?.[1]?.trim() || slug;
};

export const learnArticles: LearnArticle[] = Object.entries(articleFiles)
  .map(([filePath, markdown]) => {
    const slug = filePath.match(SLUG_IN_PATH)?.[1];
    if (!slug) return null;
    return {
      slug,
      title: titleFromMarkdown(markdown, slug),
      markdown,
      group: groupFor(slug),
    };
  })
  .filter((article): article is LearnArticle => article !== null)
  .sort((a, b) => {
    const left = articleOrder(a.slug);
    const right = articleOrder(b.slug);
    return left[0] - right[0] || left[1] - right[1] || left[2] - right[2] || a.slug.localeCompare(b.slug);
  });

export const getLearnArticle = (slug: string | undefined): LearnArticle | undefined =>
  learnArticles.find((article) => article.slug === slug);

export const learnGroups = ['Foundations', 'Signs', 'Houses', 'Decans', 'Chart factors'] as const;
