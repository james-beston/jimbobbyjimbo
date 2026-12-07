import { PageFrame } from '@/components/pages/page-frame';
import { getPageSlugs } from '@/lib/utils';
import { Suspense } from 'react';

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PageFrame params={params} />
    </Suspense>
  );
}
