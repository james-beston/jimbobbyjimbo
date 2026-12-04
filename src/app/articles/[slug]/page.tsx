import { ArticleFrame } from '@/components/articles/article-frame';
import { getArticleSlugs } from '@/lib/utils';
import { Suspense } from 'react';

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ArticleFrame params={params} />
    </Suspense>
  );
}
