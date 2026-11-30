import type { MDXComponents } from 'mdx/types';

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mb-5 text-6xl font-black tracking-tight lg:mb-6">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-4 text-4xl font-bold tracking-tight text-zinc-800 lg:mb-5 dark:text-zinc-200">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-3 text-3xl font-bold tracking-tight text-zinc-700 lg:mb-4 dark:text-zinc-300">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mb-3 text-2xl font-semibold tracking-tight text-zinc-700 lg:mb-4 dark:text-zinc-300">
      {children}
    </h4>
  ),
  h5: ({ children }) => (
    <h5 className="mb-3 text-xl font-semibold text-zinc-600 lg:mb-4 dark:text-zinc-400">
      {children}
    </h5>
  ),
  h6: ({ children }) => (
    <h6 className="mb-3 text-lg font-medium tracking-widest uppercase lg:mb-4">{children}</h6>
  ),
  p: ({ children }) => <p className="mb-3 font-serif text-lg lg:mb-4">{children}</p>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
