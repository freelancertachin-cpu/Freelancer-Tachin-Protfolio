import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X as XIcon, ExternalLink, ArrowLeft, ArrowRight, Check, Code, Cpu } from "lucide-react";
import { Project } from "../data";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  project: Project | null;
  onClose: () => void;
  t: any;
  lang: "en" | "bn";
}

// English details database for rich content
const PROJECTS_DETAILS_EN: Record<string, { longDesc: string; features: string[] }> = {
  "tachin-ai": {
    longDesc: "Tachin AI is a flagship automation platform designed to deploy self-hosted intelligence on client workflows. Built to bridge advanced natural language models with routine database triggers, it completely re-imagines how business automation operates without third-party reliance.",
    features: [
      "Proprietary natural language comprehension engines",
      "Robust automation hooks for workspace triggers",
      "Custom business intelligence reporting dashboard",
      "Live performance analytics stream via WebSockets"
    ]
  },
  "vintorex-shop": {
    longDesc: "VintoreX Shop.bd is a high-performance fashion and lifestyle storefront integrated with local fulfillment platforms. Its interface combines immersive visual storytelling with a micro-conversion engine, reducing checkout abandonment while offering a stunning design presentation.",
    features: [
      "Slick catalogs optimized for mobile-first scrolling",
      "Frictionless order confirmation pathways",
      "Instant loading and highly performant layouts",
      "In-app dynamic support box with WhatsApp routing"
    ]
  },
  "vintoxbd": {
    longDesc: "Vintoxbd establishes a modern lifestyle footprint using an interactive social commerce loop. Moving away from standard sterile grid lists, it treats products as interactive visual narratives that integrate with the customer's social ecosystem and style choices.",
    features: [
      "Custom typography guidelines and branding assets",
      "Immersive lookbooks with integrated user feeds",
      "Compelling product narratives built for social shareability",
      "Organic growth loops using brand identity kits"
    ]
  },
  "vintorex-resell": {
    longDesc: "Vintorex Resell is an advanced peer-to-peer reselling and logistics hub designed for premium limited-edition collections. The system focuses heavily on building instant trust via authentic brand badges, transparent auction mechanics, and lightning-fast item lookups.",
    features: [
      "Dynamic auction boards with responsive user comments",
      "Curator-vetted authentic merchandise tags",
      "Secure peer-to-peer verification checks",
      "Advanced notifications for price drop triggers"
    ]
  }
};

