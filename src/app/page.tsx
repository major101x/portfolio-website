import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-start justify-center min-h-[60vh]">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
        I build fast MVPs for early-stage founders.
      </h1>
      <p className="text-lg text-text-secondary mb-10 max-w-lg leading-relaxed">
        Speed is your biggest advantage. I help you ship clarity, not just code.
        Get your idea in front of users in weeks, not months.
      </p>
      <Link
        href="/contact"
        className="bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
      >
        Book a call
      </Link>
    </div>
  );
}
