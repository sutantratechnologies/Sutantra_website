import React from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return {};

  return {
    title: `${project.title} | SUTANTRA TECHNOLOGIES`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

function formatDisplayUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const currentIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);
  const project = projects[currentIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#EEF1F7] text-[#111827] flex flex-col font-telegraf selection:bg-[#2A3490] selection:text-white">
      <Navbar />

      {/* Top Case Study Section */}
      <section
        data-theme="light"
        className="relative overflow-hidden pt-28 sm:pt-36 pb-16 md:pb-20 bg-[#EEF1F7] text-[#111827]"
      >
        {/* Subtle studio glow matching the light editorial palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-[#2A3490]/[0.06] blur-3xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 lg:px-12">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/projects"
              className="group inline-flex items-center text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-[#64748B] hover:text-[#2A3490] transition-colors duration-200"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-2 transition-transform duration-200 group-hover:-translate-x-1" />
              Back to Projects
            </Link>
          </div>

          {/* Header Split: Left Editorial Title & Meta / Right Framed Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#111827]/10">
            <div className="lg:col-span-7">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#2A3490] block mb-3">
                {project.tags.slice(0, 2).join(" · ")}
                {project.year ? ` · ${project.year}` : ""}
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[0.98] text-[#111827] mb-5">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl mb-8">
                {project.description}
              </p>

              {/* Metadata Strip: Client / Shipped / Access */}
              <div className="flex flex-wrap items-start gap-x-10 gap-y-4 pt-2">
                {project.client && (
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#64748B] block mb-1">
                      Client
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#111827]">
                      {project.client}
                    </span>
                  </div>
                )}

                {project.year && (
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#64748B] block mb-1">
                      Shipped
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#111827]">
                      {project.year}
                    </span>
                  </div>
                )}

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#64748B] block mb-1">
                    Access
                  </span>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2A3490] hover:text-[#111827] transition-colors"
                    >
                      <span>{formatDisplayUrl(project.link)}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ) : (
                    <span className="text-xs sm:text-sm font-bold text-[#111827]">
                      Private Platform
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Preview Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white p-2 sm:p-2.5 border border-[#111827]/10 shadow-sm">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#E8ECF4]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Main 2-Column Case Study Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-12 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* Overview */}
              <div>
                <h2 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#64748B] mb-3">
                  Overview
                </h2>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Challenge & Solution Side by Side */}
              {(project.theProblem || project.whatWeDid) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {project.theProblem && (
                    <div>
                      <h3 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#2A3490] mb-2.5">
                        The Challenge
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {project.theProblem}
                      </p>
                    </div>
                  )}

                  {project.whatWeDid && (
                    <div>
                      <h3 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#2A3490] mb-2.5">
                        The Solution
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {project.whatWeDid}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Impact Card with 3-Column Highlights */}
              {project.theResult && (
                <div className="rounded-2xl bg-white border border-[#111827]/10 p-6 sm:p-7 shadow-xs">
                  <h3 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#64748B] mb-3">
                    Impact
                  </h3>
                  <p className="text-sm sm:text-base text-[#111827] leading-relaxed font-medium">
                    {project.theResult}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#111827]/10 grid grid-cols-1 md:grid-cols-3 gap-5">
                      {project.highlights.map((item) => (
                        <div key={item.title}>
                          <div
                            className={`text-lg sm:text-xl font-extrabold tracking-tight ${
                              item.accent ? "text-[#2A3490]" : "text-[#111827]"
                            }`}
                          >
                            {item.title}
                          </div>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Sidebar: Tech Stack & Deliverables */}
            <div className="lg:col-span-5 space-y-5">
              {/* Tech Stack Card */}
              <div className="rounded-2xl bg-white border border-[#111827]/10 p-6 shadow-xs">
                <h3 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#64748B] mb-4">
                  Tech Stack
                </h3>
                <div className="divide-y divide-[#111827]/10">
                  {(project.techStack ||
                    project.technologies.map((tech) => ({
                      name: tech,
                      role: "STACK",
                    }))
                  ).map((item) => (
                    <div
                      key={item.name}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#111827]">
                        {item.name}
                      </span>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-[0.16em] text-[#2A3490]/80 shrink-0">
                        {item.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Card */}
              {project.deliverables && (
                <div className="rounded-2xl bg-white border border-[#111827]/10 p-6 shadow-xs">
                  <h3 className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#64748B] mb-3">
                    Deliverables
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {project.deliverables}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Inline Rounded CTA Card */}
          <div className="mt-14 rounded-2xl bg-white border border-[#111827]/10 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#111827] mb-1.5">
                Have a similar <span className="text-[#2A3490]">problem?</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Tell us how your team works today. We will tell you honestly what is worth building — and what is not.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2A3490] hover:bg-[#1E2670] text-white text-xs font-bold uppercase tracking-widest transition-colors duration-200 shadow-sm shrink-0 w-fit"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Next Project Strip */}
      <section
        data-theme="light"
        className="py-12 sm:py-16 bg-[#EEF1F7] text-[#111827] border-t border-[#111827]/10"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
            {/* Left Info */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-[10px] font-mono font-bold tracking-[0.18em] text-[#2A3490] uppercase mb-2">
                Next Project
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#111827] leading-[1.08] mb-2.5">
                {nextProject.title}
              </h2>
              <div className="text-[10px] font-mono font-semibold tracking-[0.14em] text-[#64748B] uppercase mb-6">
                {nextProject.tags.join(" · ")}
              </div>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] hover:text-[#2A3490] transition-colors uppercase tracking-widest border-b border-[#111827] hover:border-[#2A3490] pb-1 w-fit"
              >
                <span>View Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Right Framed Thumbnail */}
            <div className="lg:col-span-5">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block rounded-2xl bg-white p-2 border border-[#111827]/10 shadow-sm hover:shadow-md hover:border-[#2A3490]/25 transition-all"
              >
                <div className="aspect-video w-full relative overflow-hidden rounded-xl bg-[#E8ECF4]">
                  <Image
                    src={nextProject.image}
                    alt={nextProject.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