// Bengali details translations for rich content
const PROJECTS_DETAILS_BN: Record<string, { longDesc: string; features: string[] }> = {
  "tachin-ai": {
    longDesc: "তাছিন এআই হলো একটি ফ্ল্যাগশিপ অটোমেশন প্ল্যাটফর্ম যা ক্লায়েন্টদের কাজের গতি বাড়াতে নিজস্ব সার্ভারে কৃত্রিম বুদ্ধিমত্তা চালনা করে। এটি থার্ড-পার্টি টুলের ওপর নির্ভরতা ছাড়াই স্বয়ংক্রিয় কাজের ধারা তৈরি করতে সক্ষম।",
    features: [
      "স্বত্বাধিকারী প্রাকৃতিক ভাষা প্রক্রিয়াকরণ (NLP) ইঞ্জিন",
      "ওয়ার্কস্পেস ট্রিগারের জন্য শক্তিশালী অটোমেশন হুকস",
      "কাস্টম বিজনেস ইন্টেলিজেন্স রিপোর্টিং ড্যাশবোর্ড",
      "ওয়েবসকেটের মাধ্যমে রিয়েল-টাইম পারফরম্যান্স অ্যানালিটিক্স"
    ]
  },
  "vintorex-shop": {
    longDesc: "ভিন্টোরেক্স শপ হলো একটি অতি-আধুনিক ফ্যাশন ও লাইফস্টাইল অনলাইন স্টোর, যা স্থানীয় ফালফিল্মেন্ট প্ল্যাটফর্মের সাথে যুক্ত। এর আকর্ষণীয় ইউজার ইন্টারফেস ও দ্রুতগতির চেকআউট কনভার্সন রেট বাড়াতে দারুণ সাহায্য করে।",
    features: [
      "মোবাইলে সহজে স্ক্রল করার উপযোগী ক্যাটালগ",
      "সহজ ও দ্রুত পেমেন্ট ও অর্ডার কনফার্মেশন প্রসেস",
      "বিদ্যুৎ গতিতে লোড হওয়া চমৎকার সব লেআউট",
      "সরাসরি হোয়াটসঅ্যাপ মেসেজ পাঠানোর কুইক সাপোর্ট বক্স"
    ]
  },
  "vintoxbd": {
    longDesc: "ভিন্টক্স বিডি হলো একটি আধুনিক লাইফস্টাইল ও মার্চেন্ডাইজ ব্র্যান্ড যা সাধারণ গ্রিড ক্যাটালগের বাইরে গিয়ে প্রতিটি প্রোডাক্টকে আকর্ষণীয় সোশ্যাল স্টোরিটেলিং লেআউটে উপস্থাপন করে।",
    features: [
      "কাস্টম টাইপোগ্রাফি ও প্রিমিয়াম ব্র্যান্ডিং অ্যাসেট",
      "সোশ্যাল ফিড যুক্ত আকর্ষণীয় লাইভ লুকবুক",
      "শেয়ার করার উপযোগী চমৎকার সব প্রোডাক্ট রিভিউ কার্ড",
      "ব্র্যান্ড আইডেন্টিটি কিট দিয়ে অর্গানিক রিচ বাড়ানোর উপায়"
    ]
  },
  "vintorex-resell": {
    longDesc: "ভিন্টোরেক্স রিসেল হলো একটি অতি-স্বচ্ছ পিয়ার-টু-পিয়ার রিসেলিং এবং লজিস্টিকস প্ল্যাটফর্ম। লাইভ বিডিং, সিকিউর ডিলস এবং কাস্টম রিসেলিং টুলের সাহায্যে এটি ক্রেতা ও বিক্রেতার মাঝে বিশ্বস্ততা নিশ্চিত করে।",
    features: [
      "লাইভ বিড বোর্ড ও দ্রুত গ্রাহক মতামত জানানোর সুবিধা",
      "বিশেষজ্ঞদের দিয়ে যাচাইকৃত নিখাদ প্রজেক্ট ট্যাগস",
      "অত্যন্ত নিরাপদ পিয়ার-টু-পিয়ার ভেরিফিকেশন সিস্টেম",
      "প্রাইস ড্রপ ও কাস্টম ডিসকাউন্টের জন্য নোটিফিকেশন"
    ]
  }
};

