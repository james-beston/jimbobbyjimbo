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
    artist: string;
    artistUrl?: string;
    title: string;
    titleUrl: string;
    licence?: string;
    licenceUrl?: string;
  };
};

type DocModule = { default: MDXContent; frontmatter: Frontmatter };

const ARTICLES_DIR = path.join(process.cwd(), 'src', 'markdown', 'articles');
const PAGES_DIR = path.join(process.cwd(), 'src', 'markdown', 'pages');

export function getArticleSlugs(): string[] {
  return fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((slug) => fs.existsSync(path.join(ARTICLES_DIR, slug, 'index.mdx')));
}

async function loadArticle(slug: string): Promise<DocModule> {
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

export function getPageSlugs(): string[] {
  return fs
    .readdirSync(PAGES_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((slug) => fs.existsSync(path.join(PAGES_DIR, slug, 'index.mdx')));
}

async function loadPage(slug: string): Promise<DocModule> {
  return import(`@/markdown/pages/${slug}/index.mdx`);
}

export async function getPage(slug: string) {
  if (!getPageSlugs().includes(slug)) return null;
  const { default: Content, frontmatter } = await loadPage(slug);
  return { slug, frontmatter, Content };
}

export async function getPages() {
  const pages = await Promise.all(
    getPageSlugs().map(async (slug) => ({
      slug,
      frontmatter: (await loadPage(slug)).frontmatter,
    })),
  );
  return pages;
}
