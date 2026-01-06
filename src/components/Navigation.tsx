import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="w-full flex justify-between items-center py-6 mb-12">
      <Link href="/" className="font-bold text-lg tracking-tight">
        Major.
      </Link>
      <div className="flex gap-6 text-sm font-medium text-text-secondary">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <Link href="/work" className="hover:text-primary transition-colors">
          Work
        </Link>
        <Link href="/about" className="hover:text-primary transition-colors">
          About
        </Link>
        <Link href="/contact" className="hover:text-primary transition-colors">
          Contact
        </Link>
      </div>
    </nav>
  );
}
