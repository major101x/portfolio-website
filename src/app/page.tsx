import Image from "next/image";
import Link from "next/link";
import {
  Database,
  Server,
  Layout,
  CreditCard,
  Rocket,
  ShieldCheck,
  Check,
  X,
  ArrowRight,
  ExternalLink,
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
          Available for new projects
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] text-white">
          I build your MVP in{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
            2-4 weeks.
          </span>{" "}
          <br />
          <span className="text-text-secondary">Fixed price. Fixed scope.</span>
        </h1>

        <p className="text-xl sm:text-2xl text-text-secondary mb-12 max-w-2xl leading-relaxed">
          You don&apos;t need a CTO. You need someone who has shipped real
          products and can turn your idea into something users can actually use.
        </p>

        <div className="flex flex-wrap gap-6">
          <Link
            href="#contact"
            className="group relative px-8 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2"
          >
            Book a call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#work"
            className="px-8 py-4 rounded-full text-lg font-medium text-text-primary border border-border/60 hover:bg-surface-highlight transition-all hover:border-text-primary/50"
          >
            See my work
          </Link>
        </div>
      </section>

      {/* The Filter - Who this is for */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface/50 backdrop-blur-sm border border-border/50 p-8 rounded-3xl hover:border-green-500/30 transition-all duration-300 hover:bg-surface/80 group">
          <h3 className="text-xl font-bold mb-8 tracking-wide text-white flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/20 text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors">
              <Check className="w-5 h-5" />
            </div>
            Who this is for
          </h3>
          <ul className="space-y-6">
            {[
              "Founders with a budget who want speed and clarity.",
              "You have a clear idea but no technical team.",
              "You want a partner, not a ticket-taker.",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start text-lg text-text-primary/90"
              >
                <Check className="w-5 h-5 mr-4 text-green-500/50 mt-[3px] group-hover:text-green-400 transition-colors shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface/50 backdrop-blur-sm border border-border/50 p-8 rounded-3xl hover:border-red-500/30 transition-all duration-300 hover:bg-surface/80 group">
          <h3 className="text-xl font-bold mb-8 tracking-wide text-white flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </div>
            Who this is NOT for
          </h3>
          <ul className="space-y-6">
            {[
              "Agencies looking for white-label work.",
              "Recruiters looking for full-time employees.",
              "People who want to micromanage every pixel.",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start text-lg text-text-secondary"
              >
                <X className="w-5 h-5 mr-4 text-red-500/50 mt-[3px] group-hover:text-red-400 transition-colors shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services - What I do */}
      <section className="max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          I build the whole thing.
        </h2>
        <div className="space-y-8 text-xl text-text-secondary leading-relaxed mb-16 max-w-3xl">
          <p>
            I don&apos;t just write code. I take ownership of the technical
            output. You won’t need to manage developers, tools, or decisions — I
            handle it.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Database Architecture",
              icon: <Database className="w-6 h-6" />,
            },
            {
              name: "Backend API Development",
              icon: <Server className="w-6 h-6" />,
            },
            {
              name: "Frontend Interface",
              icon: <Layout className="w-6 h-6" />,
            },
            {
              name: "Authentication & Payments",
              icon: <CreditCard className="w-6 h-6" />,
            },
            {
              name: "Deployment & Hosting",
              icon: <Rocket className="w-6 h-6" />,
            },
            {
              name: "Post-launch Support",
              icon: <ShieldCheck className="w-6 h-6" />,
            },
          ].map((service, i) => (
            <div
              key={i}
              className="group p-6 bg-surface border border-border/50 rounded-2xl hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-highlight mb-4 flex items-center justify-center text-text-secondary group-hover:scale-110 group-hover:text-accent group-hover:bg-accent/10 transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="font-bold text-lg text-white group-hover:text-accent transition-colors">
                {service.name}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* Proof - Case Studies */}
      <section id="work" className="scroll-mt-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-24 text-white">
          Proof of Work
        </h2>

        <div className="flex flex-col gap-32">
          {/* Case Study 1 */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <div className="bg-accent/10 text-accent inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4 border border-accent/20">
                  Online Learning Platform
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">
                  StudyItLive
                </h3>
                <p className="text-text-secondary text-lg leading-relaxed">
                  A live online learning platform serving students and
                  lecturers. Built with React, NestJS, and TypeScript. Shipped
                  production features reliably without breaking existing flows.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface/50 p-6 rounded-2xl border border-border/50 hover:border-border transition-colors">
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                    <X className="w-4 h-4 text-red-400" /> The Problem
                  </h4>
                  <p className="text-sm text-text-secondary">
                    Legacy codebase, slow feature delivery, friction between
                    frontend/backend.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" /> The Outcome
                  </h4>
                  <p className="text-sm text-text-primary font-medium">
                    Reliable data flow, faster features, stable production
                    environment.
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

          {/* Case Study 2 */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <div className="bg-green-500/10 text-green-400 inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4 border border-green-500/20">
                  Sports Prediction Platform
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">
                  SportPreds
                </h3>
                <p className="text-text-secondary text-lg leading-relaxed">
                  End-to-end development of a sports prediction platform. From
                  database design to frontend implementation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface/50 p-6 rounded-2xl border border-border/50 hover:border-border transition-colors">
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                    <X className="w-4 h-4 text-red-400" /> The Problem
                  </h4>
                  <p className="text-sm text-text-secondary">
                    Needed a usable MVP with complex prediction logic without
                    over-engineering.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" /> The Outcome
                  </h4>
                  <p className="text-sm text-text-primary font-medium">
                    Functional web platform, solid foundation, public launch.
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

      {/* Process */}
      <section id="process" className="relative py-24">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl -z-10 rounded-full opacity-50 pointer-events-none" />

        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-white">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {[
              {
                num: "01",
                title: "Scope & Fix Price",
                desc: "We get on a call. You tell me what you need. I tell you what to cut. We agree on a fixed scope and a fixed price. 50% upfront.",
              },
              {
                num: "02",
                title: "Build & Update",
                desc: "I go dark and build. You get a progress video every Friday. No endless meetings. Just shipping.",
              },
              {
                num: "03",
                title: "Launch & Handover",
                desc: "I deploy the app. I transfer the code repo and accounts to you. You own everything. 50% payment on delivery.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative p-8 bg-surface/30 backdrop-blur-sm border border-border/50 rounded-2xl hover:bg-surface/60 transition-colors group"
              >
                <div className="text-7xl font-black text-surface-highlight absolute -top-8 -right-4 select-none opacity-50 group-hover:text-surface-highlight/80 transition-colors">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white relative z-10">
                  {step.title}
                </h3>
                <p className="text-text-secondary relative z-10 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="text-center py-12">
        <h2 className="text-2xl font-bold mb-12 text-white">
          The &quot;Boring&quot; Tech Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-4 text-text-primary text-sm font-medium">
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
              className=" grayscale opacity-80"
            />
            TypeScript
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
          I use standard, reliable tools. This means any developer can take over
          after me. No lock-in.
        </p>
      </section>

      {/* Final CTA */}
      <section
        id="contact"
        className="py-32 relative overflow-hidden rounded-[3rem] bg-gradient-to-b from-surface to-black border border-border text-center mx-auto max-w-5xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-bold mb-10 text-white tracking-tighter leading-tight">
            Stop overthinking. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Ship something real.
            </span>
          </h2>
          <p className="text-xl text-text-secondary mb-12">
            You are losing momentum every day you wait. Let&apos;s put something
            real in front of users this month.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://calendly.com/major101x/15-minute-intro-call"
              className="inline-block bg-white text-black px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 duration-200"
            >
              Book 15-min Intro Call
            </a>
          </div>

          <p className="mt-12 text-sm text-text-secondary">
            Or email me at{" "}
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
