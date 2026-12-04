export async function Footer() {
  'use cache';
  return (
    <div className="min-h-24 w-full">
      <footer className="mx-4 max-w-7xl px-4 lg:mx-auto lg:px-0">
        <p className="font-mono text-sm font-medium tracking-[-0.9]">
          &copy; {new Date().getFullYear()} James Beston | MIT Licensed
        </p>
      </footer>
    </div>
  );
}
