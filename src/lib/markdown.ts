import { remark } from 'remark';
import remarkHtml from 'remark-html';

export const markdownToHtml = (markdown: string): string =>
  String(remark().use(remarkHtml).processSync(markdown));
