"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import hero01 from "../../public/hero_01.png";

interface PhaseData {
  id: string;
  category: string;
  title: string;
  lead: string;
  details: string;
  deliverables: string[];
  teamInvolved: string;
}

const PHASES: PhaseData[] = [
  {
    id: "01",
    category: "FOUNDATION & ALIGNMENT",
    title: "Discovery and System Architecture",
    lead: "We analyze how your school, consultancy or enterprise actually operates before a single line of code is written.",
    details:
      "Our senior engineers audit your existing workflows, legacy paper forms, spreadsheets, and databases. We define the full technical roadmap, data schemas, API specifications, and budget milestones upfront to guarantee zero scope drift.",
    deliverables: ["Technical Architecture Specification", "Database Schema & Entity Map", "Fixed Timeline & Sprint Plan"],
    teamInvolved: "Lead Architect · Solutions Engineer · Product Strategist",
  },
  {
    id: "02",
    category: "INTERFACE & PROTOTYPING",
    title: "Clickable Prototypes and Design Tokens",
    lead: "Ideas transform into interactive, clickable prototypes you test and approve early — including complete brand design.",
    details:
      "We build your typography scales, color palettes, and component library in Figma first. Every critical user journey (admissions flow, admin ledger, student portal, checkout) is tested on mobile and desktop before front-end engineering begins.",
    deliverables: ["Interactive High-Fidelity Prototype", "Production Figma Design System", "User Journey & UX Wireframes"],
    teamInvolved: "UI/UX Designer · Creative Director · Frontend Architect",
  },
  {
    id: "03",
    category: "ENGINEERING & SPRINTS",
    title: "Modular Software Engineering",
    lead: "Clean, modular code delivered in bi-weekly reviewable sprints with direct senior developer communication.",
    details:
      "Next.js 16 web applications, cross-platform React Native mobile platforms, and bespoke ERP backends built with clean architecture, strict TypeScript types, automated unit tests, and secure role-based access control.",
    deliverables: ["Weekly Staging Environments", "Production-Ready Source Code", "Automated CI/CD Pipeline"],
    teamInvolved: "Senior Fullstack Engineers · Mobile Specialists · Database Architect",
  },
  {
    id: "04",
    category: "QUALITY & SECURITY",
    title: "Rigorous QA and Stress Testing",
    lead: "Every feature is validated on real devices, patchy connections, and simulated high-concurrency traffic.",
    details:
      "We perform cross-browser verification, database query profiling, automated regression testing, security permission audits, and edge-case simulation to guarantee lightning-fast load times and uncompromised stability under load.",
    deliverables: ["Security Audit Report", "Performance Optimization Benchmarks", "Cross-Device QA Sign-off"],
    teamInvolved: "QA Engineers · Security Specialist · Lead Developer",
  },
  {
    id: "05",
    category: "DEPLOYMENT & HANDOVER",
    title: "Zero-Downtime Launch and Data Migration",
    lead: "A smooth, zero-surprise production release — with your historical records and user accounts securely carried over.",
    details:
      "We manage server provisioning, domain DNS cutover, automated database migration, and hands-on staff training sessions. We remain on live stand-by during launch day to ensure zero operational interruptions.",
    deliverables: ["Live Production Deployment", "Historical Data Migration Verified", "Admin & Staff Handover Training"],
    teamInvolved: "DevOps Engineer · Lead Architect · Client Success Manager",
  },
  {
    id: "06",
    category: "SCALE & STEWARDSHIP",
    title: "Ongoing Support, Monitoring and Evolution",
    lead: "We remain your dedicated long-term software partner as user numbers, admissions, and transaction volumes scale.",
    details:
      "Continuous 24/7 uptime monitoring, automated off-site daily backups, security patch releases, performance tuning, and planned feature sprints as your business requirements expand over time.",
    deliverables: ["Guaranteed SLA Response Times", "Daily Automated Cloud Backups", "Quarterly Roadmap Iterations"],
    teamInvolved: "DevOps Engineer · Support Team · Senior Engineers",
  },
];

