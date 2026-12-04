import { Drawer } from '@base-ui/react/drawer';
import Link from 'next/link';
import { Sidebar } from './icons';

const NAV_LIST = [
  { key: 1, label: 'Articles', href: '/articles' },
  { key: 2, label: 'About', href: '/about' },
  { key: 3, label: 'Contact', href: '/contact' },
];

export function NavBar() {
  return (
    <Drawer.Root swipeDirection="right">
      <div className="sticky top-0 bg-white/10 backdrop-blur-md dark:bg-black/10">
        <div className="mx-4 max-w-7xl px-4 lg:mx-auto lg:px-0">
          <div className="flex h-14 items-center justify-between sm:h-16">
            <Link href="/" className="font-mono text-sm font-medium sm:text-base">
              Jimbobbyjimbo
            </Link>
            <Drawer.Trigger className="flex size-10 cursor-pointer items-center justify-center rounded-md bg-transparent transition-colors duration-300 ease-out hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <span className="sr-only">Open Menu</span>
              <Sidebar ariaHidden className="size-8" />
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Backdrop className="fixed inset-0 h-screen bg-black/30 transition-colors duration-500 ease-out data-ending-style:bg-transparent data-starting-style:bg-transparent" />
              <Drawer.Viewport className="fixed inset-0 z-10 flex justify-end">
                <Drawer.Popup className="h-full w-full max-w-3xl bg-zinc-800 p-12 duration-300 data-ending-style:translate-x-full data-starting-style:translate-x-full dark:bg-zinc-900">
                  <Drawer.Content className="space-y-12">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-200">Menu</h1>
                    <nav>
                      <ul className="flex flex-col gap-y-2">
                        {NAV_LIST.map((item) => (
                          <li key={item.key}>
                            <Drawer.Close className="flex w-full">
                              <Link
                                href={item.href}
                                className="-mx-4 w-full rounded bg-transparent py-4 pl-4 text-left text-xl font-medium text-zinc-200 transition-colors duration-300 ease-out hover:bg-black/30 hover:text-white"
                              >
                                {item.label}
                              </Link>
                            </Drawer.Close>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </Drawer.Content>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </div>
        </div>
      </div>
    </Drawer.Root>
  );
}
