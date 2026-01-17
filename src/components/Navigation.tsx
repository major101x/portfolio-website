import Link from "next/link";

export default function Navigation() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-lg border-b border-border/40">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
        <Link
          href="/"
          className="font-bold text-xl tracking-tight text-white hover:text-accent transition-colors duration-300"
        >
          Major.
        </Link>
        <div className="flex gap-8 text-sm font-medium text-text-secondary items-center">
          <Link href="#" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="#work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="#process" className="hover:text-white transition-colors">
            Process
          </Link>
          <Link
            href="#contact"
            className="hidden sm:block px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-all font-semibold"
          >
            Hire me
          </Link>
        </div>
      </nav>
    </div>
  );
}