export default function ProcessSection() {
  const [activePhase, setActivePhase] = useState(0);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Track active phase on natural scroll using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActivePhase(index);
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    phaseRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToPhase = (index: number) => {
    setActivePhase(index);
    const targetEl = phaseRefs.current[index];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="process"
      data-theme="light"
      className="py-24 sm:py-28 md:py-32 bg-[#EEF1F7] text-[#111827] border-t border-[#2A3490]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2A3490]" />
            <span className="text-xs font-bold tracking-widest uppercase text-slate-500 font-mono">
              Engineering Architecture & Delivery
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#0F172A] uppercase leading-[1.02]">
            HOW WE BUILD <br />
            <span className="text-[#2A3490]">AND DELIVER SOFTWARE.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A structured, transparent lifecycle engineered to eliminate ambiguity, ship working software early, and ensure every system is built to last.
          </p>
        </div>

        {/* 2-COLUMN SPLIT SCREEN (Left Sticky Diagram + Right Editorial Narrative) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Vertical Sticky Architectural Visual (hero_01.png) */}
          <div className="w-full lg:col-span-5 lg:sticky lg:top-28 z-20">
            <div className="relative rounded-3xl border border-[#2A3490]/15 bg-[#ECEFF8] shadow-xl overflow-hidden aspect-[4/5] flex items-center justify-center">
              {/* Top Minimal Eyebrow Pill */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2A3490]/15 bg-white/85 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#2A3490] shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A3490]" />
                  Delivery Roadmap
                </span>
                <span className="rounded-full border border-[#2A3490]/15 bg-white/85 backdrop-blur-md px-3 py-1.5 text-[10px] font-mono font-bold text-[#2A3490] shadow-2xs">
                  {Math.round(((activePhase + 1) / PHASES.length) * 100)}%
                </span>
              </div>

              {/* Vertically Framed Architectural 3D Image */}
              <Image
                src={hero01}
                alt="Modular software engineering architecture"
                className="w-[195%] max-w-none h-auto object-contain select-none pointer-events-none"
              />

              {/* Compact Interactive Phase Progress Overlay */}
              <div className="absolute bottom-4 inset-x-4 z-20 rounded-2xl border border-[#2A3490]/15 bg-white/90 backdrop-blur-md p-4 shadow-md">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2A3490]">
                    Phase 0{activePhase + 1} of 0{PHASES.length}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#2A3490] hover:text-[#111827] transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>

                <p className="text-xs sm:text-sm font-bold text-[#111827] truncate mb-3">
                  {PHASES[activePhase].title}
                </p>

                {/* Clickable Step Indicators */}
                <div className="grid grid-cols-6 gap-1.5">
                  {PHASES.map((phase, idx) => {
                    const isActive = idx === activePhase;
                    const isCompleted = idx < activePhase;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        onClick={() => scrollToPhase(idx)}
                        aria-label={`Jump to Phase ${phase.id}: ${phase.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "bg-[#2A3490]"
                            : isCompleted
                            ? "bg-[#2A3490]/45 hover:bg-[#2A3490]/75"
                            : "bg-[#2A3490]/15 hover:bg-[#2A3490]/40"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Narrative (Takes full width on mobile/tablet) */}
          <div className="w-full lg:col-span-7 space-y-20 lg:space-y-28">
            {PHASES.map((phase, index) => {
              const isActive = index === activePhase;
              return (
                <div
                  key={phase.id}
                  data-index={index}
                  ref={(el) => {
                    phaseRefs.current[index] = el;
                  }}
                  className={`scroll-mt-36 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-85 hover:opacity-100"
                  } ${
                    index === PHASES.length - 1
                      ? "lg:min-h-[435px] lg:flex lg:flex-col lg:justify-between"
                      : ""
                  }`}
                >
                  <div>
                    {/* Category Eyebrow Tag */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`text-xs font-mono font-bold tracking-widest uppercase transition-colors duration-300 ${
                        isActive ? "text-[#2A3490]" : "text-slate-400"
                      }`}
                    >
                      Phase {phase.id} — {phase.category}
                    </span>
                  </div>

                  {/* Main Phase Title */}
                  <h3
                    className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.08] mb-5 transition-colors duration-300 ${
                      isActive ? "text-[#2A3490]" : "text-[#0F172A]"
                    }`}
                  >
                    {phase.title}
                  </h3>

                  {/* Lead Summary Paragraph */}
                  <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed mb-6">
                    {phase.lead}
                  </p>

                  {/* Indented Callout Note with Vertical Bar (Exactly like reference image) */}
                  <div className="border-l-2 border-slate-300 pl-5 mb-8">
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      {phase.details}
                    </p>
                  </div>
                  </div>

                  {/* Deliverables Checklist Chips */}
                  <div className="pt-4 border-t border-[#2A3490]/15">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2A3490] block mb-3">
                      Phase Artifacts & Deliverables:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {phase.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 text-xs font-semibold text-white bg-[#2A3490] px-3.5 py-2.5 rounded-xl border border-white/10 shadow-xs hover:bg-[#1E2670] transition-colors"
                        >
<<<<<<< HEAD
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
=======
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2A3490] shrink-0" />
>>>>>>> 43a592e (refactor: replace svg logos with png and update site assets and components)
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hairline Divider between steps (as shown in reference) */}
                  {index < PHASES.length - 1 && (
                    <div className="border-t border-slate-200/80 mt-16 sm:mt-20" />
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}