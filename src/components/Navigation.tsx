import Link from "next/link";

export default function Navigation() {
  return (
    <div className=" w-full fixed top-0 left-0 z-50 bg-white border border-black">
      <nav className="max-w-5xl mx-auto px-6 flex justify-between items-center py-4">
        <Link href="/" className="font-bold text-lg tracking-tight">
          Major.
        </Link>
        <div className="flex gap-6 text-sm font-medium text-text-secondary items-center">
          <Link href="#" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="#work" className="hover:text-primary transition-colors">
            Work
          </Link>
          <Link
            href="#process"
            className="hover:text-primary transition-colors"
          >
            Process
          </Link>
          <Link
            href="#contact"
            className="hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </div>
      </nav>
    </div>
  );
}
