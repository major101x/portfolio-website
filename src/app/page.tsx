import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 py-20 pb-40">
      {/* Hero Section */}
      <section className="flex flex-col items-start justify-center min-h-[60vh] max-w-4xl">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
          I build your MVP in 2-4 weeks. <br />
          <span className="text-text-secondary">Fixed price. Fixed scope.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-text-secondary mb-12 max-w-2xl leading-relaxed">
          You don&apos;t need a CTO. You need someone who has shipped real
          products and can turn your idea into something users can actually use.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link
            href="#contact"
            className="bg-primary text-white px-8 py-4 rounded-md text-lg font-bold hover:bg-gray-800 transition-colors"
          >
            Book a call
          </Link>
          <Link
            href="#work"
            className="border border-gray-200 text-text-primary px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-50 transition-colors"
          >
            See my work
          </Link>
        </div>
      </section>

      {/* The Filter - Who this is for */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-gray-100">
        <div>
          <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-green-700">
            Who this is for
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-3 text-green-600">✓</span>
              <span className="text-lg text-text-primary">
                Founders with a budget who want speed and clarity.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-green-600">✓</span>
              <span className="text-lg text-text-primary">
                You have a clear idea but no technical team.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-green-600">✓</span>
              <span className="text-lg text-text-primary">
                You want a partner, not a ticket-taker.
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-red-700">
            Who this is NOT for
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-3 text-red-600">✕</span>
              <span className="text-lg text-text-secondary">
                Agencies looking for white-label work.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-red-600">✕</span>
              <span className="text-lg text-text-secondary">
                Recruiters looking for full-time employees.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-red-600">✕</span>
              <span className="text-lg text-text-secondary">
                People who want to micromanage every pixel.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Services - What I do */}
      <section className="max-w-3xl">
        <h2 className="text-4xl font-bold mb-12">I build the whole thing.</h2>
        <div className="space-y-8 text-xl text-text-secondary leading-relaxed">
          <p>
            I don&apos;t just write code. I take ownership of the technical
            output. You won’t need to manage developers, tools, or decisions — I
            handle it.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4">
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Database Architecture
            </li>
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Backend API Development
            </li>
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Frontend Interface
            </li>
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Authentication & Payments
            </li>
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Deployment & Hosting
            </li>
            <li className="flex items-center text-text-primary font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              Post-launch Support
            </li>
          </ul>
        </div>
      </section>

      {/* Proof - Case Studies */}
      <section id="work" className="scroll-mt-24">
        <h2 className="text-4xl font-bold mb-16">Proof of Work</h2>

        <div className="flex flex-col gap-20">
          {/* Case Study 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-l-2 border-gray-100 pl-8">
            <div className="md:col-span-4">
              <h3 className="text-2xl font-bold mb-2">StudyItLive</h3>
              <p className="text-sm uppercase tracking-wide text-text-secondary font-medium mb-4">
                Online Learning Platform
              </p>
              <a
                href="https://studyitlive.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex uppercase items-center text-sm font-bold text-text-secondary hover:underline group"
              >
                Visit site
                <svg
                  className="w-3 h-3 ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
            <div className="md:col-span-8 space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">The Problem</h4>
                <p className="text-text-secondary leading-relaxed">
                  StudyItLive is a live online learning platform serving
                  students and lecturers. The team needed production features
                  shipped reliably without breaking existing flows, while
                  maintaining clean communication between frontend and backend
                  in a fast-moving environment.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">What I Did</h4>
                <ul className="text-text-secondary leading-relaxed list-disc list-inside space-y-1">
                  <li>
                    Built and maintained core frontend features using React and
                    TypeScript
                  </li>
                  <li>Shipped production user flows across the platform</li>
                  <li>
                    Contributed to backend logic and API integrations using
                    NestJS
                  </li>
                  <li>
                    Improved client–server data handling with React Query and
                    Axios
                  </li>
                  <li>
                    Worked remotely with the team, taking freatures from
                    specification to deployment
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-green-700">
                  The Outcome
                </h4>
                <ul className="text-text-primary leading-relaxed font-medium list-disc list-inside space-y-1">
                  <li>
                    Features deployed and used in a live learning platform
                  </li>
                  <li>
                    More reliable data flow, reducing frontend-backend friction
                  </li>
                  <li>Faster feature delivery without sacrificing stability</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-l-2 border-gray-100 pl-8">
            <div className="md:col-span-4">
              <h3 className="text-2xl font-bold mb-2">SportPreds</h3>
              <p className="text-sm uppercase tracking-wide text-text-secondary font-medium mb-4">
                Sports Prediction Web Platform
              </p>
              <a
                href="https://sportpreds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex uppercase items-center text-sm font-bold text-text-secondary hover:underline group"
              >
                Visit site
                <svg
                  className="w-3 h-3 ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
            <div className="md:col-span-8 space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">The Problem</h4>
                <p className="text-text-secondary leading-relaxed">
                  SportPreds needed a usable sports prediction platform with
                  both frontend and backend in place. The goal was to ship a
                  working product that could support real users without
                  unnecessary complexity.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">What I Did</h4>
                <ul className="text-text-secondary leading-relaxed list-disc list-inside space-y-1">
                  <li>Built both the frontend and backend of the platform</li>
                  <li>
                    Implemented core prediction flows and user interactions
                  </li>
                  <li>
                    Designed and integrated APIs to support frontend
                    requirements
                  </li>
                  <li>
                    Ensured consistent communication between client and server
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-green-700">
                  The Outcome
                </h4>
                <ul className="text-text-primary leading-relaxed font-medium list-disc list-inside space-y-1">
                  <li>A functional, publicly accessible web platform</li>
                  <li>End-to-end product flow from UI to backend logic</li>
                  <li>A solid foundation for future features and iteration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-gray-50 -mx-6 px-6 py-24 rounded-lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="text-5xl font-bold text-gray-300 mb-6">01</div>
              <h3 className="text-xl font-bold mb-3">Scope & Fix Price</h3>
              <p className="text-text-secondary">
                We get on a call. You tell me what you need. I tell you what to
                cut. We agree on a fixed scope and a fixed price. 50% upfront.
              </p>
            </div>
            <div>
              <div className="text-5xl font-bold text-gray-300 mb-6">02</div>
              <h3 className="text-xl font-bold mb-3">Build & Update</h3>
              <p className="text-text-secondary">
                I go dark and build. You get a progress video every Friday. No
                endless meetings. Just shipping.
              </p>
            </div>
            <div>
              <div className="text-5xl font-bold text-gray-300 mb-6">03</div>
              <h3 className="text-xl font-bold mb-3">Launch & Handover</h3>
              <p className="text-text-secondary">
                I deploy the app. I transfer the code repo and accounts to you.
                You own everything. 50% payment on delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section>
        <h2 className="text-2xl font-bold mb-8">
          The &quot;Boring&quot; Tech Stack
        </h2>
        <p className="text-text-secondary mb-8 w-full">
          I use standard, reliable tools. This means any developer can take over
          after me. No lock-in.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-text-primary font-medium">
          <div className="p-4 bg-gray-100 rounded border border-gray-200 flex items-center gap-3">
            {/* User to add image to public/tech/nextjs.png */}
            <Image
              src="/tech/nextjs.svg"
              alt="Next.js"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            Next.js
          </div>
          <div className="p-4 bg-gray-100 rounded border border-gray-200 flex items-center gap-3">
            <Image
              src="/tech/typescript.svg"
              alt="TypeScript"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            TypeScript
          </div>
          <div className="p-4 bg-gray-100 rounded border border-gray-200 flex items-center gap-3">
            <Image
              src="/tech/supabase.svg"
              alt="Supabase"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            Supabase
          </div>
          <div className="p-4 bg-gray-100 rounded border border-gray-200 flex items-center gap-3">
            <Image
              src="/tech/tailwind.svg"
              alt="Tailwind"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            Tailwind
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        id="contact"
        className="scroll-mt-24 py-20 border-t border-gray-100"
      >
        <div className="max-w-3xl">
          <h2 className="text-5xl font-bold mb-8 leading-tight">
            Stop overthinking. <br /> Ship something real.
          </h2>
          <p className="text-xl text-text-secondary mb-10 max-w-xl">
            You are losing momentum every day you wait. Let&apos;s put something
            real in front of users this month.
          </p>
          <a
            href="https://calendly.com/major101x/15-minute-intro-call"
            className="inline-block bg-primary text-white px-8 py-4 rounded-md text-lg font-bold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl translate-y-0 hover:-translate-y-1 transform transition-all duration-200"
          >
            Book a 15-min Intro Call
          </a>
          <p className="mt-6 text-sm text-text-secondary">
            Or email me at{" "}
            <a
              href="mailto:layiaroyeun@gmail.com"
              className="text-primary font-medium hover:underline"
            >
              layiaroyeun@gmail.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
