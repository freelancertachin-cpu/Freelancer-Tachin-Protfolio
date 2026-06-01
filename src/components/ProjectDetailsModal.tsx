import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X as XIcon, ExternalLink, ArrowLeft, ArrowRight, Share2, Sparkles, Check, Play, Pause, AlertCircle, FileText } from "lucide-react";
import { Project } from "../data";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  project: Project | null;
  onClose: () => void;
  t: any;
  lang: "en" | "bn";
}

interface CaseStudyDetails {
  problem: string;
  problemBN: string;
  research: string;
  researchBN: string;
  strategy: string;
  strategyBN: string;
  design: string;
  designBN: string;
  dev: string;
  devBN: string;
  challenge: string;
  challengeBN: string;
  solution: string;
  solutionBN: string;
  metrics: { val: string; label: string; labelBN: string }[];
  clientQuote: string;
  clientQuoteBN: string;
  clientName: string;
  clientRole: string;
  clientRoleBN: string;
}

const CASE_STUDIES: Record<string, CaseStudyDetails> = {
  "tachin-ai": {
    problem: "The client suffered from highly delayed webhook execution speeds, missing database entries, and high license costs on standard third-party tools.",
    problemBN: "ক্লায়েন্ট অনেক ধীরগতির ওয়েব হুক রিদেম, ডেটাবেস এন্ট্রির হারিয়ে যাওয়া এবং থার্ড-পার্টি সাবস্ক্রিপশন ফি নিয়ে চরম জটিলতায় ভুগছিলেন।",
    research: "Data tracing discovered that 27% of active cold leads dropped because workflow integrations took more than 180 seconds to sync.",
    researchBN: "ডেটা ট্রেসিং বিশ্লেষণে প্রকাশ পায় যে অটোমেশন ট্র্রিগার সিঙ্ক হতে ১৮০ সেকেন্ডের বেশি সময় লাগায় প্রায় ২৭% কাস্টমার ড্রপ-আউট হচ্ছিলো।",
    strategy: "Implement a self-hosted natural language intelligence hub that intercepts signals instantly and fires routing functions in under 50 milliseconds.",
    strategyBN: "একটি নিজস্ব হোস্টেড এআই ইন্টেলিজেন্স মডিউল তৈরি করা যা সিগন্যাল রিসিভ করে ৫০ মিলিসেকেন্ডের নিচে সঠিক রুটে ডাটা সিনক্রোনাইজ করে দেবে।",
    design: "Command-style black glass interfaces focusing on clear performance logs, amber highlights, and custom monospace typography.",
    designBN: "কমান্ড এবং ডার্ক নিয়ন মোটিফ দিয়ে কাচের ন্যায় উইজেট তৈরি করা, যা লাইভ সার্ভার লগ ও বিশেষ টাইপগ্রাফি ফোকাস করে।",
    dev: "React + Vite UI with high performance WebSockets streaming server states. Connected to a lightweight SQLite persistent layer.",
    devBN: "রিয়েক্ট + ভিট ফ্রন্টএন্ড এবং ব্যাকএন্ডে রিয়েল-টাইম লাইভ ট্র্যাকিংয়ের জন্য ওয়েবসকেট ও হালকা ওজনের এসকিউলাইট ডাটাবেস সেটআপ।",
    challenge: "Handling persistent real-time socket connections on unstable mobile network zones.",
    challengeBN: "মোবাইল ব্যবহারকারীদের জন্য নেটওয়ার্ক ওঠানামা করা সত্ত্বেও ওয়েবসকেটের লাইভ কানেকশন সচল রাখা।",
    solution: "Designed an exponential-backoff socket reconnection scheduler that caches lost data in client IndexedDB and flushes once reconnected.",
    solutionBN: " IndexedDB ব্যবহার করে ডেটা স্টোরেজ ও অটোমেটিক এক্সপোনেনশিয়াল রি-কানেকশন অ্যালগরিদম ডিজাইন যা নেটওয়ার্ক চালু হলে ডাটা পুশ করে দেয়।",
    metrics: [
      { val: "35ms", label: "Trigger Synced State", labelBN: "অটোমেশন ট্র্রিগার গতি" },
      { val: "99.99%", label: "Platform Uptime", labelBN: "সার্ভার আপটাইম" },
      { val: "5.4x", label: "Speed Multiplier", labelBN: "কাজের গতি বৃদ্ধি" }
    ],
    clientQuote: "Tachin did not only ship a beautiful design—he completely rebuilt our business processing speed. Leads are now engaged within milliseconds of signup.",
    clientQuoteBN: "তাছিন শুধু আকর্ষণীয় ডিজাইনই করেনি, আমাদের কাজের গতিকে এক ধাক্কায় বহুগুণ বাড়িয়ে দিয়েছে। কাস্টমাররা এখন সেকেন্ডের মধ্যেই রিপ্লাই পাচ্ছে।",
    clientName: "David Vance",
    clientRole: "Operations Lead, ApexGroup",
    clientRoleBN: "অপারেশনস লিড, অ্যাপেক্সগ্রুপ"
  },
  "vintorex-shop": {
    problem: "The lifestyle ecommerce checkout process was slow, complicated and caused high cart abandonment rates of over 64% on mobile devices.",
    problemBN: "লাইফস্টাইল ই-কমার্স প্ল্যাটফর্মটির পেমেন্ট ও চেকআউট প্রসেস জটিল ও মন্থর থাকার কারণে মোবাইলে প্রায় ৬৪% কার্ট ড্রপ-আউট হচ্ছিলো।",
    research: "Visual heatmaps showed that clients got distracted by multiple form inputs, complex promo declarations, and slow BDT payment gateway redirections.",
    researchBN: "হিটম্যাপ বিশ্লেষণে দেখা যায় যে অনেকগুলো ইনপুট বক্স, অফারের জটিল ব্যাখ্যা ও পেমেন্ট গেটওয়ের লোডিং জটিলতাই ড্রপ-আউটের মূল কারণ।",
    strategy: "Streamline the path into an inline 3-step dynamic cart with pre-filled inputs and mobile-first gesture slide sheets.",
    strategyBN: "চেকআউট প্রক্রিয়াকে একটি মাত্র পাতায় নিয়ে এসে স্বয়ংক্রিয় ৩-ধাপের কুইক কার্ট শীটে রূপান্তর করা যা সহজে সোয়াইপ করা যায়।",
    design: "Clean fashion aesthetics, luxurious bold display typography, safe eye-friendly twilight modes, and crisp product card structures.",
    designBN: "প্রিমিয়াম আধুনিক ফ্যাশন থিম, বিলাসবহুল টাইপغرافি, চোখের সুরক্ষার উপযোগী টুইলাইট ডার্ক থিম ও পরিচ্ছন্ন প্রোডাক্ট গ্রিড।",
    dev: "Express JSON schema controllers with mobile-targeted asset optimization and lazy loaded high-resolution pictures.",
    devBN: "এক্সপ্রেস জেএসএন কন্ট্রোলার হুকস এবং লোডিং স্পিড বাড়াতে আধুনিক নেক্সট-জেন ফরম্যাটে ও লেজি লোডিংয়ে ছবি পুশ করার প্রযুক্তি।",
    challenge: "Minimizing bundle sizes and avoiding style flash layout shifts on low-end smartphones.",
    challengeBN: "কম দামি স্মার্টফোনগুলোতেও যাতে সাইটটি চোখের পলকে লোড হয় এবং লেআউটে কোনো কাঁপুনী বা শিফট না হয় তা নিশ্চিত করা।",
    solution: "Prefetched critical font layers, bundled assets into single-node structures, and optimized CSS vectors to limit memory loads.",
    solutionBN: "গুরুত্বপূর্ণ ফন্ট ও সিএসএস কোড আগে থেকে লোড করে রাখা এবং ইমেজ সাইজ অপ্টিমাইজড করে রাস্টারিং ওভারহেড দূর করা।",
    metrics: [
      { val: "2.1s", label: "Home Load Speed", labelBN: "হোম পেজ লোড টাইম" },
      { val: "22.4%", label: "Cart Dropoff Rate", labelBN: "কার্ট ড্রপ শতাংশ" },
      { val: "310%", label: "Conversion Lift", labelBN: "বিক্রি বৃদ্ধিপ্পাপ্ত" }
    ],
    clientQuote: "The checkout is now completely frictionless. Our conversions raised dramatically across mobile channels on first weekend of deploy.",
    clientQuoteBN: "চেকআউট কার্ট এতটা সহজ হবে তা ভাবিনি। সাইট লাইভ করার প্রথম উইকএন্ডেই আমাদের ফোনের মাধ্যমে বেচাকেনা উল্লেখযোগ্য হারে বৃদ্ধি পেয়েছে।",
    clientName: "Sohanur Rahman",
    clientRole: "Marketing Director, VintoreX Shop",
    clientRoleBN: "মার্কেটিং ডিরেক্টর, ভিন্টোরেক্স শপ"
  },
  "vintoxbd": {
    problem: "Vintoxbd possessed high-quality organic lifestyle goods but lacked social proof layout triggers, leaving customers doubtful of authenticity.",
    problemBN: "ভিন্টক্স বিডির অনেক প্রিমিয়াম পণ্য থাকলেও ওয়েবসাইটে কাস্টমারদের কোনো রিএকশন বা ট্রাস্ট সাইন না থাকায় গ্রাহকেরা অর্ডার করতে দ্বিধাবোধ করতেন।",
    research: "Data tracked that users viewed products but bounced without browsing verified client testimonials, requiring integrated social reviews.",
    researchBN: "ব্যবহারকারীরা প্রোডাক্ট দেখলেও অন্য গ্রাহকদের ইতিবাচক রিভিউ না পেয়ে সাইট ছেড়ে চলে যাচ্ছিলেন, তাই রিভিউ দেখানো অত্যন্ত জুরুরি ছিল।",
    strategy: "Design an organic customer feedback loop with high fidelity image review cards, active client logos, and WhatsApp proof streaming.",
    strategyBN: "কাস্টমারদের ছবিসহ লাইভ রিভিউ কার্ড, ভেরিফাইড ট্রাস্ট ব্যাজ এবং সরাসরি হোয়াটসঅ্যাপ বায়ার রিভিউ স্ট্রিমিং মডিউল প্রস্তুত করা।",
    design: "Elegant pastel accents, clean margins, sophisticated Syne display headings paired with high-contrast review frames.",
    designBN: "অভিজাত পেস্টেল টোনস, পর্যাপ্ত মার্জিন ও হাই-কনট্রাস্ট কার্ড লেআউট যা রিভিউর ওপর কাস্টমারের নজর কাড়ে।",
    dev: "Developed lightweight responsive review carousels in React leveraging GPU accelerated smooth glide layers.",
    devBN: "রিয়েক্ট অ্যাপে রেন্ডার জিপিইউ এক্সিলারেটেড স্লাইডার মডিউল যা অত্যন্ত মসৃণভাবে স্লাইড ক্যাটালগ অ্যানিমেট করতে সাহায্য করে।",
    challenge: "Rendering heavy customer feedback photo stacks without degrading the score indicators.",
    challengeBN: "বহু গ্রাহকের ছবি এবং রিভিউগুলো একসাথে লোড করার সময় যাতে সাইট মন্থর বা ভারী না হয়ে যায়।",
    solution: "Configured client-side dynamic lazy caching, downsampled and webp compressed review photos.",
    solutionBN: "রিভিউগুলোর ফটো ফাইলকে ডাইনামিকলি ওয়েবপ (webp) ফরম্যাটে কমপ্রেস করে ক্যাশ ব্যাকএন্ডে স্লাইড করার সলিউশন।",
    metrics: [
      { val: "4.8/5", label: "Trust Rating Index", labelBN: "গ্রাহক সন্তুষ্টি সূচক" },
      { val: "94%", label: "Customer Trust Gain", labelBN: "গ্রাহক আস্থা বৃদ্ধি" },
      { val: "2,000+", label: "Verified Buyer Files", labelBN: "ভেরিফাইড বায়ার" }
    ],
    clientQuote: "Since implementing the dynamic testimonial showcase, client questions regarding trust dropped to zero. High quality social validation is built-in.",
    clientQuoteBN: "নতুন রিভিও সিস্টেম যোগ করার পর আমাদের পণ্যের সত্যতা নিয়ে প্রশ্ন একেবারেই চলে গেছে। বায়ারদের ট্রাস্ট এখন শতভাগ নিশ্চিত!",
    clientName: "Nusrat Jahan",
    clientRole: "Brand Lead, Vintoxbd",
    clientRoleBN: "ব্র্যান্ড লিড, ভিন্টক্সবিডি"
  },
  "vintorex-resell": {
    problem: "The premium resell bidding system was lacking prompt feedback loops, letting users lose trace of bids and dynamic price fluctuations.",
    problemBN: "রিসেল বিডিং প্ল্যাটফর্মে তাত্ক্ষণিক নোটিফিকেশন অ্যালার্ট না থাকায় কাস্টমাররা বিডিং ও দামের পরিবর্তনের তথ্য সময়মতো পাচ্ছিলেন না।",
    research: "Analysis showed 40% of biddings stagnated because users didn't know someone outbid them until hours later.",
    researchBN: "বিড ট্র্যাকিংয়ে দেখা যায় যে ৪০% বিড থমকে যাচ্ছিলো কারণ অন্য কেউ বিড ডাবল করার তথ্য গ্রাহক টের পেতে পেতে অনেক সময় কেটে যেতো।",
    strategy: "Create lightweight WebSocket bidding trigger alerts accompanied by interactive progress dials.",
    strategyBN: "রিয়েল-টাইম লাইভ বিড ট্র্যাকার এবং পপ-আপ অ্যালার্ট মডিউল যুক্ত করা যা সেকেন্ডের মধ্যে ডাটা সিঙ্ক করে।",
    design: "Sporty aesthetic, glowing emerald active status beacons, and high contrast bento layout dividers.",
    designBN: "গতিশীল ইন্টারফেস, নিয়ন এমারেল্ড লাইভ স্ট্যাটাস ইন্ডিকেটর এবং হাই-কনট্রাস্ট গ্রিড বিভক্ত কাঠামো।",
    dev: "Engineered socket messaging hubs to securely manage and sync thousands of simultaneous bid updates per second.",
    devBN: "এক সেকেন্ডে হাজার হাজার বিডিং ডাটা নিখুঁতভাবে প্রসেস করার উপযোগী এক্সপ্রেস ওয়েবসকেট ডাটা স্ট্রিম ইঞ্জিন।",
    challenge: "Handling concurrent bid timestamps conflicts safely inside high-speed database locks.",
    challengeBN: "একই মিলি-সেকেন্ডে একাধিক ব্যবহারকারী বিড পুশ করলে ডেটার দ্বন্দ্ব ও ডাটাবেজ লক হওয়া রোধ করা।",
    solution: "Designed memory queuing pipelines that process updates sequentially based on precise server-authoritative timestamps.",
    solutionBN: "ডাটাবেজে ডেটা পুশ করার আগে একটি সিকোয়েন্স টাইম-স্ট্যাম্প মেমরি কিউইর সলিউশন তৈরি করা যা সিকিউরিটি নিশ্চিত করে।",
    metrics: [
      { val: "18ms", label: "Sync Bid Delay", labelBN: "বিড সিঙ্ক লেটেন্সি" },
      { val: "4.5x", label: "Bids per item gain", labelBN: "বিড অংশগ্রহণের হার" },
      { val: "0 Error", label: "Conflict State Log", labelBN: "ডাটাবেজ কনফ্লিক্ট এরর" }
    ],
    clientQuote: "Biddings now sync at absolute real-time speed. The interaction rates raised through the roof since we rolled this update out.",
    clientQuoteBN: "বিডিং এখন চোখের পলকে ইন্টারঅ্যাক্ট করে। লাইভ রিয়েল-টাইম সিস্টেম চালু করার পর গ্রাহকদের ওয়েবসাইটের অ্যাক্টিভিটি আগের চেয়ে অনেক বেড়েছে।",
    clientName: "Imran Khan",
    clientRole: "Operations Lead, Resell Tech",
    clientRoleBN: "অপারেটিং হেড, রিসেল টেক"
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
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"narrative" | "technical" | "tools">("narrative");

  // Before/After comparison slider coordinate state (0 to 100)
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // Simulated Video player states
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(12);

  // Reset states when project changes
  useEffect(() => {
    setActiveIdx(0);
    setShareFeedback(null);
    setActiveTab("narrative");
    setSliderPosition(50);
    setIsVideoPlaying(false);
    setVideoProgress(15);
  }, [project]);

  // Slideshow interval for gallery
  useEffect(() => {
    if (!isOpen || !project) return;
    const galleryLength = (project.gallery || [project.image]).length;
    if (galleryLength <= 1) return;

    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev === galleryLength - 1 ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(interval);
  }, [isOpen, project, activeIdx]);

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

  // Video progress simulator loop
  useEffect(() => {
    if (!isVideoPlaying) return;
    const tTimer = setInterval(() => {
      setVideoProgress((p) => {
        if (p >= 100) {
          setIsVideoPlaying(false);
          return 0;
        }
        return p + 0.5;
      });
    }, 100);
    return () => clearInterval(tTimer);
  }, [isVideoPlaying]);

  if (!isOpen || !project) return null;

  const gallery = project.gallery || [project.image];
  const techStack = project.techStack || [];
  const study = CASE_STUDIES[project.id] || {
    problem: project.description,
    problemBN: project.description,
    research: "Gathered target market design heuristical patterns.",
    researchBN: "টার্গেট ইউজারদের সাইট ভিজিট ও আচরণগত ডাটা ট্র্যাক করা হয়েছে।",
    strategy: "Mobile responsive deployment optimized for micro conversions.",
    strategyBN: "দ্রুত চেকআউটের জন্য মোবাইল সহায়ক আর্কিটেকচার সেটআপ।",
    design: "Cinematic Dark Violet premium typography paired nicely.",
    designBN: "ডিপ ভায়োলেট প্রিমিয়াম থিম ও নিওন একসেন্ট গ্রিড।",
    dev: "React + Vite code bundles with optimized single asset routing.",
    devBN: "রিয়েক্ট ও ভিট কোড অপ্টিমাইজেশন ও অ্যাসেট প্রিলোডিং।",
    challenge: "Limiting render layout lags.",
    challengeBN: "পৃষ্ঠা দ্রুত রেন্ডার করা নিশ্চিত করতে কোড স্প্লিটিং।",
    solution: "Static site splitting with lazy indicators.",
    solutionBN: "ডাইনামিক কোড স্প্লিটিং ও প্রিলোডিং ফিচার ইন্টিগ্রেশন।",
    metrics: [
      { val: "99.9%", label: "Uptime Rate", labelBN: "আপটাইম রেট" },
      { val: "3.2x", label: "Speed Ratio Log", labelBN: "গতি বৃদ্ধি" }
    ],
    clientQuote: "Outstanding dedication and world-class structural layouts delivery.",
    clientQuoteBN: "অসাধারণ কাজের গতি এবং বিশ্বমানের কোডিং সলিউশন উপহার দিয়েছেন তাছিন।",
    clientName: "Ayman S.",
    clientRole: "Founder",
    clientRoleBN: "প্রতিষ্ঠাতা"
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: lang === "bn" ? study.problemBN : study.problem,
          url: project.link,
        });
        setShareFeedback(lang === "bn" ? "শেয়ার করা হয়েছে!" : "Shared!");
      } else {
        await navigator.clipboard.writeText(project.link);
        setShareFeedback(lang === "bn" ? "লিংক কপি করা হয়েছে!" : "Link Copied!");
      }
    } catch {
      try {
        await navigator.clipboard.writeText(project.link);
        setShareFeedback(lang === "bn" ? "লিংক কপি করা হয়েছে!" : "Link Copied!");
      } catch {
        setShareFeedback(lang === "bn" ? "ব্যর্থ হয়েছে" : "Failed");
      }
    }
    setTimeout(() => setShareFeedback(null), 2000);
  };

  // Slider Mouse/Touch coordinate handlers
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    const handleMouseMove = (e: MouseEvent) => handleSliderMove(e.clientX);
    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleTouchStart = () => {
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
    };
    const handleTouchEnd = () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-neutral-950/80 backdrop-blur-md">
        {/* Backdrop overlay closer */}
        <div onClick={onClose} className="fixed inset-0 cursor-pointer" />

        {/* Modal Outer frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
          className="relative max-w-4xl w-full bg-[#0a0413] border border-purple-500/20 rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/5 z-10 my-6 flex flex-col focus:outline-none"
        >
          {/* Top Header details */}
          <div className="flex items-center justify-between px-6 py-4.5 border-b border-purple-950/30 bg-neutral-950/30">
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-mono uppercase tracking-[3px] text-purple-400 font-extrabold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-pink-400" />
                {lang === "bn" ? "স্টাডি কেস ফাইল" : "Integrated Case Study"}
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-black text-white leading-tight">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-purple-950/40 border border-purple-900/40 text-purple-300 hover:text-white cursor-pointer transition-all hover:scale-105 active:scale-95 shrink-0"
              title={t.projects_close}
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Case Study Content Selector Tabs Row */}
          <div className="flex border-b border-purple-950/50 bg-[#07020c]">
            {[
              { id: "narrative", label: "📄 Study Summary", labelBN: "📄 প্রজেক্ট বিবরণ" },
              { id: "technical", label: "⚙️ Dev Execution", labelBN: "⚙️ টেকনিক্যাল প্রসেস" },
              { id: "tools", label: "📺 Interactive Tools", labelBN: "📺 লাইভ ডেমো স্লাইডার" },
            ].map((tb) => (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as any)}
                className={`flex-1 py-3 text-xs font-mono font-bold tracking-wider relative transition-all ${
                  activeTab === tb.id
                    ? "text-purple-300 bg-purple-950/20"
                    : "text-purple-400/50 hover:text-white"
                }`}
              >
                {lang === "bn" ? tb.labelBN : tb.label}
                {activeTab === tb.id && (
                  <motion.div
                    layoutId="activeModalTabBorder"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Modal Content - Scrollable area */}
          <div className="overflow-y-auto max-h-[64vh] p-6 flex flex-col gap-6 text-left">
            <AnimatePresence mode="wait">
              {activeTab === "narrative" && (
                <motion.div
                  key="narrative"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Gallery slideshow preview */}
                  <div className="relative aspect-video w-full rounded-2xl bg-purple-950/20 border border-purple-900/30 overflow-hidden group">
                    <img
                      src={gallery[activeIdx]}
                      alt="screenshot preview"
                      className="w-full h-full object-cover select-none referrerPolicy='no-referrer'"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          onClick={handlePrev}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 text-purple-200 border border-purple-900 hover:text-white z-10"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={handleNext}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 text-purple-200 border border-purple-900 hover:text-white z-10"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded bg-black/70 text-[9px] font-mono text-purple-400 border border-purple-900/20">
                          {activeIdx + 1} / {gallery.length}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Narrative details grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-1">
                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/10 border border-purple-950/50">
                      <span className="text-[10px] font-mono text-purple-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                        Client Problem & Objective
                      </span>
                      <p className="text-xs sm:text-sm text-purple-100 font-light leading-relaxed">
                        {lang === "bn" ? study.problemBN : study.problem}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/10 border border-purple-950/50">
                      <span className="text-[10px] font-mono text-pink-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        Market Research & Discovery
                      </span>
                      <p className="text-xs sm:text-sm text-purple-100 font-light leading-relaxed">
                        {lang === "bn" ? study.researchBN : study.research}
                      </p>
                    </div>
                  </div>

                  {/* Core metric success bento list */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest font-black block">Operational Metrics Earned</span>
                    <div className="grid grid-cols-3 gap-3">
                      {study.metrics.map((mt, i) => (
                        <div key={i} className="p-4 rounded-xl bg-[#090314] border border-purple-900/20 text-center flex flex-col gap-0.5 justify-center">
                          <span className="text-xl sm:text-2xl font-display font-black text-white bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                            {mt.val}
                          </span>
                          <span className="text-[9px] sm:text-[10px] font-mono text-purple-300/60 uppercase">
                            {lang === "bn" ? mt.labelBN : mt.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified client quote */}
                  <div className="bg-[#05010b] border-l-2 border-pink-500 p-5 rounded-r-2xl flex flex-col gap-2 relative overflow-hidden">
                    <div className="absolute top-2 right-4 text-7xl font-serif text-pink-500/5 select-none font-black leading-none">“</div>
                    <p className="text-xs sm:text-sm text-purple-100 italic font-light leading-relaxed relative z-10 md:mr-8">
                      “{lang === "bn" ? study.clientQuoteBN : study.clientQuote}”
                    </p>
                    <div className="flex items-center gap-2.5 mt-1.5 relative z-10">
                      <div className="w-7 h-7 rounded-full bg-pink-600 text-white flex items-center justify-center text-xs font-display font-bold">
                        {study.clientName.charAt(0)}
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-200 block">{study.clientName}</span>
                        <span className="text-[9px] font-mono text-pink-400 font-bold uppercase">{lang === "bn" ? study.clientRoleBN : study.clientRole}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "technical" && (
                <motion.div
                  key="technical"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/10 border border-purple-950/50">
                      <span className="text-[10px] font-mono text-purple-400 uppercase font-bold tracking-widest">
                        Heuristic Content Strategy
                      </span>
                      <p className="text-xs sm:text-sm text-purple-100 font-light leading-relaxed">
                        {lang === "bn" ? study.strategyBN : study.strategy}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/10 border border-purple-950/50">
                      <span className="text-[10px] font-mono text-purple-400 uppercase font-bold tracking-widest">
                        Visual Style Pairing
                      </span>
                      <p className="text-xs sm:text-sm text-purple-100 font-light leading-relaxed">
                        {lang === "bn" ? study.designBN : study.design}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/10 border border-purple-950/50">
                      <span className="text-[10px] font-mono text-purple-400 uppercase font-bold tracking-widest">
                        Engineering Process & Stack
                      </span>
                      <p className="text-xs sm:text-sm text-purple-100 font-light leading-relaxed">
                        {lang === "bn" ? study.devBN : study.dev}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-purple-950/5 border border-purple-950/40">
                      <span className="text-[10px] font-mono text-pink-400 uppercase font-bold tracking-widest">
                        Key Challenge & Resolution
                      </span>
                      <div className="flex flex-col gap-2 mt-1">
                        <div>
                          <span className="text-[9px] font-mono text-purple-400 font-bold block uppercase">Core Obstacle:</span>
                          <span className="text-xs text-white leading-normal font-light">{lang === "bn" ? study.challengeBN : study.challenge}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-green-400 font-bold block uppercase">Custom Solution:</span>
                          <span className="text-xs text-emerald-300 leading-normal font-light">{lang === "bn" ? study.solutionBN : study.solution}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tech badge row */}
                  {techStack.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-purple-950/40 pt-4">
                      <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">Tech Stack & Framework Nodes utilized</span>
                      <div className="flex flex-wrap gap-1.5">
                        {techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#0a0314] hover:bg-purple-950/30 text-purple-300 text-[10px] font-mono font-bold rounded border border-purple-900/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "tools" && (
                <motion.div
                  key="tools"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Before/After Custom Slider */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[10px] font-mono text-purple-300 uppercase tracking-widest font-black flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      1. Interactive Before/After Interface Slider (Drag)
                    </span>

                    <div
                      ref={sliderContainerRef}
                      className="relative h-[250px] w-full rounded-2xl bg-black border border-purple-900/30 overflow-hidden select-none touch-none"
                      onMouseMove={(e) => {
                        if (e.buttons === 1) handleSliderMove(e.clientX);
                      }}
                      onMouseDown={handleMouseDown}
                      onTouchStart={handleTouchStart}
                    >
                      {/* Before (Template model) - Bottom layer */}
                      <div className="absolute inset-0">
                        <img
                          src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhW-g7U_wK35t8t683m_Y_t3rO_E7Oka87Z_W_A-2n1O76r-Z4O-sZ4_4_Z/s1600/grayscale_mockup.png"
                          fallback="https://images.unsplash.com/photo-1541462608141-275d72e2302a?q=80&w=600&auto=format&fit=crop"
                          alt="Layout wireframe before styling"
                          className="w-full h-full object-cover filter grayscale blur-[1px]"
                          onError={(e) => {
                            // Backup if direct link is blocked
                            const target = e.target as HTMLImageElement;
                            if (target) target.src = "https://images.unsplash.com/photo-1541462608141-275d72e2302a?q=80&w=600&auto=format&fit=crop";
                          }}
                        />
                        <div className="absolute bottom-3 left-4 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-slate-400 font-black border border-slate-700/20">
                          BEFORE: Plain Template v1
                        </div>
                      </div>

                      {/* After (Cinematic Violet UI) - Top layer clipped */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${sliderPosition}%` }}
                      >
                        <img
                          src={project.image}
                          alt="Cinematic production interface UI"
                          className="absolute inset-0 w-full h-full object-cover"
                          style={{ width: sliderContainerRef.current?.offsetWidth || "100%" }}
                        />
                        <div className="absolute bottom-3 left-4 px-2 py-0.5 rounded bg-purple-950/80 text-[10px] font-mono text-emerald-400 font-extrabold border border-purple-500/20 whitespace-nowrap">
                          AFTER: Premium Interactive Layout
                        </div>
                      </div>

                      {/* Slider handle bar */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-amber-300 cursor-ew-resize z-20"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-purple-600 flex items-center justify-center text-[10px] text-purple-950 font-bold font-mono shadow-md">
                          ↔
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Walkthrough Video Player simulator */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[10px] font-mono text-purple-300 uppercase tracking-widest font-black flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-pink-400" />
                      2. Walkthrough Screencast Player Simulation
                    </span>

                    <div className="relative aspect-video w-full rounded-2xl bg-black border border-purple-900/30 overflow-hidden group flex items-center justify-center">
                      <img
                        src={gallery[0]}
                        alt="Walkthrough screen frame"
                        className="absolute inset-0 w-full h-full object-cover opacity-35 blur-[1px] select-none pointer-events-none"
                      />

                      {/* Video Player interactive controls overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

                      <div className="relative z-20 flex flex-col items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                          className="w-14 h-14 rounded-full bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shadow-lg transform hover:scale-105 active:scale-95 transition-all text-sm cursor-pointer border border-pink-400/20"
                        >
                          {isVideoPlaying ? (
                            <Pause className="w-6 h-6 fill-white" />
                          ) : (
                            <Play className="w-6 h-6 fill-white translate-x-0.5" />
                          )}
                        </button>
                        <span className="text-xs font-mono font-bold text-slate-200">
                          {isVideoPlaying ? "Now Streaming Review Walkthrough" : "Play Loom Screen Video presentation"}
                        </span>
                      </div>

                      {/* Custom player progress bar */}
                      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center gap-3 text-[10px] font-mono text-purple-300">
                        <span>0:14</span>
                        <div className="flex-1 h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-pink-500 transition-all duration-350"
                            style={{ width: `${videoProgress}%` }}
                          />
                        </div>
                        <span>2:45</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom actions row */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 px-6 py-4 border-t border-purple-900/20 bg-neutral-950/40">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-purple-900/60 text-purple-300 text-xs font-mono font-extrabold uppercase tracking-wider hover:text-white hover:bg-purple-950/40 active:scale-95 transition-all text-center cursor-pointer"
            >
              {t.projects_close}
            </button>
            <button
              onClick={handleShare}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/25 text-purple-200 text-xs font-mono font-extrabold uppercase tracking-wider hover:text-white hover:bg-purple-900/30 hover:border-purple-400/50 hover:scale-102 active:scale-98 transition-all text-center cursor-pointer flex items-center justify-center gap-2"
            >
              <Share2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              {shareFeedback ? shareFeedback : (lang === "bn" ? "শেয়ার করুন" : "Share Project")}
            </button>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-101 active:scale-98 transition-all text-center cursor-pointer"
            >
              {t.projects_live_web} <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
