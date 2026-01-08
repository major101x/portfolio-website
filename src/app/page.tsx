import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const projects = [
    {
      title: "SaaS Dashboard MVP",
      description:
        "Founders struggled with complex analytics. I built a streamlined dashboard visualizing key metrics, increasing user retention by 20%.",
      link: "#",
    },
    {
      title: "E-commerce Starter",
      description:
        "A client needed to validate a niche market quickly. Deployed a fully functional store in 2 weeks, leading to their first 100 sales.",
      link: "#",
    },
    {
      title: "AI Copywritting Tool",
      description:
        "MVP for an AI startup. Focused on a dead-simple interface to minimize friction. Acquired by a competitor 6 months later.",
      link: "#",
    },
    {
      title: "Community Platform",
      description:
        "Built a lightweight community forum for a creator. Replaced a clunky Discord setup, owning the full member experience.",
      link: "#",
    },
  ];

  return (
    <div className="flex flex-col gap-24 py-8">
      {/* Hero Section */}
      <section className="flex flex-col items-start justify-center min-h-[60vh]">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          I build fast MVPs for early-stage founders.
        </h1>
        <p className="text-lg text-text-secondary mb-10 max-w-lg leading-relaxed">
          Speed is your biggest advantage. I help you ship clarity, not just
          code. Get your idea in front of users in weeks, not months.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
          >
            Book a call
          </Link>
          <a
            href="/olayiwola-aroyeun-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-200 text-text-primary px-6 py-3 rounded-md font-medium hover:bg-gray-50 transition-colors"
          >
            View Resume
          </a>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="scroll-mt-24">
        <h2 className="text-3xl font-bold mb-8">Work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24 max-w-xl">
        <h2 className="text-3xl font-bold mb-8">About</h2>

        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4 text-primary">
            How I Work
          </h3>
          <p className="text-text-secondary leading-relaxed mb-4">
            I don&apos;t just take tickets. I partner with you to define the MVP
            that actually matters. My process is simple: align on the goal, cut
            the fluff, and ship.
          </p>
          <p className="text-text-secondary leading-relaxed mb-4">
            <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium mb-2">
              Open to Opportunities
            </span>
            <br />
            Whether you&apos;re a founder needing an MVP or a team looking for a
            Senior Product Engineer, I bring the same ownership mindset.
          </p>
          <p className="text-text-secondary leading-relaxed">
            Founders like working with me because I speak business, not just
            code. I communicate clearly, take ownership of the technical
            roadmap, and deliver fast.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary">
            Tech Stack
          </h3>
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
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24">
        <h2 className="text-3xl font-bold mb-8">Contact</h2>

        <div className="bg-gray-50 border border-gray-100 p-8 rounded-lg max-w-lg">
          <p className="text-lg mb-6 text-text-secondary">
            Ready to build? Let&apos;s chat about your project.
          </p>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                Email
              </div>
              <a
                href="mailto:layiaroyeun@gmail.com"
                className="text-lg font-medium hover:text-accent transition-colors"
              >
                layiaroyeun@gmail.com
              </a>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                Schedule
              </div>
              <a
                href="https://calendly.com/major101x/15-minute-intro-call"
                className="text-lg font-medium hover:text-accent transition-colors flex items-center gap-2"
              >
                Book a 15-min intro call
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                Connect
              </div>
              <div className="flex gap-4">
                <a
                  href="https://github.com/major101x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium hover:text-accent transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/major101x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://twitter.com/major101x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium hover:text-accent transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
