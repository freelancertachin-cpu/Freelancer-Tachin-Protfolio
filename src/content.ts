/** All portfolio content lives here. Edit this file to update the site. */
import logoHostora from "./assets/logo-hostora.webp";
import logoTachimail from "./assets/logo-tachimail.webp";
import logoTachinick from "./assets/logo-tachinick.webp";
import photoSuit from "./assets/photo-suit.webp";
import photoSuitSm from "./assets/photo-suit-sm.webp";
import photoShirt from "./assets/photo-shirt.webp";
import photoShirtSm from "./assets/photo-shirt-sm.webp";
import photoBw from "./assets/photo-bw.webp";
import photoBwSm from "./assets/photo-bw-sm.webp";
import avatar from "./assets/avatar.webp";
import avatarSm from "./assets/avatar-sm.webp";
import cover from "./assets/cover.webp";
import coverSm from "./assets/cover-sm.webp";
import avatarHead from "./assets/avatar-head.webp";
import poster from "./assets/poster.webp";
import posterSm from "./assets/poster-sm.webp";
import photoGrey from "./assets/photo-grey.webp";
import photoGreySm from "./assets/photo-grey-sm.webp";
import logoVintorex from "./assets/logo-vintorex.webp";
import logoResell from "./assets/logo-resell.webp";
import logoTraceless from "./assets/logo-traceless.webp";
import logoVintoxbd from "./assets/logo-vintoxbd.webp";
import type { IconName } from "./icons";
export type Lang = "en" | "bn";
export type Text = Record<Lang, string>;
const L = (en: string, bn: string): Text => ({ en, bn });

export const PROFILE = {
  name: L("Tachin Ahmed", "তাছিন আহমেদ"),
  brand: "Freelancer Tachin",
  fullName: L("Tachin Ahmed Rion", "তাছিন আহমেদ রিওন"),
  role: L("Founder, Developer & Digital Creative", "প্রতিষ্ঠাতা, ডেভেলপার ও ডিজিটাল ক্রিয়েটিভ"),
  location: L("Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ"),
  email: "freelancertachin@gmail.com",
  whatsapp: "8801790735166",
  whatsappLabel: "+880 1790 735166",
  /** bKash / Nagad / Rocket personal number (Send Money). */
  paymentNumber: "01940773721",
  // srcSet lists use each file's real pixel width.
  portrait: { src: photoSuit, srcSet: `${photoSuitSm} 256w, ${photoSuit} 512w`, width: 512, height: 487 },
  orbitPhoto: { src: photoShirt, srcSet: `${photoShirtSm} 320w, ${photoShirt} 640w`, width: 640, height: 959 },
  monoPhoto: { src: photoBw, srcSet: `${photoBwSm} 400w, ${photoBw} 720w`, width: 720, height: 1258 },
  avatar: { src: avatar, srcSet: `${avatarSm} 360w, ${avatar} 720w`, width: 720, height: 720 },
  poster: { src: poster, srcSet: `${posterSm} 450w, ${poster} 900w`, width: 900, height: 900 },
  greyPhoto: { src: photoGrey, srcSet: `${photoGreySm} 450w, ${photoGrey} 900w`, width: 900, height: 908 },
  cover: { src: cover, srcSet: `${coverSm} 800w, ${cover} 1600w`, width: 1600, height: 900 },
  avatarHead,
  resume: "/Tachin-Ahmed-Resume.pdf",
};

export const MISSION = L(
  "Building useful digital products and helping businesses grow through technology and creativity.",
  "প্রযুক্তি ও সৃজনশীলতার মাধ্যমে কার্যকর ডিজিটাল পণ্য তৈরি করা এবং ব্যবসাকে বড় হতে সাহায্য করা।",
);

