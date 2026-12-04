import { TripleChevronsLeft } from '@/components/global/icons';
import { getArticle } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function ArticleFrame({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { Content, frontmatter } = article;
  const { default: image } = await import(`@/markdown/articles/${slug}/${frontmatter.hero}`);
  return (
    <main className="mx-4 min-h-full max-w-7xl lg:mx-6 xl:mx-auto">
      <div className="mt-4 space-y-6 lg:mt-8 lg:space-y-8">
        <h1 className="font-serif text-5xl font-black text-pretty">{frontmatter.title}</h1>
        <Link
          href="/articles"
          className="group block overflow-hidden text-zinc-600 transition-colors duration-300 ease-out hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <div className="flex h-5 items-center">
            <TripleChevronsLeft className="size-5" />
            <span className="ml-1 font-mono font-medium tracking-tighter">Back to articles</span>
          </div>
          <div className="w-41 -translate-x-41 border-b-2 border-zinc-600 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:border-zinc-800 dark:border-zinc-400 dark:group-hover:border-zinc-100" />
        </Link>
        <div className="relative -z-10">
          <Image src={image} alt={frontmatter.alt} width={1280} height={854} />
        </div>
        <Content />
      </div>
    </main>
  );
}
