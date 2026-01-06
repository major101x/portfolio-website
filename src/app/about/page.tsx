export default function About() {
  return (
    <div className="py-8 max-w-xl">
      <h1 className="text-3xl font-bold mb-8">About</h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-primary">How I Work</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          I don&apos;t just take tickets. I partner with you to define the MVP
          that actually matters. My process is simple: align on the goal, cut
          the fluff, and ship.
        </p>
        <p className="text-text-secondary leading-relaxed">
          Founders like working with me because I speak business, not just code.
          I communicate clearly, take ownership of the technical roadmap, and
          deliver fast.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-primary">Tech Stack</h2>
        <p className="text-text-secondary leading-relaxed">
          I stick to boring, reliable tools that scale.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-text-secondary">
          <li>• Next.js (App Router)</li>
          <li>• TypeScript</li>
          <li>• Tailwind CSS</li>
          <li>• Supabase / Postgres</li>
          <li>• Vercel Deployment</li>
          <li>• Node.js</li>
        </ul>
      </section>
    </div>
  );
}