export const ABOUT: Text[] = [
  L("Tachin Ahmed is a founder, developer, and digital creative with over 3 years of experience exploring and working across technology, digital marketing, and business development.",
    "তাছিন আহমেদ একজন প্রতিষ্ঠাতা, ডেভেলপার ও ডিজিটাল ক্রিয়েটিভ। প্রযুক্তি, ডিজিটাল মার্কেটিং ও বিজনেস ডেভেলপমেন্টে তাঁর ৩ বছরের বেশি অভিজ্ঞতা রয়েছে।"),
  L("His work focuses on building useful digital products, developing technology-driven solutions, creating digital experiences, and helping businesses establish and grow their online presence.",
    "তাঁর কাজের কেন্দ্রে রয়েছে কার্যকর ডিজিটাল পণ্য ও প্রযুক্তিনির্ভর সমাধান তৈরি, ডিজিটাল অভিজ্ঞতা গড়া এবং ব্যবসার অনলাইন উপস্থিতি তৈরি ও বাড়াতে সাহায্য করা।"),
  L("With an interest in software development, artificial intelligence, digital marketing, creative design, and business innovation, he brings together technical thinking and creative problem-solving to turn ideas into practical solutions.",
    "সফটওয়্যার, কৃত্রিম বুদ্ধিমত্তা, ডিজিটাল মার্কেটিং, ডিজাইন ও ব্যবসায়িক উদ্ভাবনে আগ্রহী তাছিন প্রযুক্তিগত চিন্তা ও সৃজনশীলতা মিলিয়ে ধারণাকে বাস্তব সমাধানে রূপ দেন।"),
  L("As the founder of VintoxBd IT Institute, he is focused on developing digital services, exploring innovative technologies, and creating opportunities through meaningful digital projects.",
    "VintoxBd IT Institute-এর প্রতিষ্ঠাতা হিসেবে তিনি ডিজিটাল সেবা উন্নয়ন, নতুন প্রযুক্তি অনুসন্ধান এবং অর্থবহ প্রজেক্টের মাধ্যমে সুযোগ তৈরিতে কাজ করছেন।"),
];

export const FACTS: { label: Text; value: Text }[] = [
  { label: L("Experience", "অভিজ্ঞতা"), value: L("3+ years", "৩+ বছর") },
  { label: L("Focus", "মূল কাজ"), value: L("Technology, digital marketing, business development", "প্রযুক্তি, ডিজিটাল মার্কেটিং, বিজনেস ডেভেলপমেন্ট") },
  { label: L("Founder of", "প্রতিষ্ঠাতা"), value: L("VintoxBd IT Institute", "VintoxBd IT Institute") },
  { label: L("Based in", "অবস্থান"), value: L("Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ") },
];

/** Shows the dashed "to be added" notes. Set to false to hide them on the live site. */
export const SHOW_PLACEHOLDERS = true;

