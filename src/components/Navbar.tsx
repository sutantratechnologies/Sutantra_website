"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let ticking = false;
    let lastScrollY = window.scrollY;

    const checkTheme = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY + 6) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY - 6) {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;

      const sections = document.querySelectorAll("section, footer");
      let currentSection: Element | null = null;
      const checkY = 50;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= checkY && rect.bottom >= checkY) {
          currentSection = section;
        }
      });

      if (currentSection) {
        const el = currentSection as HTMLElement;
        const classStr = el.className || "";
        const dataTheme = el.getAttribute("data-theme");

        // Robust detection for light sections (like ProcessSection, AboutSection, ServicesSection, etc.)
        const isLight =
          dataTheme === "light" ||
          classStr.includes("bg-white") ||
          classStr.includes("bg-[#FCFCFB]") ||
          classStr.includes("bg-[#fcfcfb]") ||
          classStr.includes("bg-[#F5F7FE]") ||
          classStr.includes("bg-[#F4F6FC]") ||
          classStr.includes("bg-[#EEF1F7]") ||
          classStr.includes("bg-[#E5E9F3]") ||
          classStr.includes("bg-slate-50") ||
          classStr.includes("text-[#0F172A]") ||
          classStr.includes("text-[#171717]") ||
          classStr.includes("text-[#111827]");

        setIsDarkTheme(!isLight);
      } else if (window.scrollY < 50) {
        setIsDarkTheme(false);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkTheme);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    checkTheme();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll while the full screen menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close menu on Escape key or when resizing to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navItems = [
    { label: "About", href: "/about", number: "01" },
    { label: "Services", href: "/services", number: "02" },
    { label: "Projects", href: "/projects", number: "03" },
    { label: "Careers", href: "/careers", number: "04" },
  ];

  // Custom smooth scroll to top when clicking logo
  const smoothScrollToTop = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      setIsOpen(false);
      return;
    }

    e.preventDefault();
    setIsOpen(false);
    window.history.pushState(null, "", "/");

    const startY = window.scrollY;
    if (startY === 0) return;

    const duration = 1200;
    const startTime = performance.now();

    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const step = (currentTime: number) => {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      window.scrollTo(0, startY * (1 - easeInOutCubic(progress)));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  // Active header theme: when menu is open it sits over #EEF1F7 (light), otherwise follows scrolled section
  const isDarkHeader = isOpen ? false : isDarkTheme;
  const showHeader = isVisible || isOpen;

  return (
    <>
      {/* HEADER BAR (Transparent with backdrop blur; hides on scroll down, reveals on scroll up) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          isOpen ? "bg-transparent" : "backdrop-blur-md bg-transparent"
        } ${
          showHeader ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:px-10 lg:px-12">
          {/* Logo Left */}
          <Link
            href="/"
            onClick={smoothScrollToTop}
            className="flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer relative z-50"
          >
            <Image
              src={isDarkHeader ? "/logo_light.png" : "/logo_dark.png"}
              alt="SUTANTRA TECHNOLOGIES Logo"
              width={180}
              height={40}
              className="h-8 md:h-9 w-auto object-contain"
              priority
              loading="eager"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative py-1 text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                    isDarkHeader
                      ? isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                      : isActive
                        ? "text-[#2A3490]"
                        : "text-[#111827]/75 hover:text-[#2A3490]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] w-full origin-left transition-transform duration-300 ease-out ${
                      isDarkHeader ? "bg-white" : "bg-[#2A3490]"
                    } ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Contact Us (Desktop) + Hamburger Menu (Mobile Only) */}
          <div className="flex items-center gap-3 sm:gap-4 relative z-50">
            {/* Desktop Contact CTA */}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                isDarkHeader
                  ? "bg-white text-[#2A3490] hover:bg-[#111827] hover:text-white"
                  : "bg-[#2A3490] text-white hover:bg-[#111827]"
              }`}
            >
              Contact Us
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden group flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-all duration-300 focus:outline-hidden ${
                isDarkHeader
                  ? "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                  : "border-black/20 bg-black/5 text-[#171717] hover:border-black/40 hover:bg-black/10"
              }`}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              <span className="text-[11px] font-extrabold uppercase tracking-widest pl-1">
                {isOpen ? "CLOSE" : "MENU"}
              </span>

              {/* Animated Hamburger / Close Icon */}
              <div className="w-5 h-5 flex items-center justify-center">
                {isOpen ? (
                  <svg className="w-5 h-5 transition-transform duration-300 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <div className="flex flex-col gap-1 w-4">
                    <span className="w-full h-[2px] bg-current rounded-full transition-all group-hover:w-full" />
                    <span className="w-3 h-[2px] bg-current rounded-full transition-all group-hover:w-full self-end" />
                  </div>
                )}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL SCREEN MENU DRAWER (Matches the site-wide #EEF1F7 palette) */}
      <div
        aria-hidden={!isOpen}
        className={`md:hidden fixed inset-0 z-40 h-dvh w-full bg-[#EEF1F7] text-[#111827] flex flex-col justify-between transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        {/* Subtle background ambient lighting */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-[#2A3490]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#2A3490]/5 blur-3xl pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar [&::-webkit-scrollbar]:hidden max-w-7xl mx-auto w-full px-6 pt-24 pb-8 flex flex-col justify-between gap-8">
          
          {/* Navigation Links + Project Inquiry */}
          <div className="flex flex-col gap-8 my-auto">
            
            {/* Primary Links */}
            <div className="flex flex-col space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2A3490] mb-1 block">
                {"// Navigation"}
              </span>

              {navItems.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    tabIndex={isOpen ? 0 : -1}
                    className={`group flex items-baseline gap-4 py-1 text-3xl sm:text-4xl font-black uppercase tracking-tight transition-colors w-fit ${
                      isActive
                        ? "text-[#2A3490]"
                        : "text-[#111827] hover:text-[#2A3490]"
                    }`}
                  >
                    <span className="text-sm font-mono font-bold text-[#2A3490] group-hover:text-[#111827] transition-colors">
                      {item.number}
                    </span>
                    <span className="relative">
                      {item.label}
                      <span
                        className={`absolute left-0 -bottom-1 w-full h-[3px] bg-[#2A3490] origin-left transition-transform duration-300 ease-out ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Project Inquiry Box */}
            <div className="p-5 sm:p-6 rounded-3xl border border-[#2A3490]/15 bg-white shadow-sm">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2A3490] block mb-1.5">
                Have a Project in Mind?
              </span>
              <h4 className="text-base sm:text-lg font-bold text-[#111827] mb-1.5">
                Let’s build something remarkable together.
              </h4>
              <p className="text-xs text-[#111827]/70 leading-relaxed mb-4">
                We build custom web platforms, mobile apps, and enterprise management software tailored to your goals.
              </p>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#2A3490] hover:bg-[#111827] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-[#2A3490]/20"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          {/* Footer Contact Info Strip */}
          <div className="pt-5 border-t border-[#2A3490]/15 flex flex-col gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="tel:+9779867139612"
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center gap-2 text-[#111827]/80 hover:text-[#2A3490] transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#2A3490]" />
                <span>+977-9867139612</span>
              </a>

              <a
                href="mailto:info@sutantratechnology.com"
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center gap-2 text-[#111827]/80 hover:text-[#2A3490] transition-colors font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-[#2A3490]" />
                <span>info@sutantratechnology.com</span>
              </a>

              <span className="flex items-center gap-2 text-[#111827]/60">
                <MapPin className="w-3.5 h-3.5 text-[#2A3490]" />
                <span>Butwal, Lumbini Province, Nepal</span>
              </span>
            </div>

            <span className="text-[11px] font-mono text-[#111827]/50">
              Sutantra Technologies © 2026
            </span>
          </div>

        </div>
      </div>
    </>
  );
}
