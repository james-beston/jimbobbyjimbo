import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

/** @type {import('rehype-pretty-code').Options} */
const options = {
  theme: 'dracula',
};

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      'remark-parse',
      'remark-frontmatter',
      'remark-mdx-frontmatter',
      'remark-gfm',
      ['remark-rehype', { allowDangerousHtml: true }],
    ],
    rehypePlugins: [['rehype-pretty-code', options], 'rehype-stringify'],
  },
});

export default withMDX(nextConfig);
