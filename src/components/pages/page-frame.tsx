import { getPage } from '@/lib/utils';
import { notFound } from 'next/navigation';

export async function PageFrame({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();

  const { Content, frontmatter } = page;

  return (
    <main className="mx-4 min-h-full max-w-7xl lg:mx-6 xl:mx-auto">
      <div className="mt-4 space-y-6 lg:mt-8 lg:space-y-8">
        <h1 className="font-serif text-5xl font-black text-pretty">{frontmatter.title}</h1>
        <Content />
      </div>
    </main>
  );
}
