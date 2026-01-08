import Link from "next/link";

export default function Navigation() {
  return (
    <div className=" w-full fixed top-0 left-0 z-50 bg-white border border-black">
      <nav className="max-w-2xl mx-auto flex justify-between items-center py-4">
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
          <Link href="#about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link
            href="#contact"
            className="hover:text-primary transition-colors"
          >
            Contact
          </Link>
          <a
            href="/olayiwola-aroyeun-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block ml-2 px-3 py-1.5 bg-black text-white rounded-md hover:bg-gray-200 transition-colors text-xs uppercase tracking-wider"
          >
            Resume
          </a>
        </div>
      </nav>
    </div>
  );
}
