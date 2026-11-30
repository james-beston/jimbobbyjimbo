import { getPostSlugs } from 'lib/utils';
import { notFound } from 'next/navigation';

export async function ArticleFrame({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { default: Post } = await import(`@/markdown/articles/${slug}.mdx`);

  const slugs = getPostSlugs();

  if (!slugs.includes(slug)) {
    notFound();
  }
  return (
    <main className="mx-4 min-h-full max-w-7xl md:mx-auto">
      <div className="prose prose-zinc md:prose-lg lg:prose-xl dark:prose-invert prose-headings:font-sans prose-headings:font-semibold prose-p:font-serif">
        <Post />
      </div>
    </main>
  );
}
