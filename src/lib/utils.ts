import fs from 'fs';
import type { MDXContent } from 'mdx/types';
import path from 'path';

export type Frontmatter = {
  title: string;
  summary: string;
  date: string;
  category: string;
  tags: string[];
  hero: string;
  alt: string;
  credit?: {
    name: string;
    url: string;
    licence?: string;
  };
};

type ArticleModule = { default: MDXContent; frontmatter: Frontmatter };

const ARTICLES_DIR = path.join(process.cwd(), 'src', 'markdown', 'articles');

export function getArticleSlugs(): string[] {
  return fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((slug) => fs.existsSync(path.join(ARTICLES_DIR, slug, 'index.mdx')));
}

async function loadArticle(slug: string): Promise<ArticleModule> {
  return import(`@/markdown/articles/${slug}/index.mdx`);
}

export async function getArticle(slug: string) {
  if (!getArticleSlugs().includes(slug)) return null;
  const { default: Content, frontmatter } = await loadArticle(slug);
  return { slug, frontmatter, Content };
}

export async function getArticles() {
  const articles = await Promise.all(
    getArticleSlugs().map(async (slug) => ({
      slug,
      frontmatter: (await loadArticle(slug)).frontmatter,
    })),
  );
  return articles.sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1));
}
