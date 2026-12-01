import { getPostSlugs } from 'lib/utils';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function ArticleFrame({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { default: Post, frontmatter } = await import(`@/markdown/articles/${slug}/index.mdx`);

  const { default: image } = await import(`@/markdown/articles/${slug}/${frontmatter.hero}`);

  const slugs = getPostSlugs();

  if (!slugs.includes(slug)) {
    notFound();
  }
  return (
    <main className="mx-4 min-h-full max-w-7xl lg:mx-6 xl:mx-auto">
      <div className="mt-4 space-y-6 lg:mt-8 lg:space-y-8">
        <h1 className="font-serif text-5xl font-black text-pretty">{frontmatter.title}</h1>
        <Image src={image} alt={frontmatter.alt} />
        <Post />
      </div>
    </main>
  );
}
