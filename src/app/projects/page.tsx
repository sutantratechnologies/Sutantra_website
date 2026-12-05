import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import ProjectsContent from "@/components/ProjectsContent";

export const metadata = {
  title: "Our Work | SUTANTRA TECHNOLOGIES",
  description: "Browse our portfolio of digital products and web applications.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#EEF1F7] text-[#111827] flex flex-col font-telegraf selection:bg-[#2A3490] selection:text-white">
      <Navbar />
      <ProjectsContent />
      <CtaBanner />
      <Footer />
    </main>
  );
}
