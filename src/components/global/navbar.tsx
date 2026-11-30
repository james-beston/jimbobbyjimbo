import Link from 'next/link';

const NAV_LIST = [
  { label: 'Articles', href: '/articles' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function NavBar() {
  return (
    <div className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-4 max-w-7xl md:mx-auto">
        <div className="flex h-14 items-center justify-between px-4 sm:h-16 md:px-0">
          <Link href="/" className="font-mono text-sm font-medium sm:text-base">
            Jimbobbyjimbo
          </Link>
          <nav>
            <ul className="flex items-center justify-center gap-x-3">
              {NAV_LIST.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
