import { ArticlesFrame } from '@/components/articles/articles-frame';
import { Suspense } from 'react';

export default async function ArticlesPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ArticlesFrame />
    </Suspense>
  );
}
