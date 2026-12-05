"use client";

import React, { useState, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowUpRight, RotateCcw } from "lucide-react";
import { projects } from "@/data/projects";

interface CategoryOption {
  id: string;
  label: string;
  shortLabel: string;
}

const CATEGORIES: CategoryOption[] = [
  { id: "ALL WORK", label: "All Projects", shortLabel: "All Work" },
  { id: "WEB APP", label: "Web Applications", shortLabel: "Web Apps" },
  { id: "MOBILE APP", label: "Mobile Applications", shortLabel: "Mobile Apps" },
  { id: "SAAS", label: "SaaS Platforms", shortLabel: "SaaS" },
  { id: "AI", label: "AI & Smart Systems", shortLabel: "AI / ML" },
];

const matchesCategory = (project: (typeof projects)[0], categoryId: string) => {
  if (categoryId === "ALL WORK") return true;

  const tagsLower = project.tags.map((t) => t.toLowerCase());
  const techLower = (project.technologies || []).map((t) => t.toLowerCase());

  if (categoryId === "WEB APP") {
    const isMobileExclusive =
      tagsLower.includes("mobile app") && !tagsLower.includes("web app");
    if (isMobileExclusive) return false;
    return (
      tagsLower.some((t) =>
        ["web app", "sports platform", "league management"].includes(t)
      ) ||
      techLower.some(
        (t) =>
          t === "next.js" ||
          (t === "react" && !techLower.includes("react native"))
      )
    );
  }

  if (categoryId === "MOBILE APP") {
    return (
      tagsLower.some((t) => t.includes("mobile") || t === "game") ||
      techLower.some(
        (t) => t.includes("react native") || t.includes("mobile")
      )
    );
  }

  if (categoryId === "SAAS") {
    return (
      tagsLower.some((t) =>
        [
          "saas",
          "agency management",
          "career tools",
          "resume builder",
        ].includes(t)
      ) || (project.description || "").toLowerCase().includes("saas")
    );
  }

  if (categoryId === "AI") {
    return (
      tagsLower.some(
        (t) =>
          t === "ai" ||
          t.startsWith("ai ") ||
          t.endsWith(" ai") ||
          t.includes("ai integration") ||
          t.includes("artificial intelligence")
      ) ||
      techLower.some(
        (t) =>
          t.toLowerCase().includes("ai image") ||
          t.toLowerCase().includes("ai recognition") ||
          t.toLowerCase().includes("ai integration")
      ) ||
      (project.description || "").toLowerCase().includes("ai species")
    );
  }

  return false;
};

const matchesSearch = (project: (typeof projects)[0], query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const searchableFields = [
    project.title,
    project.description,
    project.fullDescription || "",
    project.theProblem || "",
    project.whatWeDid || "",
    project.theResult || "",
    project.client || "",
    project.year || "",
    ...project.tags,
    ...(project.technologies || []),
  ].map((s) => s.toLowerCase());

  return searchableFields.some((field) => field.includes(q));
};

