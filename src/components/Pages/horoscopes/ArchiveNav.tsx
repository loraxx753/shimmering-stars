import { ArrowRight } from 'lucide-react';
import type { ArchiveLink } from './archiveLinks';

type ArchiveNavProps = {
  title: string;
  titleId: string;
  emptyMessage: string;
  links: ArchiveLink[];
};

export const ArchiveNav = ({
  title,
  titleId,
  emptyMessage,
  links,
}: ArchiveNavProps) => (
  <section aria-labelledby={titleId} className="mx-auto max-w-4xl px-4">
    <h2
      id={titleId}
      className="mb-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
    >
      {title}
    </h2>
    {links.length === 0 ? (
      <div className="moon-panel p-6 sm:p-8">
        <p className="text-gray-600">{emptyMessage}</p>
      </div>
    ) : (
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.key}>
            <a
              href={link.href}
              className="moon-panel flex items-center justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5 sm:p-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  {link.eyebrow}
                </p>
                <p className="moon-heading mt-1 text-2xl sm:text-3xl">
                  {link.title}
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
);
