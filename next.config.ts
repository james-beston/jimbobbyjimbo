import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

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
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      'remark-parse',
      'remark-frontmatter',
      'remark-gfm',
      '@sugar-high/remark',
      ['remark-rehype', { allowDangerousHtml: true }],
    ],
    rehypePlugins: ['rehype-stringify'],
  },
});

export default withMDX(nextConfig);