export default function ProjectsContent() {
  const [activeCategory, setActiveCategory] = useState("ALL WORK");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Dynamic category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    CATEGORIES.forEach((cat) => {
      counts[cat.id] = projects.filter((p) =>
        matchesCategory(p, cat.id)
      ).length;
    });
    return counts;
  }, []);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      return (
        matchesCategory(project, activeCategory) &&
        matchesSearch(project, searchQuery)
      );
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryObj = useMemo(() => {
    return (
      CATEGORIES.find((cat) => cat.id === activeCategory) || CATEGORIES[0]
    );
  }, [activeCategory]);

  const resetAllFilters = () => {
    setActiveCategory("ALL WORK");
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  const hasActiveFilters =
    activeCategory !== "ALL WORK" || searchQuery.trim().length > 0;

  return (
    <section
      data-theme="light"
      className="pt-32 sm:pt-36 pb-24 md:pb-28 bg-[#EEF1F7] text-[#111827] flex-grow min-h-[70vh]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Top Editorial Header */}
        <div className="mb-10 sm:mb-12">
          <h1 className="text-5xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight uppercase leading-[0.95] mb-4 text-[#111827]">
            OUR WORK.
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-[#475569] max-w-xl font-normal leading-relaxed">
            Platforms, apps and brands we have designed and built — for sports associations, nonprofits, agencies and product teams.
          </p>
        </div>

        {/* Sleek Filter Tabs & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#111827]/10">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[#2A3490] text-white shadow-sm"
                      : "bg-white hover:bg-white text-[#111827]/75 hover:text-[#2A3490] border border-[#111827]/12 hover:border-[#2A3490]/35"
                  }`}
                >
                  <span>{cat.shortLabel}</span>
                  <span
                    className={`text-[10px] font-mono font-bold transition-colors ${
                      isSelected
                        ? "text-white/80"
                        : "text-[#111827]/45 group-hover:text-[#2A3490]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Minimalist Search Bar */}
          <div className="relative w-full lg:w-72 sm:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#111827]/40 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full h-10 pl-10 pr-9 rounded-full bg-white border border-[#111827]/12 focus:border-[#2A3490] text-[#111827] placeholder-[#111827]/40 text-xs sm:text-sm font-medium outline-none transition-all focus:ring-2 focus:ring-[#2A3490]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#111827]/60 hover:text-[#111827] hover:bg-[#111827]/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="py-16 md:py-20 px-6 text-center max-w-xl mx-auto bg-white border border-[#111827]/10 rounded-3xl shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#EEF1F7] border border-[#2A3490]/15 flex items-center justify-center mx-auto mb-5 text-[#2A3490]">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-extrabold uppercase tracking-tight mb-2 text-[#111827]">
              No Projects Found
            </h3>
            <p className="text-[#475569] text-sm md:text-base leading-relaxed mb-6">
              {searchQuery ? (
                <>
                  We couldn&apos;t find any projects matching &ldquo;
                  <span className="text-[#111827] font-semibold">
                    {searchQuery}
                  </span>
                  &rdquo; in{" "}
                  <span className="text-[#111827] font-semibold">
                    {activeCategoryObj.label}
                  </span>
                  .
                </>
              ) : (
                <>
                  There are currently no projects in the{" "}
                  <span className="text-[#111827] font-semibold">
                    {activeCategoryObj.label}
                  </span>{" "}
                  category.
                </>
              )}
            </p>

            <button
              type="button"
              onClick={resetAllFilters}
              className="px-6 py-2.5 rounded-full bg-[#2A3490] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1E2670] transition-all cursor-pointer shadow-sm inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </motion.div>
        ) : (
          /* Editorial Card Grid (First item spans full width when unfiltered) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isFeaturedLead = index === 0 && !hasActiveFilters;
                const categoryEyebrow = `${project.tags[0] || "Project"}${
                  project.year ? ` · ${project.year}` : ""
                }`;
                const techSummary = (project.technologies || [])
                  .slice(0, 3)
                  .join(" · ");

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={isFeaturedLead ? "md:col-span-2" : ""}
                  >
                    {isFeaturedLead ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group block rounded-3xl bg-white border border-[#111827]/10 p-4 sm:p-5 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-[#2A3490]/25"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                          {/* Left Showcase Image */}
                          <div className="lg:col-span-7 relative aspect-video overflow-hidden rounded-2xl bg-[#E8ECF4]">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              priority
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>

                          {/* Right Editorial Details */}
                          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:pr-2">
                            <div>
                              <div className="flex items-center justify-between gap-4">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#2A3490]">
                                  {categoryEyebrow}
                                </span>
                                <div className="w-9 h-9 rounded-full border border-[#111827]/12 flex items-center justify-center shrink-0 text-[#111827]/65 group-hover:bg-[#2A3490] group-hover:text-white group-hover:border-[#2A3490] transition-all">
                                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                              </div>

                              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] group-hover:text-[#2A3490] transition-colors mt-3 mb-3">
                                {project.title}
                              </h2>
                              <p className="text-sm text-[#475569] leading-relaxed">
                                {project.description}
                              </p>
                            </div>

                            {techSummary && (
                              <div className="pt-4 mt-8 border-t border-[#111827]/10">
                                <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                                  {techSummary}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    ) : (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group h-full flex flex-col justify-between rounded-3xl bg-white border border-[#111827]/10 p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#2A3490]/25"
                      >
                        <div>
                          {/* Clean Top Image */}
                          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#E8ECF4] mb-5">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 45vw"
                              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>

                          {/* Card Header & Content */}
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#2A3490]">
                              {categoryEyebrow}
                            </span>
                            <div className="w-8 h-8 rounded-full border border-[#111827]/12 flex items-center justify-center shrink-0 text-[#111827]/65 group-hover:bg-[#2A3490] group-hover:text-white group-hover:border-[#2A3490] transition-all">
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </div>

                          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111827] group-hover:text-[#2A3490] transition-colors mb-2">
                            {project.title}
                          </h2>

                          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2 mb-5">
                            {project.description}
                          </p>
                        </div>

                        {techSummary && (
                          <div className="pt-3.5 mt-auto border-t border-[#111827]/10">
                            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                              {techSummary}
                            </p>
                          </div>
                        )}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