type Skill = [string, IconName];
/** Only what the résumé, the original skills list or a project stack shows. Add more once confirmed. */
export const SKILLS: { id: string; group: Text; icon: IconName; items: Skill[] }[] = [
  { id: "development", group: L("Development", "ডেভেলপমেন্ট"), icon: "code", items: [["React", "react"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwind"], ["Node.js", "nodejs"], ["Express", "express"]] },
  { id: "ai", group: L("AI & Technology", "এআই ও প্রযুক্তি"), icon: "bot", items: [["Gemini API", "gemini"], ["AI Automation", "flow"]] },
  { id: "marketing", group: L("Digital Marketing", "ডিজিটাল মার্কেটিং"), icon: "target", items: [["Meta Ads", "meta"], ["Meta Pixel & Event Tracking", "chart"], ["SEO Audits", "search"], ["SMM Panel Automation", "share"]] },
  { id: "creative", group: L("Creative Design", "ক্রিয়েটিভ ডিজাইন"), icon: "pen", items: [["Brand Design", "badge"], ["Graphic Design", "pen"]] },
  { id: "video", group: L("Video Production", "ভিডিও প্রোডাকশন"), icon: "film", items: [["Short-form Video Editing", "film"]] },
  { id: "business", group: L("Business", "ব্যবসা"), icon: "briefcase", items: [["Business Development", "briefcase"], ["Copywriting", "text"], ["Google Sheets Data Entry", "sheets"]] },
];

export interface Service { id: string; name: Text; usd: number; bdt: number; features: Text[] }

export const SERVICES: Service[] = [
  { id: "web-dev", name: L("Website development", "ওয়েবসাইট ডেভেলপমেন্ট"), usd: 25, bdt: 3250, features: [
    L("Custom React and Vite build", "কাস্টম রিয়্যাক্ট ও ভিট ডেভেলপমেন্ট"), L("Mobile and desktop layouts", "মোবাইল ও ডেস্কটপ লেআউট"), L("API and database integration", "এপিআই ও ডাটাবেস ইন্টিগ্রেশন"), L("Custom HTML export for Blogger", "ব্লগারের জন্য কাস্টম এইচটিএমএল"), L("Smooth, fast animation", "দ্রুত ও মসৃণ অ্যানিমেশন")] },
  { id: "graphic-design", name: L("Graphic design", "গ্রাফিক ডিজাইন"), usd: 15, bdt: 1950, features: [
    L("Logo design", "লোগো ডিজাইন"), L("Social media banners", "সোশ্যাল মিডিয়া ব্যানার"), L("Brand identity guidelines", "ব্র্যান্ড আইডেন্টিটি গাইডলাইন"), L("Source files included (AI/PSD)", "সোর্স ফাইল সহ (AI/PSD)")] },
  { id: "digital-marketing", name: L("Digital marketing", "ডিজিটাল মার্কেটিং"), usd: 30, bdt: 3900, features: [
    L("Targeted Meta ad campaigns", "টার্গেটেড মেটা বিজ্ঞাপন"), L("Pixel and event tracking", "পিক্সেল ও ইভেন্ট ট্র্যাকিং"), L("SEO audits", "এসইও অডিট"), L("Audience research", "অডিয়েন্স রিসার্চ"), L("ROI reporting", "আরওআই রিপোর্ট")] },
  { id: "video-editing", name: L("Video editing", "ভিডিও এডিটিং"), usd: 20, bdt: 2600, features: [
    L("Reels and Shorts editing and grading", "রিল ও শর্টস এডিটিং ও কালার গ্রেডিং"), L("Pacing and sound sync", "পেসিং ও সাউন্ড সিঙ্ক"), L("Captions and text overlays", "ক্যাপশন ও টেক্সট ওভারলে"), L("Up to 4K delivery", "ফোর-কে পর্যন্ত ডেলিভারি")] },
  { id: "copywriting", name: L("Copywriting", "কপিরাইটিং"), usd: 12, bdt: 1560, features: [
    L("SEO content", "এসইও কন্টেন্ট"), L("Landing page copy", "ল্যান্ডিং পেজ কপি"), L("Social captions", "সোশ্যাল ক্যাপশন"), L("Email copy", "ইমেইল কপি"), L("Matched to your brand's tone", "ব্র্যান্ডের ভাষার সাথে মিল রেখে")] },
  { id: "data-entry", name: L("Data entry", "ডাটা এন্ট্রি"), usd: 8, bdt: 1040, features: [
    L("Excel and Google Sheets databases", "এক্সেল ও গুগল শিটস ডাটাবেস"), L("Web data collection and organising", "ওয়েব ডাটা সংগ্রহ ও বিন্যাস"), L("CRM updates", "সিআরএম আপডেট"), L("Fast, confidential handling", "দ্রুত ও গোপনীয়তা রক্ষা করে")] },
  { id: "smm-panel", name: L("SMM panel services", "এসএমএম প্যানেল সার্ভিস"), usd: 18, bdt: 2340, features: [
    L("Targeted social growth", "টার্গেটেড সোশ্যাল গ্রোথ"), L("Page setup automation", "পেজ সেটআপ অটোমেশন"), L("Cross-platform settings", "ক্রস-প্ল্যাটফর্ম সেটিংস"), L("Engagement analytics", "এনগেজমেন্ট অ্যানালিটিক্স")] },
];

/** Services without a listed price: visitors ask for a quote. */
export const QUOTE_SERVICES: { id: string; name: Text; summary: Text }[] = [
  { id: "mobile-app", name: L("Mobile app development", "মোবাইল অ্যাপ ডেভেলপমেন্ট"), summary: L("Apps for phones, planned around what your users need to do.", "ব্যবহারকারীর প্রয়োজন অনুযায়ী মোবাইল অ্যাপ।") },
  { id: "software", name: L("Software development", "সফটওয়্যার ডেভেলপমেন্ট"), summary: L("Custom tools for the way your business works.", "আপনার ব্যবসার কাজের ধরন অনুযায়ী কাস্টম সফটওয়্যার।") },
  { id: "meta-ads", name: L("Meta Ads management", "মেটা অ্যাডস ম্যানেজমেন্ট"), summary: L("Facebook and Instagram campaigns with tracking set up.", "ট্র্যাকিংসহ ফেসবুক ও ইনস্টাগ্রাম ক্যাম্পেইন।") },
  { id: "brand-identity", name: L("Brand identity design", "ব্র্যান্ড আইডেন্টিটি ডিজাইন"), summary: L("Logo, colours and type that stay consistent everywhere.", "সব জায়গায় একই রকম লোগো, রং ও টাইপোগ্রাফি।") },
  { id: "content", name: L("Content creation", "কন্টেন্ট তৈরি"), summary: L("Posts, short videos and copy for your channels.", "আপনার চ্যানেলের জন্য পোস্ট, ছোট ভিডিও ও লেখা।") },
  { id: "ecommerce", name: L("E-commerce solutions", "ই-কমার্স সলিউশন"), summary: L("Online shops with a clear path from product to order.", "পণ্য দেখা থেকে অর্ডার পর্যন্ত সহজ অনলাইন দোকান।") },
  { id: "ai-automation", name: L("AI automation", "এআই অটোমেশন"), summary: L("Automating repeated work with AI and integrations.", "এআই ও ইন্টিগ্রেশন দিয়ে বারবার করা কাজ স্বয়ংক্রিয় করা।") },
  { id: "growth", name: L("Business growth solutions", "বিজনেস গ্রোথ সলিউশন"), summary: L("A practical plan for your online presence and sales.", "অনলাইন উপস্থিতি ও বিক্রির বাস্তবসম্মত পরিকল্পনা।") },
];

export const ESTIMATE_BASES = [
  { id: "landing", name: L("Landing page", "ল্যান্ডিং পেজ"), usd: 25, bdt: 3250 },
  { id: "portfolio", name: L("Portfolio website", "পোর্টফোলিও ওয়েবসাইট"), usd: 35, bdt: 4550 },
  { id: "business", name: L("Corporate website", "ব্যবসায়িক ওয়েবসাইট"), usd: 50, bdt: 6500 },
  { id: "saas", name: L("SaaS app panel", "SaaS অ্যাপ প্যানেল"), usd: 75, bdt: 9750 },
  { id: "ecommerce", name: L("E-commerce store", "ই-কমার্স স্টোর"), usd: 95, bdt: 12350 },
];
export const ESTIMATE_ADDONS = [
  { id: "auth", name: L("User login", "ইউজার লগইন"), usd: 10, bdt: 1300 },
  { id: "dash", name: L("Analytics dashboard", "অ্যানালিটিক্স ড্যাশবোর্ড"), usd: 15, bdt: 1950 },
  { id: "payment", name: L("bKash / SSL gateway", "বিকাশ / SSL গেটওয়ে"), usd: 20, bdt: 2600 },
  { id: "blog", name: L("SEO blog layout", "এসইও ব্লগ লেআউট"), usd: 8, bdt: 1040 },
  { id: "api", name: L("External API integration", "এক্সটার্নাল এপিআই"), usd: 12, bdt: 1560 },
  { id: "ai", name: L("AI chatbot (Gemini)", "এআই চ্যাটবট (Gemini)"), usd: 25, bdt: 3250 },
];

export type Status = "completed" | "progress" | "planning" | "concept" | "unconfirmed";
export const STATUS: Record<Status, Text> = {
  completed: L("Completed", "সম্পন্ন"), progress: L("In progress", "চলমান"), planning: L("Planning", "পরিকল্পনায়"),
  concept: L("Concept", "কনসেপ্ট"), unconfirmed: L("Status to be confirmed", "অবস্থা নিশ্চিত করতে হবে"),
};

/** Fill in status, role, tech, image (screenshot), live, github and features as you confirm them. */
export interface Project {
  id: string; title: string; kind?: Text; status: Status; summary?: Text;
  role?: Text; tech?: string[]; features?: Text[]; image?: string; logo?: boolean; photo?: boolean; live?: string; liveLabel?: Text; github?: string;
}

const fb = L("Facebook page", "ফেসবুক পেজ");

export const PROJECTS: Project[] = [
  { id: "vintoxbd-institute", title: "VintoxBd IT Institute", kind: L("IT institute", "আইটি ইনস্টিটিউট"), status: "unconfirmed",
    summary: L("IT training institute in Dhamrai, Dhaka with live classes in graphic design, web development, digital marketing, freelancing and video editing.", "ঢাকার ধামরাইয়ের আইটি ট্রেনিং ইনস্টিটিউট: গ্রাফিক ডিজাইন, ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, ফ্রিল্যান্সিং ও ভিডিও এডিটিংয়ের লাইভ ক্লাস।"),
    role: L("Founder", "প্রতিষ্ঠাতা"), image: logoVintoxbd, logo: true, live: "https://vintoxbd.online" },
  { id: "portfolio", image: photoGrey, photo: true, title: "Freelancer Tachin Portfolio", kind: L("Website", "ওয়েবসাইট"), status: "progress",
    summary: L("This website: a portfolio with service ordering and WhatsApp contact.", "এই ওয়েবসাইট: সার্ভিস অর্ডার ও হোয়াটসঅ্যাপ যোগাযোগসহ পোর্টফোলিও।"),
    tech: ["React", "TypeScript", "Vite", "CSS"],
    features: [L("Dark and light themes", "ডার্ক ও লাইট থিম"), L("Service order and cost estimate", "সার্ভিস অর্ডার ও খরচের হিসাব")],
    github: "https://github.com/freelancertachin-cpu/Freelancer-Tachin-Protfolio" },
  { id: "vintorex-shop", title: "VintoreX Shop", kind: L("E-commerce", "ই-কমার্স"), status: "unconfirmed",
    summary: L("Online retail for fashion, tech accessories and lifestyle goods, delivered across Bangladesh.", "ফ্যাশন, টেক এক্সেসরিজ ও লাইফস্টাইল পণ্যের অনলাইন দোকান, সারা বাংলাদেশে ডেলিভারি।"),
    image: logoVintorex, logo: true, live: "https://vintorex.sellbd.shop" },
  { id: "hostora-bd", title: "Hostora BD", kind: L("Hosting", "হোস্টিং"), status: "unconfirmed",
    summary: L("A web hosting project.", "একটি ওয়েব হোস্টিং প্রজেক্ট।"), role: L("Developer", "ডেভেলপার"), image: logoHostora },
  { id: "tachimail", title: "TachiMail", kind: L("Temporary email", "টেম্প মেইল"), status: "unconfirmed",
    summary: L("A free temporary email service: get an address in seconds, with no account or password.", "ফ্রি টেম্পোরারি ইমেইল সার্ভিস: অ্যাকাউন্ট বা পাসওয়ার্ড ছাড়াই কয়েক সেকেন্ডে ঠিকানা।"),
    role: L("Developer", "ডেভেলপার"), image: logoTachimail, live: "https://tachimail.web.app" },
  { id: "tachinick", title: "TachiNick", status: "unconfirmed",
    summary: L("Your name. Your style.", "আপনার নাম, আপনার স্টাইল।"), role: L("Developer", "ডেভেলপার"), image: logoTachinick },
  { id: "nirapod-world", title: "Nirapod World", status: "unconfirmed" },
  { id: "traceless", title: "TraceLess", status: "unconfirmed",
    summary: L("Remove digital traces. Keep your content.", "ডিজিটাল ট্রেস মুছুন, কন্টেন্ট রাখুন।"), image: logoTraceless, logo: true },
  { id: "tachin-ai", image: photoBw, photo: true, title: "Tachin AI", kind: L("AI automation", "এআই অটোমেশন"), status: "unconfirmed",
    summary: L("A self-owned AI server for language processing, automation and business workflows.", "ভাষা প্রক্রিয়াকরণ, অটোমেশন ও ব্যবসায়িক ওয়ার্কফ্লোর জন্য নিজস্ব এআই সার্ভার।"),
    tech: ["React", "Express", "Node.js", "Tailwind CSS", "Gemini API"],
    live: "https://tachin-ai-server--tachinahmed.replit.app/" },
  { id: "vintorex-resell", title: "Vintorex Resell", kind: L("Reselling network", "রিসেলিং নেটওয়ার্ক"), status: "unconfirmed",
    summary: L("A reselling network for curated products with transparent, competitive deals.", "বাছাই করা পণ্যের রিসেলিং নেটওয়ার্ক, স্বচ্ছ ও প্রতিযোগিতামূলক লেনদেন।"),
    image: logoResell, logo: true, live: "https://www.facebook.com/share/1CTXf5tgbw/", liveLabel: fb },
];

export const CASE_STUDIES: { title: string; challenge: Text; approach: Text; outcome: Text }[] = [
  { title: "Freelancer Tachin Portfolio",
    challenge: L("The earlier site was heavy with effects and mixed demo content with real information.", "আগের সাইট অতিরিক্ত ইফেক্টে ভারী ছিল এবং ডেমো কন্টেন্ট আসল তথ্যের সাথে মিশে ছিল।"),
    approach: L("Rebuilt in React with one content file, plain CSS, and ordering through WhatsApp and Send Money.", "একটি কন্টেন্ট ফাইল, সাধারণ CSS এবং হোয়াটসঅ্যাপ ও সেন্ড মানির মাধ্যমে অর্ডার রেখে React-এ নতুন করে তৈরি।"),
    outcome: L("Runtime libraries reduced from 12 to 2. Live results are not measured yet.", "রানটাইম লাইব্রেরি ১২ থেকে ২-এ নেমেছে। লাইভ ফলাফল এখনো মাপা হয়নি।") },
];

export const EXPERIENCE: { role: Text; place: Text; period: Text; points: Text }[] = [
  { role: L("Founder", "প্রতিষ্ঠাতা"), place: L("VintoxBd IT Institute", "VintoxBd IT Institute"), period: L("Start year to be added", "শুরুর সাল যোগ করতে হবে"),
    points: L("Developing digital services, exploring new technologies and creating opportunities through digital projects.", "ডিজিটাল সেবা উন্নয়ন, নতুন প্রযুক্তি অনুসন্ধান এবং প্রজেক্টের মাধ্যমে সুযোগ তৈরি।") },
  { role: L("Developer and digital creative", "ডেভেলপার ও ডিজিটাল ক্রিয়েটিভ"), place: L("Freelancer Tachin", "ফ্রিল্যান্সার তাছিন"), period: L("3+ years", "৩+ বছর"),
    points: L("Work across technology, digital marketing and business development.", "প্রযুক্তি, ডিজিটাল মার্কেটিং ও বিজনেস ডেভেলপমেন্টে কাজ।") },
];

/** Add dated milestones, degrees, certificates and real client quotes here. */
export const TIMELINE: { year: string; title: Text }[] = [];
export const EDUCATION: { title: string; place: Text; period: string }[] = [
  { title: "Al-Amin Ideal School & College", place: L("Islampur, Dhamrai, Dhaka, Bangladesh", "ইসলামপুর, ধামরাই, ঢাকা, বাংলাদেশ"), period: "" },
];

/** Add a certificate only after its date and issuer are confirmed. */
export const CERTIFICATES: { id: string; image: string; title: Text; issuer: string; year: string; about: Text }[] = [];
export const TESTIMONIALS: { quote: string; author: string; context: string }[] = [];

export const TIME_SLOTS = ["10:00 AM", "02:00 PM", "04:30 PM", "07:00 PM", "09:30 PM"];

export const SOCIALS = [
  { name: "GitHub", icon: "github" as IconName, link: "https://github.com/freelancertachin-cpu" },
  { name: "LinkedIn", icon: "linkedin" as IconName, link: "https://linkedin.com/in/freelancer-tachin-343906372/" },
  { name: "X", icon: "x" as IconName, link: "https://x.com/Tachin101" },
  { name: "YouTube", icon: "youtube" as IconName, link: "https://youtube.com/@FreelancerTachin" },
  { name: "TikTok", icon: "tiktok" as IconName, link: "https://tiktok.com/@freelancer.tachin" },
  { name: "SoundCloud", icon: "soundcloud" as IconName, link: "https://soundcloud.com/freelancer-tachin" },
  { name: "Twitch", icon: "twitch" as IconName, link: "https://twitch.tv/freelancertachin" },
  { name: "Facebook", icon: "facebook" as IconName, link: "https://www.facebook.com/ravit.boss.2024/" },
  { name: "WhatsApp", icon: "whatsapp" as IconName, link: "https://wa.me/8801790735166" },
];

export const UI = {
  experience: L("Experience", "অভিজ্ঞতা"),
   projects: L("Projects", "প্রজেক্ট"), skillsNav: L("Skills", "দক্ষতা"), more: L("More", "আরও"),
  cases: L("Case studies", "কেস স্টাডি"), timeline: L("Timeline", "টাইমলাইন"), education: L("Education", "শিক্ষা"), certificates: L("Certificates", "সার্টিফিকেট"), clients: L("Testimonials", "মতামত"),
  hi: L("Hi, I\u2019m", "হ্যালো, আমি"), headline: L("I build useful digital products.", "আমি কার্যকর ডিজিটাল পণ্য তৈরি করি।"),
  viewProjects: L("View projects", "প্রজেক্ট দেখুন"), contactMe: L("Contact me", "যোগাযোগ করুন"), scroll: L("Scroll", "স্ক্রল"), toTop: L("Back to top", "উপরে যান"),
  askQuote: L("Ask for a quote", "কোটেশন চান"), otherServices: L("Priced on request", "আলোচনা সাপেক্ষে মূল্য"),
  all: L("All", "সব"), role: L("My role", "আমার ভূমিকা"), roleMissing: L("To be added", "যোগ করতে হবে"), features: L("Key features", "প্রধান ফিচার"),
  noDetails: L("Description to be added.", "বিবরণ যোগ করতে হবে।"), live: L("Live site", "লাইভ সাইট"), source: L("GitHub", "GitHub"), noShot: L("Screenshot to be added", "স্ক্রিনশট যোগ করতে হবে"),
  challenge: L("Challenge", "সমস্যা"), approach: L("Approach", "সমাধানের পথ"), outcome: L("Outcome", "ফলাফল"),
  phCases: L("Case studies for other projects will be added once their details are confirmed.", "অন্য প্রজেক্টের তথ্য নিশ্চিত হলে কেস স্টাডি যোগ হবে।"),
  phTimeline: L("Dated milestones to be added.", "সালসহ মাইলস্টোন যোগ করতে হবে।"), phEducation: L("Education details to be added.", "শিক্ষাগত তথ্য যোগ করতে হবে।"),
  phCertificates: L("Certificates and achievements to be added.", "সার্টিফিকেট ও অর্জন যোগ করতে হবে।"), phClients: L("Client feedback will appear here once shared with permission.", "অনুমতি পাওয়া ক্লায়েন্ট মতামত এখানে দেখানো হবে।"),
  skip: L("Skip to content", "মূল অংশে যান"), menu: L("Menu", "মেনু"), close: L("Close", "বন্ধ করুন"),
  about: L("About", "পরিচিতি"), services: L("Services", "সার্ভিস"), contact: L("Contact", "যোগাযোগ"),
  themeDark: L("Use dark theme", "ডার্ক থিম"), themeLight: L("Use light theme", "লাইট থিম"),
  resume: L("Download résumé", "রেজুমে ডাউনলোড"),
  
  email: L("Email", "ইমেইল"), 
  details: L("Project details", "বিস্তারিত"), builtWith: L("Built with", "ব্যবহৃত প্রযুক্তি"),
  servicesIntro: L("Starting prices. 1 USD = 130 BDT. Add one or more services to order them together.", "শুরুর মূল্য। ১ ডলার = ১৩০ টাকা। একাধিক সার্ভিস যোগ করে একসাথে অর্ডার করতে পারেন।"),
  add: L("Add", "যোগ করুন"), added: L("Added", "যোগ হয়েছে"),
  estimator: L("Estimate a website", "ওয়েবসাইটের খরচ হিসাব করুন"), siteType: L("Website type", "ওয়েবসাইটের ধরন"), extras: L("Extras", "অতিরিক্ত ফিচার"),
  estimate: L("Estimate", "আনুমানিক খরচ"), addEstimate: L("Add estimate", "হিসাবটি যোগ করুন"),
  selected: L("selected", "টি নির্বাচিত"), clear: L("Clear", "মুছুন"), sendOrder: L("Order on WhatsApp", "হোয়াটসঅ্যাপে অর্ডার"), pay: L("Pay now", "পেমেন্ট করুন"),
  
  contactTitle: L("Tell me about your project", "আপনার প্রজেক্ট সম্পর্কে বলুন"),
  contactNote: L("This opens WhatsApp with your message ready. Nothing is sent until you press send there.", "এটি আপনার বার্তাসহ হোয়াটসঅ্যাপ খুলবে। সেখানে সেন্ড চাপার আগে কিছু পাঠানো হবে না।"),
  yourName: L("Your name", "আপনার নাম"), topic: L("What do you need?", "কী প্রয়োজন?"), call: L("A call to discuss", "আলোচনার জন্য কল"), other: L("Something else", "অন্য কিছু"),
  date: L("Preferred date", "পছন্দের তারিখ"), time: L("Time (Bangladesh)", "সময় (বাংলাদেশ)"), message: L("Project details", "প্রজেক্টের বিবরণ"),
  nameError: L("Enter your name.", "আপনার নাম লিখুন।"), messageError: L("Add a few words about what you need.", "আপনার প্রয়োজন সংক্ষেপে লিখুন।"), dateError: L("Choose a date from tomorrow onwards.", "আগামীকাল বা পরের তারিখ দিন।"),
  send: L("Open WhatsApp", "হোয়াটসঅ্যাপ খুলুন"),
  back: L("Back to portfolio", "পোর্টফোলিওতে ফিরুন"), payment: L("Payment", "পেমেন্ট"), total: L("Total", "মোট"), method: L("Payment method", "পেমেন্ট মাধ্যম"),
  step1: L("Open your mobile banking app and choose Send Money.", "মোবাইল ব্যাংকিং অ্যাপ খুলে সেন্ড মানি বেছে নিন।"),
  step2: L("Send to this personal number:", "এই পার্সোনাল নম্বরে পাঠান:"),
  step3: L("Enter the exact amount:", "সঠিক পরিমাণ লিখুন:"),
  step4: L("Use Tachin as the reference and confirm in the app.", "রেফারেন্সে Tachin লিখে অ্যাপে নিশ্চিত করুন।"),
  pinWarning: L("Never share your PIN or OTP with anyone. This site will never ask for them.", "আপনার পিন বা ওটিপি কাউকে দেবেন না। এই সাইট কখনো তা চাইবে না।"),
  copyNumber: L("Copy number", "নম্বর কপি"), copyAmount: L("Copy amount", "পরিমাণ কপি"), copied: L("Copied", "কপি হয়েছে"),
  txn: L("Transaction ID", "ট্রানজ্যাকশন আইডি"), txnError: L("Enter the transaction ID from your payment message (at least 6 characters).", "পেমেন্ট মেসেজের ট্রানজ্যাকশন আইডি দিন (অন্তত ৬ অক্ষর)।"),
  sendPayment: L("Send payment details", "পেমেন্টের তথ্য পাঠান"),
  payNote: L("Your order is confirmed after Tachin checks the payment.", "পেমেন্ট যাচাই করার পর অর্ডার নিশ্চিত হবে।"),
  portraitAlt: L("Portrait of Tachin Ahmed", "তাছিন আহমেদের ছবি"),
};
