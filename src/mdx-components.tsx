import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mb-5 text-6xl font-black tracking-tight lg:mb-6">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-4 text-4xl font-black group-[section]:text-lg group-[section]:font-bold lg:mb-5">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="my-2 text-3xl font-black text-zinc-700 lg:my-6 dark:text-zinc-300">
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
  p: ({ children }) => (
    <p className="mb-3 font-serif text-lg text-pretty group-[blockquote]:text-xl group-[section]:text-sm lg:mb-6">
      {children}
    </p>
  ),
  a: ({ href, children }) => (
    <Link
      className="font-medium text-pink-600 transition-colors duration-200 ease-in-out hover:text-pink-700 dark:text-pink-500 dark:hover:text-pink-400"
      href={href}
    >
      {children}
    </Link>
  ),
  ul: ({ children }) => <ul className="ml-4 list-outside list-disc text-lg">{children}</ul>,
  ol: ({ children }) => (
    <ol className="ml-8 list-outside list-decimal text-lg group-[section]:ml-6 group-[section]:text-sm marker:font-mono lg:ml-12">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="mb-1 font-serif text-pretty marker:text-zinc-600 last:mb-6 lg:mb-2 dark:marker:text-zinc-400">
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="group my-8 border-l-3 border-zinc-400 pl-4 align-baseline font-semibold text-zinc-700 lg:border-l-4 dark:border-zinc-600 dark:text-zinc-300">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="text-base font-medium group-[pre]:text-sm">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="group my-6 overflow-x-auto rounded-md bg-zinc-800 p-4 text-sm lg:my-8 lg:p-6">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <table className="relative my-6 min-w-full divide-y divide-zinc-300 overflow-x-auto lg:my-8 dark:divide-zinc-700">
      {children}
    </table>
  ),
  thead: ({ children }) => (
    <thead className="sticky top-14 bg-zinc-600 shadow-xs dark:bg-zinc-950">{children}</thead>
  ),
  th: ({ children }) => (
    <th
      scope="col"
      className="py-3.5 text-left font-semibold text-zinc-50 not-first:px-3 first:pr-3 first:pl-4 last:pr-4 last:pl-3 sm:pl-6 dark:text-zinc-300"
    >
      {children}
    </th>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-zinc-200 bg-zinc-50 dark:divide-zinc-800 dark:bg-zinc-950/30">
      {children}
    </tbody>
  ),
  td: ({ children }) => (
    <td className="py-4 whitespace-nowrap text-zinc-900 not-first:px-3 first:pr-3 first:pl-4 last:pr-4 last:pl-3 sm:pl-6 dark:text-white">
      {children}
    </td>
  ),
  hr: () => <hr className="mx-2 my-6 border-zinc-300 lg:mx-4 lg:my-8 dark:border-zinc-700" />,
  section: ({ children }) => (
    <section className="group border-t border-zinc-400 px-4 pt-8 whitespace-nowrap dark:border-zinc-700">
      {children}
    </section>
  ),
  sup: ({ children }) => <sup className="ml-0.5 text-sm">{children}</sup>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