export default function ProjectDetailsModal({
  isOpen,
  project,
  onClose,
  t,
  lang,
}: ProjectDetailsModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  // Reset active gallery image when project changes
  useEffect(() => {
    setActiveIdx(0);
  }, [project]);

  // Prevent background scrolling when modal is open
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

  if (!isOpen || !project) return null;

  // Compile galleries and detailed strings
  const gallery = project.gallery || [project.image];
  const techStack = project.techStack || [];
  
  const contentSource = lang === "bn" ? PROJECTS_DETAILS_BN : PROJECTS_DETAILS_EN;
  const projectDetails = contentSource[project.id] || {
    longDesc: project.longDescription || project.description,
    features: project.features || [],
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
          className="relative max-w-4xl w-full bg-[#0b0414] border border-purple-500/20 rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/10 z-10 my-8 flex flex-col focus:outline-none"
        >
          {/* Top Header Row with close icon */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-purple-950/30">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">
                {project.tagline}
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 hover:text-white cursor-pointer transition-all hover:scale-105 active:scale-95"
              title={t.projects_close}
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Interactive Content Area - Scrollable */}
          <div className="overflow-y-auto max-h-[calc(80vh-80px)] p-6 flex flex-col gap-8">
            {/* 1. Large-Fidelity Gallery Frame */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-video w-full rounded-2xl bg-purple-950/20 border border-purple-900/30 overflow-hidden group/gallery">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIdx}
                    src={gallery[activeIdx]}
                    alt={`${project.title} screenshot ${activeIdx + 1}`}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover select-none referrerPolicy='no-referrer'"
                  />
                </AnimatePresence>

                {/* Left/Right Slider controls */}
                {gallery.length > 1 && (
                  <>
                    <button
                      onClick={handlePrev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#0c0414]/80 text-purple-200 border border-purple-800/40 hover:bg-[#0c0414] hover:text-white hover:scale-110 active:scale-95 transition-all z-10 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#0c0414]/80 text-purple-200 border border-purple-800/40 hover:bg-[#0c0414] hover:text-white hover:scale-110 active:scale-95 transition-all z-10 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {/* Slide counter indicator */}
                    <div className="absolute bottom-4 right-4 z-10 px-2.5 py-1 rounded-md bg-[#0c0414]/80 text-[10px] font-mono text-purple-300 font-bold border border-purple-900/30">
                      {activeIdx + 1} / {gallery.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnails row (if multiple images) */}
              {gallery.length > 1 && (
                <div className="flex flex-wrap gap-2 justify-center py-1">
                  {gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIdx(index)}
                      className={`relative w-16 sm:w-20 aspect-video rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                        activeIdx === index
                          ? "border-purple-500 scale-105 shadow-md shadow-purple-500/20"
                          : "border-purple-950/40 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt="thumbnail"
                        className="w-full h-full object-cover select-none referrerPolicy='no-referrer'"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Structured Description & Metadata Grid (2 cols on desktop) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left detail content: Project Overview (7 columns) */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <h3 className="text-sm font-mono uppercase tracking-[2px] text-purple-400 font-extrabold flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> {/* Decidely humble icon label */}
                  {lang === "bn" ? "প্রজেক্টের বিবরণ" : "Project Overview"}
                </h3>
                <p className="text-purple-200/80 font-light text-sm sm:text-base leading-relaxed whitespace-pre-line bg-purple-950/10 p-5 rounded-2xl border border-purple-900/20">
                  {projectDetails.longDesc}
                </p>

                {/* Tech Badges */}
                {techStack.length > 0 && (
                  <div className="flex flex-col gap-2 mt-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-purple-300/60 font-bold flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5" />
                      {t.projects_tech_stack}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-purple-950/40 hover:bg-purple-900/40 text-purple-300 text-[10px] font-mono font-bold rounded-md border border-purple-900/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right detail content: Feature Checklist (5 columns) */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <h3 className="text-sm font-mono uppercase tracking-[2px] text-pink-400 font-extrabold">
                  {t.projects_key_features}
                </h3>
                <div className="flex flex-col gap-3.5 bg-gradient-to-br from-purple-950/10 to-transparent p-5 rounded-2xl border border-purple-900/20">
                  {projectDetails.features.length > 0 ? (
                    projectDetails.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-200/90">
                        <div className="p-1 rounded-md bg-green-500/10 text-green-400 border border-green-500/20 mt-0.5">
                          <Check className="w-3 h-3 text-green-400 shrink-0" />
                        </div>
                        <span className="font-light leading-snug">{feature}</span>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-purple-400 font-mono">No features declared.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Actions Row */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 px-6 py-4 border-t border-purple-900/20 bg-neutral-950/40">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-purple-900/60 text-purple-300 text-xs font-mono font-extrabold uppercase tracking-wider hover:text-white hover:bg-purple-950/40 hover:border-purple-500/30 active:scale-95 transition-all text-center cursor-pointer"
            >
              {t.projects_close}
            </button>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-102 active:scale-98 transition-all text-center cursor-pointer"
            >
              {t.projects_live_web} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
