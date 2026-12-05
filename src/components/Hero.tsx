"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
} from "react-icons/si";
import heroImage from "../../public/hero_image.png";

const floatingTechStack = [
  {
    name: "Next.js",
    icon: SiNextdotjs,
    iconClass: "text-[#111827]",
    positionClass: "-top-[5%] left-[18%] md:left-[20%]",
    duration: 4.3,
    delay: 0,
  },
  {
    name: "React",
    icon: SiReact,
    iconClass: "text-[#0284C7]",
    positionClass: "top-[9%] left-[27%] md:left-[29%]",
    duration: 4.8,
    delay: 0.3,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    iconClass: "text-[#2563EB]",
    positionClass: "-top-[11%] left-[39%] md:left-[40%]",
    duration: 4.5,
    delay: 0.6,
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    iconClass: "text-[#16A34A]",
    positionClass: "-top-[8%] right-[16%] md:right-[17%]",
    duration: 4.9,
    delay: 0.2,
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    iconClass: "text-[#336791]",
    positionClass: "top-[7%] right-[2%] md:right-[3%]",
    duration: 4.4,
    delay: 0.5,
  },
];

const services = [
  "Web Development",
  "Mobile App Development",
  "Graphic & Brand Design",
  "School Management Software",
  "Business & Consultancy Systems",
  "Maintenance & Support",
];

function FourPointStar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-4 h-4 text-white shrink-0"
      fill="currentColor"
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      data-theme="light"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#EEF1F7] text-[#111827] pt-16 sm:pt-20 selection:bg-[#2A3490] selection:text-white"
    >
      {/* Clean Architectural Grid on Solid Bluish-Grey Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(42, 52, 144, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(42, 52, 144, 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Main Editorial Content + Hero Image Centered Vertically Together */}
      <div className="relative z-10 flex-1 flex items-center py-8 lg:py-10">
        <div className="max-w-7xl w-full mx-auto px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
            {/* Left Column: Editorial Copy */}
            <div className="w-full min-w-0 relative z-20">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2A3490]/15 bg-white/80 backdrop-blur-sm px-4 py-1.5 mb-6 shadow-2xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2A3490]" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#2A3490]">
                  Software Studio · Butwal, Nepal
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-[10.2vw] sm:text-6xl md:text-7xl lg:text-[3.5rem] xl:text-[4.45rem] font-black tracking-tighter uppercase leading-[0.92] text-[#111827]"
              >
                <span className="block whitespace-nowrap">
                  BUILT <span className="text-[#2A3490]">AROUND</span>
                </span>
                <span className="block whitespace-nowrap">YOUR BUSINESS.</span>
              </motion.h1>

              {/* Description & CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 sm:mt-8 pt-6 sm:pt-7 border-t border-[#2A3490]/15 flex flex-col gap-6 max-w-xl"
              >
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
                  We build <span className="text-[#111827] font-semibold">websites, mobile apps, brand visuals</span> and custom
                  management software for schools, consultancies and growing businesses — designed around how your team already works.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#2A3490] hover:bg-[#1E2670] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 shadow-sm"
                  >
                    Start Your Project
                  </Link>

                  <a
                    href="#services"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2A3490]/25 bg-white hover:border-[#2A3490] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#111827] hover:text-[#2A3490] transition-colors duration-200"
                  >
                    <span>See What We Build</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Developer Image with Ground Shadows & Floating Pills */}
            <div className="w-full min-w-0 flex flex-col items-center lg:items-end">
              {/* Mobile-only compact floating pills above the developer */}
              <div
                aria-hidden="true"
                className="flex sm:hidden flex-wrap justify-center gap-2 mb-4"
              >
                {floatingTechStack.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={`mobile-${tech.name}`}
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: tech.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: tech.delay,
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2A3490]/15 bg-white/95 backdrop-blur-md px-3 py-1.5 shadow-[0_10px_24px_-8px_rgba(42,52,144,0.2)]"
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${tech.iconClass}`} />
                      <span className="text-[11px] font-bold tracking-tight text-[#111827] whitespace-nowrap">
                        {tech.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full sm:w-[92%] md:w-[82%] lg:w-[114%] xl:w-[118%] max-w-[720px] lg:-ml-[10%] aspect-[3/2] pointer-events-none select-none z-0"
              >
                {/* Floating Tech Stack Pills cleanly around the upper arc & developer */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 z-20 pointer-events-none"
                >
                  {floatingTechStack.map((tech) => {
                    const Icon = tech.icon;
                    return (
                      <motion.div
                        key={tech.name}
                        animate={{ y: [0, -7, 0] }}
                        transition={{
                          duration: tech.duration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: tech.delay,
                        }}
                        className={`absolute ${tech.positionClass} inline-flex items-center gap-2 rounded-full border border-[#2A3490]/15 bg-white/95 backdrop-blur-md px-3 py-1.5 xl:px-3.5 xl:py-2 shadow-[0_12px_28px_-10px_rgba(42,52,144,0.22)]`}
                      >
                        <Icon className={`w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 ${tech.iconClass}`} />
                        <span className="text-[11px] xl:text-xs font-bold tracking-tight text-[#111827] whitespace-nowrap">
                          {tech.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Ground Shadows under desk legs, shoes & chair casters */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                >
                  {/* Broad ambient floor cast shadow */}
                  <div className="absolute left-[17%] right-[13%] -bottom-[1%] h-[12%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.22)_0%,rgba(42,52,144,0.09)_50%,transparent_76%)] blur-xl -rotate-2" />
                  {/* Chair casters & shoes contact shadow */}
                  <div className="absolute left-[35%] w-[43%] -bottom-[2%] h-[6.5%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.38)_0%,rgba(15,23,42,0.14)_52%,transparent_80%)] blur-md" />
                  {/* Front-left & back-left desk leg contact shadow */}
                  <div className="absolute left-[18%] w-[18%] bottom-[3.5%] h-[5.5%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.28)_0%,rgba(15,23,42,0.10)_55%,transparent_80%)] blur-md -rotate-6" />
                  {/* Back-right desk leg contact shadow */}
                  <div className="absolute right-[14%] w-[12%] bottom-[10%] h-[4%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.22)_0%,transparent_78%)] blur-sm" />
                </div>

                <Image
                  src={heroImage}
                  alt="Sutantra Technologies engineer coding custom software"
                  priority
                  className="relative z-10 w-full h-full object-contain object-center block"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Services Marquee Strip */}
      <div className="relative z-10 w-full bg-[#2A3490] text-white border-t border-[#1D256E] overflow-hidden">
        <div
          className="w-full overflow-hidden py-4"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div className="flex w-max items-center animate-marquee-x hover:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex items-center shrink-0"
              >
                {services.map((service) => (
                  <React.Fragment key={`${dup}-${service}`}>
                    <span className="text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap px-6 sm:px-8">
                      {service}
                    </span>
                    <FourPointStar />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
