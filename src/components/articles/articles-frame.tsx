import { getArticles } from '@/lib/utils';
import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import type { Frontmatter } from '@/lib/utils';

export async function ArticlesFrame() {
  const articles = await getArticles();

  if (!articles) notFound();

  return (
    <main className="mx-4 min-h-full max-w-7xl px-4 lg:mx-auto lg:px-0">
      <ul className="relative z-0 grid h-full grid-cols-1 gap-6 lg:grid-cols-2">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleBlock article={article} />
          </li>
        ))}
      </ul>
    </main>
  );
}

type ArticleProps = {
  slug: string;
  frontmatter: Frontmatter;
};

async function ArticleBlock({ article }: { article: ArticleProps }) {
  const { slug, frontmatter } = article;
  const { default: image } = await import(`@/markdown/articles/${slug}/${frontmatter.hero}`);

  return (
    <Link href={`/articles/${slug}`} className="group">
      <div className="flex h-full w-full flex-col gap-y-4 rounded-md border border-zinc-200 p-4 shadow-lg transition-all duration-1000 ease-out group-hover:scale-95 group-hover:rotate-2 group-hover:shadow-md dark:border-zinc-800 dark:shadow-lg/30 dark:group-hover:shadow-md/30">
        <div className="relative h-40 w-full overflow-hidden md:h-80">
          <Suspense
            fallback={
              <div className="-z-10 block h-40 w-full bg-zinc-200 object-cover object-center md:h-80 dark:bg-zinc-800" />
            }
          >
            <Image
              src={image}
              alt={frontmatter.alt}
              width={594}
              height={320}
              className="-z-10 block h-40 w-full object-cover object-center md:h-80"
            />
          </Suspense>
        </div>
        <h2 className="mt-2 font-serif text-xl font-black text-pretty">{frontmatter.title}</h2>
        <aside className="font-mono text-sm font-medium tracking-[-0.7] text-zinc-600 dark:text-zinc-400">
          {`>> ${format(frontmatter.date, 'do MMMM yyyy')}`}
        </aside>
        <p className="line-clamp-3 text-sm text-pretty">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
