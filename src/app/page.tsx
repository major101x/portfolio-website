import Image from "next/image";
import Link from "next/link";
import {
  Database,
  Server,
  Layout,
  Code2,
  Users,
  ArrowRight,
  ExternalLink,
  Mail,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 py-20 pb-40 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10 opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-violet-500/5 rounded-full blur-[120px] -z-10 opacity-40 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative flex flex-col items-start justify-center min-h-[60vh] max-w-4xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-highlight border border-border/50 mb-8 text-sm text-text-secondary animate-fade-in shadow-sm hover:border-border transition-colors cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Open to Opportunities
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] text-white">
          Building{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
            Production Systems
          </span>{" "}
          <br />
          <span className="text-text-secondary">
            From Database to Interface.
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-text-secondary mb-12 max-w-2xl leading-relaxed">
          Frontend engineer at StudyItLive, shipping features used daily by
          students and educators. I work across the stack—React, TypeScript,
          NestJS, Supabase—to build systems that scale and stay maintainable.
        </p>

        <div className="flex flex-wrap gap-6">
          <Link
            href="#work"
            className="px-8 py-4 rounded-full text-lg font-medium text-text-primary border border-border/60 hover:bg-surface-highlight transition-all hover:border-text-primary/50"
          >
            View Work
          </Link>
          <Link
            href="#contact"
            className="group relative px-8 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2"
          >
            Contact
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
          About
        </h2>
        <div className="space-y-6 text-xl text-text-secondary leading-relaxed max-w-3xl">
          <p>
            I&apos;m a frontend/full-stack engineer based in Nigeria. I build
            production systems designed for long-term maintainability—clean
            architecture, consistent patterns, and documentation that makes
            handover straightforward.
          </p>
          <p>
            I&apos;ve worked in product teams, shipped under deadlines, and
            maintained codebases well beyond initial launch. My code is written
            to be extended by other developers, not just understood by me.
          </p>
          <p className="text-text-primary font-medium">
            Currently open to remote roles and short-term contract work.
          </p>
        </div>
      </section>

      {/* What I Work On */}
      <section className="max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          What I Work On
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Production Frontend Systems",
              description:
                "React/Next.js applications built for performance, accessibility, and team scalability",
              icon: <Layout className="w-6 h-6" />,
            },
            {
              name: "Full-Stack Feature Delivery",
              description:
                "End-to-end implementation from database schema to user interface",
              icon: <Server className="w-6 h-6" />,
            },
            {
              name: "Data-Driven Interfaces",
              description:
                "APIs, real-time data, and complex state management in production environments",
              icon: <Database className="w-6 h-6" />,
            },
            {
              name: "Maintainable Architecture",
              description:
                "Code patterns and documentation designed for team handover and long-term extension",
              icon: <Code2 className="w-6 h-6" />,
            },
            {
              name: "Cross-Functional Collaboration",
              description:
                "Working with product, design, and backend teams to ship on schedule",
              icon: <Users className="w-6 h-6" />,
            },
          ].map((service, i) => (
            <div
              key={i}
              className="group p-6 bg-surface border border-border/50 rounded-2xl hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-highlight mb-4 flex items-center justify-center text-text-secondary group-hover:scale-110 group-hover:text-accent group-hover:bg-accent/10 transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="font-bold text-lg text-white group-hover:text-accent transition-colors mb-2">
                {service.name}
              </h4>
              <p className="text-sm text-text-secondary">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="scroll-mt-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-24 text-white">
          Selected Work
        </h2>

        <div className="flex flex-col gap-32">
          {/* Case Study 1 - StudyItLive */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <div className="bg-accent/10 text-accent inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4 border border-accent/20">
                  Live SaaS Platform
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">
                  StudyItLive
                </h3>
                <p className="text-text-secondary text-lg leading-relaxed mb-4">
                  A live online learning platform serving thousands of students
                  and educators—comparable to Coursera or Udemy. Currently in
                  production with active daily usage.
                </p>
                <p className="text-text-primary text-base leading-relaxed">
                  <span className="font-semibold">My Role:</span> Frontend
                  Engineer. Implementing features across the React frontend,
                  coordinating with backend engineers on NestJS services, and
                  shipping production-ready code in a team environment with
                  shared ownership.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface/50 p-6 rounded-2xl border border-border/50 hover:border-border transition-colors">
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">
                    The Challenge
                  </h4>
                  <p className="text-sm text-text-secondary">
                    Legacy frontend architecture causing friction between teams.
                    Feature velocity was limited by tight coupling and
                    inconsistent data flow.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">
                    Production Impact
                  </h4>
                  <p className="text-sm text-text-primary font-medium">
                    Stabilized data flow between client and backend services.
                    Features I shipped are used daily by students and educators
                    in an operational learning environment.
                  </p>
                </div>
              </div>

              <a
                href="https://studyitlive.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-accent transition-colors group/link hover:underline underline-offset-4"
              >
                Visit Live Site
                <ExternalLink className="w-4 h-4 opacity-50 group-hover/link:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Visual Placeholder for Project */}
            <div className="order-1 lg:order-2 h-[450px] w-full bg-gradient-to-br from-[#1e1e1e] to-[#121212] rounded-3xl border border-border/50 rotate-2 transition-all duration-500 group-hover:rotate-0 group-hover:scale-[1.02] overflow-hidden relative shadow-2xl group-hover:shadow-accent/5">
              <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-blue-600/10 transition-colors" />

              {/* Mock UI elements */}
              <div className="absolute top-10 left-10 right-10 bottom-0 bg-[#0a0a0a] rounded-t-xl border-t border-l border-r border-white/5 shadow-2xl overflow-hidden">
                <div className="h-10 bg-surface border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  <div className="ml-4 w-60 h-4 bg-white/5 rounded-full" />
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <span className="text-blue-500/40 text-2xl font-bold">
                        S
                      </span>
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-1/3 bg-white/10 rounded" />
                      <div className="h-4 w-1/4 bg-white/5 rounded" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="h-32 bg-white/5 rounded-xl border border-white/5" />
                    <div className="h-32 bg-white/5 rounded-xl border border-white/5" />
                    <div className="h-32 bg-white/5 rounded-xl border border-white/5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Case Study 2 - SportPreds */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <div className="bg-green-500/10 text-green-400 inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4 border border-green-500/20">
                  Data-Driven Platform
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">
                  SportPreds
                </h3>
                <p className="text-text-secondary text-lg leading-relaxed mb-4">
                  A sports prediction system with live fixture data, statistical
                  modeling, and real-time match ingestion. Designed as an
                  end-to-end architecture, not just an interface.
                </p>
                <p className="text-text-primary text-base leading-relaxed">
                  <span className="font-semibold">My Role:</span> Sole engineer.
                  Architected the full system: database schema, data ingestion
                  pipeline, prediction logic, API layer, frontend application,
                  and deployment infrastructure.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface/50 p-6 rounded-2xl border border-border/50 hover:border-border transition-colors">
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">
                    The Challenge
                  </h4>
                  <p className="text-sm text-text-secondary">
                    Build a production-ready prediction platform with live data
                    ingestion and mathematical modeling—without indefinite
                    development cycles.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">
                    System Outcome
                  </h4>
                  <p className="text-sm text-text-primary font-medium">
                    Launched a working platform with automated fixture syncing,
                    a statistical prediction engine, and a clean user interface.
                    Full ownership from schema design to production deployment.
                  </p>
                </div>
              </div>

              <a
                href="https://sportpreds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-accent transition-colors group/link hover:underline underline-offset-4"
              >
                Visit Live Site
                <ExternalLink className="w-4 h-4 opacity-50 group-hover/link:opacity-100 transition-opacity" />
              </a>
            </div>

            <div className="order-1 lg:order-2 h-[450px] w-full bg-gradient-to-bl from-[#1e1e1e] to-[#121212] rounded-3xl border border-border/50 -rotate-2 transition-all duration-500 group-hover:rotate-0 group-hover:scale-[1.02] overflow-hidden relative shadow-2xl group-hover:shadow-green-500/5">
              <div className="absolute inset-0 bg-green-600/5 group-hover:bg-green-600/10 transition-colors" />

              <div className="absolute top-10 left-10 right-10 bottom-0 bg-[#0a0a0a] rounded-t-xl border-t border-l border-r border-white/5 shadow-2xl overflow-hidden">
                <div className="h-10 bg-surface border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  <div className="ml-auto w-4 h-4 bg-white/10 rounded-full" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-end mb-8">
                    <div className="h-8 w-1/3 bg-white/10 rounded" />
                    <div className="h-8 w-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-20 bg-white/5 rounded-xl border border-white/5 flex items-center px-4 hover:bg-white/10 transition-colors">
                      <div className="h-8 w-8 rounded-full bg-white/10 mr-4" />
                      <div className="flex-1 h-2 bg-white/10 rounded" />
                    </div>
                    <div className="h-20 bg-white/5 rounded-xl border border-white/5 flex items-center px-4 hover:bg-white/10 transition-colors">
                      <div className="h-8 w-8 rounded-full bg-white/10 mr-4" />
                      <div className="flex-1 h-2 bg-white/10 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="text-center py-12">
        <h2 className="text-2xl font-bold mb-12 text-white">Tech Stack</h2>

        <div className="flex flex-wrap justify-center gap-4 text-text-primary text-sm font-medium">
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/reactjs.svg"
              alt="React.js"
              width={20}
              height={20}
              className=" opacity-80"
            />
            React.js
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/nextjs.svg"
              alt="Next.js"
              width={20}
              height={20}
              className="invert opacity-80"
            />
            Next.js
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/typescript.svg"
              alt="TypeScript"
              width={20}
              height={20}
              className="opacity-80"
            />
            TypeScript
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/nestjs.svg"
              alt="NestJS"
              width={20}
              height={20}
              className=" opacity-80"
            />
            NestJS
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/supabase.svg"
              alt="Supabase"
              width={20}
              height={20}
              className=" opacity-80"
            />
            Supabase
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/mongodb.svg"
              alt="MongoDB"
              width={20}
              height={20}
              className=" opacity-80"
            />
            MongoDB
          </div>
          <div className="px-6 py-3 bg-surface border border-border/50 rounded-full flex items-center gap-3 hover:border-white/20 transition-colors cursor-default">
            <Image
              src="/tech/tailwind.svg"
              alt="Tailwind"
              width={20}
              height={20}
              className=" opacity-80"
            />
            Tailwind CSS
          </div>
        </div>
        <p className="text-text-secondary mt-8 max-w-lg mx-auto text-sm">
          Standard, maintainable tools. Any team can onboard and continue the
          work.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-32 relative overflow-hidden rounded-[3rem] bg-gradient-to-b from-surface to-black border border-border text-center mx-auto max-w-5xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-bold mb-10 text-white tracking-tighter leading-tight">
            Get in Touch
          </h2>
          <p className="text-xl text-text-secondary mb-12">
            I&apos;m open to frontend and full-stack engineering roles, as well
            as short-term contract work. If you think I might be a good fit for
            your team, I&apos;d like to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:layiaroyeun@gmail.com"
              className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 duration-200"
            >
              <Mail className="w-6 h-6" />
              Contact
            </a>
          </div>

          <p className="mt-12 text-sm text-text-secondary">
            Or email me directly at{" "}
            <a
              href="mailto:layiaroyeun@gmail.com"
              className="text-white font-medium hover:underline decoration-blue-500 underline-offset-4"
            >
              layiaroyeun@gmail.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
