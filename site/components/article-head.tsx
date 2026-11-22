import { PageTools } from './page-tools';

/** The heading of a page of the docs, with the way to its Markdown beside it. */
export function ArticleHead({ title, path }: { title: string; path: string }) {
  return (
    <header className="article-head">
      <h1>{title}</h1>
      <PageTools path={path} />
    </header>
  );
}
