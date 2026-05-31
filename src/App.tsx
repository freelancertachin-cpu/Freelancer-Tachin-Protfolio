import { useState, useEffect, useRef } from "react";
import {
  Code,
  Palette,
  Megaphone,
  Video,
  PenTool,
  Database,
  TrendingUp,
  MapPin,
  Mail,
  Phone,
  Check,
  Copy,
  ExternalLink,
  Trash2,
  ShoppingCart,
  MessageSquare,
  Globe,
  Award,
  ThumbsUp,
  Eye,
  Star,
  Layers,
  ArrowRight,
  ArrowLeft,
  X as XIcon,
  HelpCircle,
  Search,
  Sun,
  Moon,
  Download
} from "lucide-react";
import { REVIEWS, PROJECTS, SERVICES, SOCIALS, STATS, Service, Project } from "./data";
import ThreeDCharacter from "./components/ThreeDCharacter";
import ReviewsMarquee from "./components/ReviewsMarquee";
import PaymentModal from "./components/PaymentModal";
import ProjectDetailsModal from "./components/ProjectDetailsModal";
import CustomCursor from "./components/CustomCursor";
import { motion, AnimatePresence } from "motion/react";
import { TRANSLATIONS, PROJECTS_TRANSLATED, SERVICES_TRANSLATED, STATS_TRANSLATED } from "./translations";

const getSocialPlatformDetails = (name: string) => {
  switch (name.toLowerCase()) {
    case "x":
    case "xicon":
      return {
        colorClass: "bg-black/40 text-white border-white/10 hover:border-white hover:bg-neutral-900 hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        )
      };
    case "linkedin":
    case "linkedinicon":
      return {
        colorClass: "bg-[#0077B5]/10 text-slate-200 border-[#0077B5]/20 hover:border-[#0077b5] hover:bg-[#0077B5] hover:text-white hover:shadow-[0_0_15px_rgba(0,119,181,0.3)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        )
      };
    case "tiktok":
    case "tiktokicon":
      return {
        colorClass: "bg-black/35 text-slate-200 border-white/10 hover:border-pink-500 hover:bg-black hover:text-white hover:shadow-[0_0_15px_rgba(255,0,80,0.5)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.06 1.63 4.2 1.05 1.15 2.5 1.83 4.02 2.05v3.83c-1.39-.17-2.74-.75-3.83-1.67-.65-.54-1.2-1.21-1.62-1.95v7.41c.04 2.21-.92 4.41-2.61 5.8-1.8 1.48-4.22 2.12-6.51 1.73-2.19-.34-4.22-1.62-5.38-3.53C1.04 15.15.53 12 1.48 9.17c.71-2.11 2.45-3.89 4.63-4.58 1.52-.48 3.16-.39 4.61.27v3.91c-.96-.47-2.09-.57-3.11-.22-.96.32-1.79 1.04-2.22 1.94-.58 1.15-.49 2.62.25 3.65.73.99 1.95 1.51 3.17 1.45 1.34-.04 2.57-.96 2.89-2.26.11-.47.14-.96.13-1.44V.02z"/>
          </svg>
        )
      };
    case "youtube":
    case "youtubeicon":
      return {
        colorClass: "bg-[#FF0000]/10 text-slate-200 border-[#FF0000]/20 hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-[0_0_15px_rgba(255,0,0,0.3)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.555A3.003 3.003 0 0 0 .5 6.163C0 8.04 0 12 0 12s0 3.96.5 5.837a3.003 3.003 0 0 0 2.11 2.108c1.87.555 9.388.555 9.388.555s7.518 0 9.388-.555a3.004 3.004 0 0 0 2.11-2.108C24 15.96 24 12 24 12s0-3.96-.5-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        )
      };
    case "facebook":
    case "facebookicon":
      return {
        colorClass: "bg-[#1877F2]/10 text-slate-200 border-[#1877F2]/20 hover:border-[#1877f2] hover:bg-[#1877F2] hover:text-white hover:shadow-[0_0_15px_rgba(24,119,242,0.3)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
          </svg>
        )
      };
    case "whatsapp":
    case "whatsappicon":
      return {
        colorClass: "bg-[#25D366]/10 text-slate-200 border-[#25D366]/20 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-[0_0_15px_rgba(37,211,102,0.3)]",
        icon: (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.012 2c-5.506 0-9.988 4.477-9.988 9.975 0 2.012.597 3.878 1.625 5.434L2 22l4.81-1.572c1.48.826 3.183 1.3 4.99 1.3 5.506 0 10.011-4.477 10.011-9.975C21.811 6.477 17.518 2 12.012 2zm5.49 14.54c-.23.63-.98 1.15-1.57 1.25-.51.1-1.12.16-3.23-.71-2.7-1.11-4.43-3.83-4.56-4.01-.13-.18-1.07-1.42-1.07-2.71 0-1.29.67-1.92.91-2.19.24-.27.53-.33.71-.33.18 0 .36.01.51.02.16.01.37-.06.58.45.22.52.74 1.83.8 1.95.07.13.11.28.02.46-.08.18-.13.3-.26.45-.13.15-.27.34-.39.46-.14.15-.29.31-.12.6.17.29.74 1.22 1.59 1.98.14.13.88.75 1.57.81.69.06.87-.2.95-.31.08-.11.36-.42.54-.65.2-.23.36-.18.57-.1.21.08 1.34.63 1.57.74.23.11.38.16.44.27.06.11.06.63-.17 1.26z"/>
          </svg>
        )
      };
    default:
      return {
        colorClass: "bg-white/5 text-slate-200 border-white/10 hover:border-purple-500 hover:bg-purple-950/50",
        icon: (
          <svg className="w-4 h-4 fill-none stroke-current shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        )
      };
  }
};

export default function App() {
  // Navigation & Page routing state
  const [activeTab, setActiveTab] = useState<"home" | "payment">("home");
  const [projectSearchQuery, setProjectSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "featured" | "ecommerce" | "branding">("all");
  const [projectSortBy, setProjectSortBy] = useState<"featured" | "newest">("featured");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  
  // Theme state: dark (default) or light (high-contrast light theme)
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("portfolio_theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    localStorage.setItem("portfolio_theme", theme);
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  // Language State: "en" or "bn"
  const [lang, setLang] = useState<"en" | "bn">(() => {
    const saved = localStorage.getItem("portfolio_lang");
    return saved === "bn" ? "bn" : "en";
  });

  useEffect(() => {
    localStorage.setItem("portfolio_lang", lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  // Automatic high-fidelity client-side PDF document generator
  const [isDownloadingResume, setIsDownloadingResume] = useState(false);

  const handleDownloadResume = async () => {
    setIsDownloadingResume(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Dimension mappings
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Top Header Backdrop
      doc.setFillColor(11, 4, 20);
      doc.rect(0, 0, pageWidth, 52, "F");

      // Dynamic aesthetic color bars on very top edge
      doc.setFillColor(139, 92, 246);
      doc.rect(0, 0, pageWidth / 2, 4, "F");
      doc.setFillColor(236, 72, 153);
      doc.rect(pageWidth / 2, 0, pageWidth / 2, 4, "F");

      // Author Title branding text
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text("TACHIN AHMED RION", 15, 18);

      doc.setTextColor(244, 180, 26);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("FOUNDER / DIGITAL MEDIA CRAFTSMAN / AUTONOMOUS AI OWNER", 15, 25);

      // Contact detail lines
      doc.setTextColor(215, 215, 225);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text("Email: hackeristhekonar@gmail.com  |  Portfolio: https://tachin-ahmed.com", 15, 33);
      doc.text("Location: Dhaka, Bangladesh  |  WhatsApp Hotline: Active Online Support", 15, 38);
      doc.text("Operational Projects: Tachin AI Server, VintoreX Shop, Vintoxbd, Vintorex Resell Networks", 15, 43);

      let y = 65;

      // Consistent Section builder
      const addHeaderSection = (title: string) => {
        doc.setFillColor(139, 92, 246);
        doc.rect(15, y - 4, 3, 5, "F");

        doc.setTextColor(11, 4, 20);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text(title.toUpperCase(), 21, y);

        doc.setDrawColor(220, 225, 235);
        doc.setLineWidth(0.3);
        doc.line(15, y + 2.5, pageWidth - 15, y + 2.5);
        y += 11;
      };

      // 1. Executive overview block
      addHeaderSection("Professional Summary & Vision");
      doc.setTextColor(60, 60, 70);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const summaryLines = doc.splitTextToSize(
        "Tachin Ahmed Rion runs comprehensive digital commerce and self-hosted automation channels. Operating directly for international and desktop-responsive frameworks, he engineers premium interactive digital structures, bullet-proof mobile checkout tunnels, and smart AI servers designed to rank fast, look exquisite, and convert every digital footprint. Over 2,000+ satisfied clients worldwide have collaborated with Tachin's custom agency solutions.",
        pageWidth - 30
      );
      doc.text(summaryLines, 15, y);
      y += summaryLines.length * 4.5 + 6;

      // 2. Technical Stack Competency Matrix
      addHeaderSection("Expertise & Mastery Matrix");
      doc.setTextColor(60, 60, 70);

      const skillsGrid = [
        { cat: "Web application engineering:", tools: "React 19, Node.js, Express, TypeScript, Vite.js, REST APIs, WebSockets" },
        { cat: "Marketing & optimizations:", tools: "SMM Panel Integration, Facebook Conversions, Auditing, Targeted Campaigns" },
        { cat: "Visual crafts & designs:", tools: "Cinematic Video Editing, Branding Guidelines, Vector Illustration, Custom Lookbooks" },
        { cat: "Client services:", tools: "Instant Support, Custom WhatsApp checkout gateways, Conversion Rate Tuning" }
      ];

      skillsGrid.forEach((sk) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.text(`* ${sk.cat}`, 15, y);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(sk.tools, 65, y);
        y += 5.5;
      });
      y += 5;

      // 3. Featured Projects Showcase
      addHeaderSection("Production Projects Showcase");

      const projectsData = [
        {
          name: "1. Tachin AI Server (Self-Hosted Intelligence)",
          tech: "React, Express, Node.js, WebSockets, Gemini API",
          desc: "A powerful, self-owned AI server delivering advanced NLP features, automated triggers, and smart reporting widgets. Fully calibrated for secure business automation without monthly subscription reliance."
        },
        {
          name: "2. VintoreX Shop (Premium Lifestyle E-Commerce)",
          tech: "React, Vite, Tailwind CSS, WhatsApp API Integration",
          desc: "Speed-tuned digital showcase presenting high-end apparel and gear across Bangladesh. Integrated with direct 1-click cart flows, WhatsApp order builders, and streamlined manual payment guides."
        },
        {
          name: "3. Vintoxbd (Brand & Lookbook Merchandise Portal)",
          tech: "Branding Kits, Styled Lookbooks, Copywriting",
          desc: "Interactive visual lookbooks replacing standard list displays. Incorporates user social engagement and customer-specific product feedback arrays directly to accelerate brand trust."
        }
      ];

      projectsData.forEach((prj) => {
        doc.setTextColor(11, 4, 20);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.text(prj.name, 15, y);

        doc.setTextColor(139, 92, 246);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.text(`[${prj.tech}]`, pageWidth - 15, y, { align: "right" });

        y += 4;

        doc.setTextColor(80, 80, 90);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        const pDesc = doc.splitTextToSize(prj.desc, pageWidth - 30);
        doc.text(pDesc, 15, y);
        y += pDesc.length * 4.2 + 5;
      });

      y += 2;
      doc.setFillColor(250, 245, 255);
      doc.setDrawColor(233, 213, 255);
      doc.rect(15, y, pageWidth - 30, 16, "FD");

      doc.setTextColor(107, 33, 168);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.text("GLOBAL TRUST MATRIX VERIFICATION", 20, y + 5);

      doc.setTextColor(80, 80, 90);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text("Completed over 2,000+ orders across United States, France, Germany, Singapore, and Australia with high conversion rates.", 20, y + 10);

      // Aesthetic dark colored footer decoration
      doc.setFillColor(11, 4, 20);
      doc.rect(0, pageHeight - 15, pageWidth, 15, "F");

      doc.setFillColor(139, 92, 246);
      doc.rect(0, pageHeight - 15, pageWidth / 2, 1.5, "F");
      doc.setFillColor(236, 72, 153);
      doc.rect(pageWidth / 2, pageHeight - 15, pageWidth / 2, 1.5, "F");

      doc.setTextColor(180, 180, 200);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text("Generated directly via browser engine client sandbox. All rights reserved (c) 2026.", 15, pageHeight - 6);
      doc.text("https://tachin-ahmed.com", pageWidth - 15, pageHeight - 6, { align: "right" });

      doc.save("Tachin_Ahmed_Rion_Resume.pdf");

      if (setToastMessage) {
        setToastMessage(lang === "bn" ? "রেজুমে পিডিএফ ডাউনলোড সফল হয়েছে!" : "Resume PDF downloaded successfully!");
      }

    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsDownloadingResume(false);
    }
  };

  // Checkout detail state
  const [checkoutService, setCheckoutService] = useState<Service | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"bkash" | "nagad" | "rocket">("bkash");
  const [paymentPageStep, setPaymentPageStep] = useState<1 | 2>(1);
  const [transactionId, setTransactionId] = useState("");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  
  // Custom interactive cart state
  const [cart, setCart] = useState<Service[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Status Notification popup
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic status order input box state
  const [orderQuery, setOrderQuery] = useState("");
  const [orderServiceType, setOrderServiceType] = useState("Web Development");

  // Counter values for anim
  const [animatedStats, setAnimatedStats] = useState(STATS.map(() => 0));

  // Dynamic Typed Text inside Hero Effect
  const [typedRole, setTypedRole] = useState("");
  const roles = lang === "bn"
    ? ["ওয়েব অ্যাপ ডেভেলপার", "প্রফেশনাল ডিজাইনার", "ডিজিটাল মার্কেটার", "ভিডিও এডিটর", "এসএমএম স্পেশালিস্ট"]
    : ["Web App Developer", "Professional Designer", "Digital Marketer", "Video Editor", "SMM Specialist"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);


  // Stats Counter Animation activator on scroll
  useEffect(() => {
    const startValues = STATS.map(() => 0);
    const duration = 1500; // ms
    const intervals = 30; // iterations
    const stepTime = duration / intervals;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const currentValues = STATS.map((stat) => {
        const target = stat.value;
        const current = Math.min(Math.round((target / intervals) * currentStep), target);
        return current;
      });
      setAnimatedStats(currentValues);
      
      if (currentStep >= intervals) {
        clearInterval(timer);
        // Ensure final counts are exact
        setAnimatedStats(STATS.map((s) => s.value));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Text Typing Animation Logic
  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = roles[roleIndex];
      if (isDeleting) {
        setTypedRole(currentPhrase.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        setTypedRole(currentPhrase.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        if (charIndex + 1 === currentPhrase.length) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    };

    const speed = isDeleting ? 40 : 100;
    const typingTimer = setTimeout(handleTyping, speed);
    return () => clearTimeout(typingTimer);
  }, [charIndex, isDeleting, roleIndex]);

  // Toast notifier helper
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Clipboard copies
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copied successfully! ✅`);
  };

  // Adding item to dynamic interactive cart
  const addToCart = (service: Service) => {
    if (cart.find((item) => item.id === service.id)) {
      showToast(`${service.name} is already in your cart! 🛍️`);
      return;
    }
    setCart((prev) => [...prev, service]);
    showToast(`Added ${service.name} to checkout cart! Let's scale up. 🚀`);
  };

  // Removing standard item from dynamic cart
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast("Item removed from your cart.");
  };

  // Custom prompt validation triggers
  const validateAndProceedOrder = () => {
    const orderText = `Hi Tachin! I want to start an order with your team.\n\n*Service Type:* ${orderServiceType}\n*Provided Details:* ${orderQuery || "Looking to scale my brand soon."}`;
    const encoded = encodeURIComponent(orderText);
    const waUrl = `https://wa.me/8801790735166?text=${encoded}`;
    window.open(waUrl, "_blank");
  };

  // Initiating direct buy and show payment panel
  const handlePurchaseNow = (service: Service) => {
    setCheckoutService(service);
    setPaymentPageStep(1);
    setActiveTab("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Payment instruction verification WhatsApp compiler
  const handleVerifyPayment = () => {
    if (!transactionId.trim()) {
      showToast("⚠️ Please enter a valid Transaction ID before verifying.");
      return;
    }
    if (transactionId.trim().length < 6) {
      showToast("⚠️ Invalid Transaction ID format. Minimum 6 characters required.");
      return;
    }

    const compiledMessage = `Hello Freelancer Tachin,\n\nI have successfully initiated a payment for *${checkoutService?.name}*.\n\n*Selected Gateway:* ${paymentMethod.toUpperCase()} (Personal Send Money)\n*Sent Amount:* ৳${checkoutService?.priceBDT} BDT / $${checkoutService?.priceUSD} USD\n*Transaction ID (TxnID):* ${transactionId.trim()}\n\nPlease verify my order and confirm back as soon as possible. Thank you!`;
    const finalWhatsAppLink = `https://wa.me/8801790735166?text=${encodeURIComponent(compiledMessage)}`;
    
    // Redirect to whatsapp with instructions
    window.open(finalWhatsAppLink, "_blank");
    showToast("Submitting payment request to Tachin's direct WhatsApp! 🚀");
  };

  // Success handler dispatched by high-fidelity Payment Modal
  const handlePaymentModalSuccess = (txId: string, payMethod: string, customerPhone?: string) => {
    setIsPaymentModalOpen(false);
    setTransactionId(txId);
    setPaymentMethod(payMethod as any);
    
    const compiledMessage = `Hello Freelancer Tachin,\n\nI want to confirm my order on your website:\n\n*Service Name:* ${checkoutService?.name}\n*Payment Gateway:* ${payMethod.toUpperCase()} (Send Money)\n*Sent Amount:* ৳${checkoutService?.priceBDT} BDT / $${checkoutService?.priceUSD} USD\n*Transaction ID (TxnID):* ${txId}\n\nPlease verify my payment and start processing my order. Thank you!`;
    const finalWhatsAppLink = `https://wa.me/8801790735166?text=${encodeURIComponent(compiledMessage)}`;
    
    // Open WhatsApp
    window.open(finalWhatsAppLink, "_blank");
    showToast(`Order logged using ${payMethod.toUpperCase()}! Opening verification in WhatsApp... 🚀`);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Code": return <Code className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors" />;
      case "Palette": return <Palette className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" />;
      case "Megaphone": return <Megaphone className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />;
      case "Video": return <Video className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors" />;
      case "PenTool": return <PenTool className="w-6 h-6 text-indigo-400 group-hover:text-indigo-300 transition-colors" />;
      case "Database": return <Database className="w-6 h-6 text-teal-400 group-hover:text-teal-300 transition-colors" />;
      case "TrendingUp": return <TrendingUp className="w-6 h-6 text-amber-400 group-hover:text-amber-300 transition-colors" />;
      default: return <Layers className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070110] text-[#f7f5ff] font-sans selection:bg-purple-600 selection:text-white transition-opacity duration-300">
      
      {/* Premium Trail Cursor */}
      <CustomCursor />

      {/* Dynamic Backdrops / Glow Orbs */}
      <div className="absolute top-0 left-0 w-full h-[100vh] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[5%] w-[35vw] h-[35vw] rounded-full blur-[140px] glow-spot-1 opacity-70" />
        <div className="absolute top-[30%] right-[-10%] w-[30vw] h-[30vw] rounded-full blur-[150px] glow-spot-2 opacity-50" />
        <div className="absolute bottom-0 left-[20%] w-[40vw] h-[40vw] rounded-full blur-[160px] glow-spot-3 opacity-30" />
      </div>

      {/* Floating Header */}
      <header className="sticky top-0 w-full z-40 bg-[#070110]/80 backdrop-blur-xl border-b border-purple-950/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo and signature */}
            <div 
              onClick={() => setActiveTab("home")} 
              className="text-2xl font-display font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent cursor-pointer select-none hover:opacity-90 active:scale-95 transition-all"
            >
              Tachin Ahmed<span className="text-amber-400 text-sm align-super font-mono">®</span>
            </div>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
              <span className="w-1.5 h-1.5 mr-1.5 bg-green-500 rounded-full animate-ping" />
              {t.hire_badge}
            </span>
          </div>

          <nav className="flex items-center gap-2 sm:gap-4 lg:gap-6">
            {activeTab === "home" ? (
              <>
                <a href="#about" className="text-sm font-medium text-purple-200/70 hover:text-white transition-colors py-2 px-3">{t.nav_about}</a>
                <a href="#services" className="text-sm font-medium text-purple-200/70 hover:text-white transition-colors py-2 px-3">{t.nav_services}</a>
                <a href="#projects" className="text-sm font-medium text-purple-200/70 hover:text-white transition-colors py-2 px-3 flex items-center gap-1">{t.nav_projects}</a>
                <a href="#order" className="hidden md:inline-flex text-sm font-medium text-purple-200/70 hover:text-white transition-colors py-2 px-3">{t.nav_order}</a>
              </>
            ) : (
              <button 
                onClick={() => setActiveTab("home")}
                className="text-sm font-medium text-purple-300 hover:text-white flex items-center gap-2 bg-purple-950/45 border border-purple-500/25 rounded-xl px-4 py-2 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> {t.nav_back}
              </button>
            )}

            {/* Elegant Resume Download Navbar Button */}
            <button
              onClick={handleDownloadResume}
              disabled={isDownloadingResume}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl bg-purple-950/45 border border-purple-500/25 hover:border-purple-400/50 text-purple-200 hover:text-white hover:bg-purple-900/30 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              title={isDownloadingResume ? t.btn_downloading : t.btn_download_resume}
            >
              <Download className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              {isDownloadingResume ? t.btn_downloading : t.btn_download_resume}
            </button>

            {/* Language Toggle Slider Pill */}
            <div className="relative p-1 rounded-full bg-purple-950/45 border border-purple-900/50 flex items-center justify-between gap-1 h-[42px] select-none shadow-inner shrink-0 scale-90 sm:scale-100 origin-center">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 text-xs font-mono font-bold rounded-full transition-all cursor-pointer ${lang === "en" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-900/40" : "text-purple-300 hover:text-white"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("bn")}
                className={`px-2.5 py-1 text-xs font-mono font-bold rounded-full transition-all cursor-pointer ${lang === "bn" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-900/40" : "text-purple-300 hover:text-white"}`}
              >
                বাং
              </button>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-full bg-purple-950/40 border border-purple-900 hover:border-purple-500 text-purple-300 hover:text-purple-100 transition-all cursor-pointer flex items-center justify-center shrink-0 scale-90 sm:scale-100 origin-center"
              title={theme === "dark" ? "Switch to High-Contrast Light Theme" : "Switch to Dark Theme"}
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Shopping Cart Trigger Indicator */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-purple-950/40 border border-purple-900 hover:border-purple-500 text-purple-300 hover:text-purple-100 transition-all cursor-pointer"
              aria-label="View Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-[10px] bg-amber-400 text-purple-950 rounded-full font-bold animate-bounce">
                  {cart.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Main View Area */}
      <AnimatePresence mode="wait">
        {activeTab === "home" ? (
          <motion.main
            key="home"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10 max-w-7xl mx-auto px-6"
          >
          
          {/* Hero Section */}
          <section className="py-12 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-80px)]">
            
            {/* Left side text items */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-center lg:text-left z-10 order-2 lg:order-1">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2">
                <span className="text-xs sm:text-sm font-mono tracking-[4px] uppercase text-purple-400 font-bold bg-purple-950/40 px-3 py-1.5 rounded-full border border-purple-500/20">
                  {t.spotlight}
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
                {t.title_regular} <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent italic">
                  {t.title_gradient}
                </span>
              </h1>
              <p className="text-sm font-mono tracking-widest uppercase text-amber-300 font-bold flex items-center justify-center lg:justify-start gap-2">
                <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
                {t.founder_tag}
              </p>
              <p className="text-purple-100/75 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
                {t.hero_description}
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#services"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 rounded-2xl text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-400/40 transform hover:-translate-y-1 active:translate-y-0 transition-all font-display text-sm tracking-wide text-center w-full sm:w-auto"
                >
                  {t.btn_explore}
                </a>
                <a
                  href="#order"
                  className="px-8 py-4 bg-white/5 border border-white/10 hover:border-purple-500/40 rounded-2xl text-purple-200 hover:text-white font-semibold hover:bg-white/10 transition-all font-display text-sm tracking-wide text-center w-full sm:w-auto"
                >
                  {t.btn_whatsapp_order}
                </a>
                <button
                  onClick={handleDownloadResume}
                  disabled={isDownloadingResume}
                  className="px-8 py-4 bg-purple-950/40 border border-purple-500/30 hover:border-purple-400/60 rounded-2xl text-purple-200 hover:text-white font-semibold flex items-center justify-center gap-2 transform hover:-translate-y-1 active:translate-y-0 transition-all font-display text-sm tracking-wide text-center w-full sm:w-auto cursor-pointer disabled:opacity-55"
                >
                  <Download className="w-4 h-4 text-pink-400 shrink-0" />
                  {isDownloadingResume ? t.btn_downloading : t.btn_download_resume}
                </button>
              </div>

              {/* Homepage Hero Original Branded Vector Connections line */}
              <div className="flex flex-col gap-2.5 mt-2 text-center lg:text-left">
                <span className="text-[10px] font-mono tracking-widest uppercase text-purple-400 font-extrabold">{t.connect_instantly}</span>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  {SOCIALS.map((soc) => {
                    const brand = getSocialPlatformDetails(soc.name);
                    return (
                      <a
                        key={`hero-${soc.name}`}
                        href={soc.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 hover:scale-110 shadow-sm ${brand.colorClass}`}
                        title={`Follow Tachin on ${soc.name}`}
                      >
                        {brand.icon}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Middle: 3D interactive tracked character container */}
            <div className="lg:col-span-4 flex items-center justify-center z-10 order-1 lg:order-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-radial from-purple-500/10 to-transparent blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
                <ThreeDCharacter />
                <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 bg-purple-950/80 border border-purple-500/20 px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-mono text-purple-300 tracking-wider flex items-center gap-2 backdrop-blur-md opacity-70 group-hover:opacity-100 transition-opacity">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  {t.moves_hover}
                </div>
              </div>
            </div>

            {/* Right side display meta info items */}
            <div className="lg:col-span-3 flex flex-col gap-8 justify-center z-10 order-3 text-center lg:text-left">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-purple-500/20 transition-all hover:bg-white/10 group">
                <p className="text-[10px] font-mono uppercase tracking-[2px] text-amber-300">A Creative</p>
                <div className="mt-1 h-8 sm:h-9">
                  <span className="text-xl sm:text-2xl font-display font-black text-white">
                    {typedRole}
                  </span>
                </div>
                <div className="mt-4 flex gap-4 text-xs font-mono text-purple-300">
                  <span>UI Aesthetics</span>
                  <span className="text-purple-400">/</span>
                  <span>Conversion Code</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 justify-center items-center lg:items-start">
                <div className="flex gap-1.5 text-amber-400 text-sm">
                  <Star className="fill-amber-400 w-4 h-4" />
                  <Star className="fill-amber-400 w-4 h-4" />
                  <Star className="fill-amber-400 w-4 h-4" />
                  <Star className="fill-amber-400 w-4 h-4" />
                  <Star className="fill-amber-400 w-4 h-4" />
                </div>
                <p className="text-xs text-white/50 font-mono tracking-wider">
                  {t.trusted_by}
                </p>
              </div>
            </div>

          </section>

          {/* Stats Bar Counters */}
          <section className="py-16 border-t border-b border-purple-950/40 my-10 bg-purple-950/15 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5 mix-blend-color-dodge" />
            <div className="relative text-center grid grid-cols-2 md:grid-cols-5 gap-8">
              {STATS.map((stat, idx) => (
                <div key={stat.label} className="flex flex-col items-center justify-center p-4">
                  <div className="text-3xl sm:text-4xl font-display font-black text-white bg-gradient-to-r from-purple-400 via-pink-300 to-amber-300 bg-clip-text text-transparent">
                    {animatedStats[idx].toLocaleString()}+
                  </div>
                  <div className="text-xs font-mono text-purple-200/60 mt-2 uppercase tracking-widest text-[10px]">
                    {STATS_TRANSLATED[lang][idx] || stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="py-20 scroll-mt-24" id="about">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Photo Box with custom borders & floating badge */}
              <div className="lg:col-span-5 flex justify-center relative">
                <div className="relative w-full max-w-[340px] aspect-square rounded-[36px] overflow-hidden group shadow-2xl border border-white/10 shadow-purple-500/20">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNDrm3ssMuBj_2jdvVrDjsDD_qtJrDgGqh32oU378OMSXSJASm9QiOxJUEvUHM19lGNKnntKv1eEoWC4oAB_qBvU-p82gWzOlebAHnfdTqMZrBcpVZvbRRCnfkqRgfTVgXH6EI2WdV-20Kz2fdpK_4v0TZ3QKNbn3aum-XkmJ6aHIQbqR49oLJuvx7g_g/s320/613737063_122116763583060271_1932556993178885357_n%20(1).jpg"
                    alt="Tachin Ahmed Portrait"
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 select-none referrerPolicy='no-referrer'"
                  />
                  <div className="absolute inset-0 border border-white/10 group-hover:border-purple-500/40 rounded-[36px] transition-all duration-500" />
                </div>

                {/* Floating spin exp badge */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 p-[1.5px] shadow-lg shadow-purple-500/30 animate-spin-slow">
                  <div className="w-full h-full bg-[#050008] rounded-full flex flex-col items-center justify-center text-center">
                    <span className="text-lg font-black text-white font-display">5+</span>
                    <span className="text-[8px] font-mono text-purple-300 uppercase tracking-widest font-extrabold">{t.about_exp}</span>
                  </div>
                </div>

                {/* Decorative brackets */}
                <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-purple-500 rounded-tl-xl pointer-events-none" />
                <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-purple-500 rounded-br-xl pointer-events-none" />
              </div>

              {/* Text Area & clickables */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">// Section 01</span>
                  <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
                    {t.about_title_pre} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 italic">{t.about_title_post}</span>
                  </h2>
                </div>

                <p className="text-purple-200/80 leading-relaxed font-light text-base">
                  {t.about_desc}
                </p>

                {/* Grid contact list with direct links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="https://maps.google.com/?q=Dhaka,Bangladesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 hover:translate-x-1.5 transition-all group"
                  >
                    <div className="p-3 bg-purple-950/80 rounded-xl text-purple-400 group-hover:text-purple-300">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">{t.about_address_label}</div>
                      <div className="text-sm font-semibold text-white group-hover:text-purple-200 transition-colors">{t.about_address_val}</div>
                    </div>
                  </a>

                  <a
                    href="mailto:freelancertachin@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 hover:translate-x-1.5 transition-all group"
                  >
                    <div className="p-3 bg-purple-950/80 rounded-xl text-purple-400 group-hover:text-purple-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">{t.about_mail_label}</div>
                      <div className="text-sm font-semibold text-white group-hover:text-purple-200 transition-colors">freelancertachin@gmail...</div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/8801790735166?text=Hello%20I%20want%20to%20know%20about%20your%2520service"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 hover:translate-x-1.5 transition-all group"
                  >
                    <div className="p-3 bg-purple-950/80 rounded-xl text-purple-400 group-hover:text-purple-300">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">WhatsApp</div>
                      <div className="text-sm font-semibold text-white group-hover:text-purple-200 transition-colors">+880 1790 735166</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all group">
                    <div className="p-3 bg-purple-950/80 rounded-xl text-purple-400">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">{t.about_ownership_label}</div>
                      <div className="text-sm font-semibold text-white">{t.about_ownership_val}</div>
                    </div>
                  </div>
                </div>

                {/* Crucial Clickable Social Icons list */}
                <div className="flex flex-col gap-3">
                  <div className="text-xs uppercase font-mono tracking-widest font-extrabold text-purple-300/40">
                    {t.connect_stream}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SOCIALS.map((soc) => {
                      const brand = getSocialPlatformDetails(soc.name);
                      return (
                        <a
                          key={soc.name}
                          href={soc.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs font-semibold tracking-wider uppercase border transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 ${brand.colorClass}`}
                        >
                          {brand.icon}
                          <span>{soc.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* SMM & Code Skills Section */}
          <section className="py-20 scroll-mt-24" id="skills">
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">// Section 02</span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
                {t.skills_title}
              </h2>
              <p className="text-purple-200/60 font-light text-sm sm:text-base">
                {t.skills_desc}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Group: Animated Progress Indicators */}
              <div className="lg:col-span-6 flex flex-col gap-6 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <h3 className="text-lg font-display font-bold text-white mb-2">{t.skills_competencies}</h3>
                
                {[
                  { name: lang === "bn" ? "ডিজিটাল আর্টস এবং ডিজাইন" : "Digital Arts & Design", pct: 98 },
                  { name: lang === "bn" ? "ওয়েব অ্যাপ্লিকেশন কোডিং" : "Web Application Coding", pct: 96 },
                  { name: lang === "bn" ? "এসএমএম স্ট্র্যাটেজি ও অটোমেশন" : "SMM Strategy & Automation", pct: 95 },
                  { name: lang === "bn" ? "সিনেমাটিক এডিটিং লুপস" : "Cinematic Editing Loops", pct: 88 },
                  { name: lang === "bn" ? "কনভার্সন রেট অপ্টিমাইজেশন" : "Conversion Rate Optimization", pct: 94 }
                ].map((item) => (
                  <div key={item.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline text-sm">
                      <span className="text-white/90 font-medium">{item.name}</span>
                      <span className="text-amber-400 font-mono font-bold text-xs">{item.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-purple-950/60 rounded-full overflow-hidden border border-purple-900/40">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 rounded-full"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Group: Cards Grid displaying dynamic competencies */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                {[
                  { title: lang === "bn" ? "রিয়েক্ট / ভিট" : "React / Vite", val: "96%", desc: lang === "bn" ? "স্মুথ ট্রানজিশন" : "Smooth transitions", label: lang === "bn" ? "💻 ওয়েব ডেভ" : "💻 Web Dev" },
                  { title: lang === "bn" ? "টার্গেটেড বিজ্ঞাপন" : "Target Ads", val: "98%", desc: lang === "bn" ? "ফেসবুক কনভার্সন" : "Facebook Conversion", label: lang === "bn" ? "📣 মার্কেটিং" : "📣 Marketing" },
                  { title: lang === "bn" ? "ক্রিয়েটিভ ক্রাফট" : "Creative Craft", val: "92%", desc: lang === "bn" ? "অসাধারণ ভেক্টরস" : "Stunning Vectors", label: lang === "bn" ? "🎨 ডিজাইন" : "🎨 Design" },
                  { title: lang === "bn" ? "শর্ট ফর্ম কন্টেন্ট" : "Short Form Content", val: "88%", desc: lang === "bn" ? "সিনেমাটিক রিল" : "Cinematic Reel", label: lang === "bn" ? "🎬 মিডিয়া" : "🎬 Media" }
                ].map((sk) => (
                  <div key={sk.title} className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[1%] border border-white/10 hover:border-purple-500/20 hover:bg-white/10 transition-all text-center">
                    <div className="text-[10px] font-mono text-purple-400 tracking-wider font-extrabold uppercase mb-1">{sk.label}</div>
                    <div className="text-3xl font-display font-extrabold text-amber-300">{sk.val}</div>
                    <div className="text-xs font-semibold text-white/90 mt-2">{sk.title}</div>
                    <div className="text-[10px] text-white/40 font-mono mt-1">{sk.desc}</div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* Auto Marquee Reviews Section */}
          <section className="py-20 scroll-mt-24" id="testimonials">
            <div className="text-center max-w-2xl mx-auto mb-6 flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">// Section 03</span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
                {t.testimonials_title}
              </h2>
              <p className="text-purple-200/60 font-light text-sm sm:text-base">
                {t.testimonials_desc}
              </p>
            </div>

            {/* Continuous Marquees */}
            <ReviewsMarquee lang={lang} />
          </section>

          {/* Services Selling Section */}
          <section className="py-20 scroll-mt-24" id="services">
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
              <span className="text-xs font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">// Section 04</span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
                {t.services_title}
              </h2>
              <p className="text-purple-200/60 font-light text-sm sm:text-base">
                {t.services_desc}
              </p>
              <div className="inline-flex self-center px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 font-mono text-xs font-bold uppercase tracking-wider">
                {t.services_badge}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((srv) => {
                const trans = (SERVICES_TRANSLATED as any)[lang][srv.id] || srv;
                const srvName = trans.name;
                const srvFeatures = trans.features;

                return (
                  <div
                    key={srv.id}
                    className="flex flex-col justify-between p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/40 hover:bg-white/10 transition-all duration-350 group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 duration-500" />
                    
                    <div>
                      {/* Icon container */}
                      <div className="p-4 bg-purple-950/60 rounded-2xl w-max border border-purple-500/10 mb-6 group-hover:scale-110 duration-300">
                        {getServiceIcon(srv.icon)}
                      </div>

                      <h3 className="text-xl font-display font-extrabold text-white leading-tight group-hover:text-purple-300 transition-colors">
                        {srvName}
                      </h3>

                      {/* Price structure BDT / USD */}
                      <div className="flex items-baseline gap-2 mt-4 mb-2">
                        <span className="text-3xl font-display font-black text-amber-300">
                          ৳{srv.priceBDT.toLocaleString()}
                        </span>
                        <span className="text-white/40 font-mono text-xs">BDT</span>
                      </div>
                      <div className="text-xs font-mono text-purple-300 mb-6 font-semibold">
                        ${srv.priceUSD} USD {t.services_price_equiv}
                      </div>

                      {/* Bullet features list */}
                      <ul className="flex flex-col gap-3 font-light text-sm text-purple-200/80 mb-8 border-t border-white/5 pt-6">
                        {srvFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions Buy / Add Cart */}
                    <div className="flex flex-col gap-2 pt-4 border-t border-white/5 mt-auto">
                      <button
                        onClick={() => handlePurchaseNow(srv)}
                        className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-display text-xs font-bold uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-purple-500/20 active:scale-95 duration-200 cursor-pointer text-center"
                      >
                        {t.services_buy_now}
                      </button>
                      <button
                        onClick={() => addToCart(srv)}
                        className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/15 text-purple-300 hover:text-white font-mono text-xs tracking-wider rounded-xl transition-colors cursor-pointer"
                      >
                        {t.services_add_cart}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          </section>

          {/* Selected Projects Showcase */}
          <section className="py-20 scroll-mt-24" id="projects">
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-[3px] text-purple-400 font-extrabold">// Section 05</span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
                {t.projects_title}
              </h2>
              <p className="text-purple-200/60 font-light text-sm sm:text-base">
                {t.projects_desc}
              </p>

              {/* Dynamic Projects Search Bar */}
              <div className="relative mt-5 max-w-md mx-auto w-full group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-purple-400 group-focus-within:text-purple-300 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder={t.projects_search_placeholder}
                  value={projectSearchQuery}
                  onChange={(e) => setProjectSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 bg-purple-950/20 border border-purple-900/40 text-sm text-white placeholder-purple-300/40 rounded-full focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all font-mono"
                />
                {projectSearchQuery && (
                  <button
                    onClick={() => setProjectSearchQuery("")}
                    className="absolute inset-y-0 right-4 flex items-center justify-center text-purple-400 hover:text-white transition-colors cursor-pointer"
                    title="Clear search"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Filter and Sort Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 max-w-4xl mx-auto border-t border-purple-950/20 pt-6">
                {/* Dynamic Project Category Filter Tabs */}
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {[
                    { id: "all", label: t.projects_all },
                    { id: "featured", label: t.projects_cat_featured },
                    { id: "ecommerce", label: t.projects_cat_ecommerce },
                    { id: "branding", label: t.projects_cat_branding },
                  ].map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id as any)}
                        className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer border ${
                          isActive
                            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-lg shadow-purple-500/20 scale-105"
                            : "bg-purple-950/20 hover:bg-purple-900/30 text-purple-300 border-purple-900/40 hover:border-purple-800/60"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sort Option Dropdown */}
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-purple-300/60 uppercase tracking-wider font-semibold">{t.sort_label}</span>
                  <div className="relative">
                    <select
                      value={projectSortBy}
                      onChange={(e) => setProjectSortBy(e.target.value as any)}
                      className="appearance-none bg-[#050008]/90 border border-purple-900/40 text-purple-200 pl-4 pr-10 py-2 rounded-xl text-xs font-bold focus:outline-none focus:border-purple-500/60 cursor-pointer select-none ring-0 focus:ring-1 focus:ring-purple-500/30 transition-all uppercase tracking-wider"
                    >
                      <option value="featured" className="bg-[#050008] text-purple-200">{t.sort_featured}</option>
                      <option value="newest" className="bg-[#050008] text-purple-200">{t.sort_newest}</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-purple-400">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {(() => {
              const filteredProjects = PROJECTS.filter((p) => {
                if (selectedCategory !== "all" && p.category !== selectedCategory) {
                  return false;
                }

                const q = projectSearchQuery.toLowerCase().trim();
                const projTrans = (PROJECTS_TRANSLATED as any)[lang][p.id] || p;
                const projTitle = projTrans.title;
                const projTagline = projTrans.tagline;

                if (!q) return true;
                return (
                  projTitle.toLowerCase().includes(q) ||
                  projTagline.toLowerCase().includes(q)
                );
              });

              // Apply dynamic sorting: Newest vs Featured
              const sortedProjects = [...filteredProjects].sort((a, b) => {
                if (projectSortBy === "newest") {
                  const dateA = a.date || "";
                  const dateB = b.date || "";
                  return dateB.localeCompare(dateA); // Newer codes first
                } else {
                  // "featured" sort: isFeatured on top, then default PROJECTS array order
                  const featA = a.isFeatured ? 1 : 0;
                  const featB = b.isFeatured ? 1 : 0;
                  if (featA !== featB) {
                    return featB - featA;
                  }
                  return PROJECTS.indexOf(a) - PROJECTS.indexOf(b);
                }
              });

              if (sortedProjects.length === 0) {
                return (
                  <div className="text-center py-16 bg-purple-950/10 border border-purple-900/20 rounded-3xl p-8 max-w-md mx-auto relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-purple-600/10 rounded-full filter blur-2xl pointer-events-none" />
                    <Search className="w-10 h-10 text-purple-400/50 mx-auto mb-4 animate-pulse" />
                    <h3 className="text-lg font-display font-bold text-white mb-2">{t.projects_no_found}</h3>
                    <p className="text-purple-300/60 text-xs font-mono mb-6 leading-relaxed">
                      {t.projects_no_found_desc}
                    </p>
                    <button
                      onClick={() => {
                        setProjectSearchQuery("");
                        setSelectedCategory("all");
                        setProjectSortBy("featured");
                      }}
                      className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-mono text-xs font-bold uppercase rounded-full transition-all duration-200 cursor-pointer shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-105 active:scale-95"
                    >
                      {t.projects_reset}
                    </button>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {sortedProjects.map((p) => {
                    const isFeatured = p.isFeatured;
                    const projTrans = (PROJECTS_TRANSLATED as any)[lang][p.id] || p;
                    const projTitle = projTrans.title;
                    const projTagline = projTrans.tagline;
                    const projDesc = projTrans.description;

                    return (
                      <div
                        key={p.id}
                        onClick={() => {
                          setSelectedProject(p);
                          setActiveGalleryIndex(0);
                        }}
                        className={`p-1.5 rounded-3xl bg-white/5 border ${isFeatured ? "border-purple-500/50 shadow-xl shadow-purple-500/10 md:col-span-2 grow" : "border-white/10"} hover:border-purple-500/40 overflow-hidden flex flex-col justify-between transition-all group cursor-pointer`}
                      >
                        <div className="flex flex-col">
                          {/* Image container frame */}
                          <div className="relative aspect-video rounded-2xl overflow-hidden bg-purple-950/20">
                            {isFeatured && (
                              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold bg-amber-400 text-purple-950 shadow-md">
                                {t.projects_flagship}
                              </div>
                            )}
                            <img
                              src={p.image}
                              alt={projTitle}
                              className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-700 select-none referrerPolicy='no-referrer'"
                            />
                            {/* Overlay with details action trigger */}
                            <div className="absolute inset-0 bg-[#070110]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedProject(p);
                                  setActiveGalleryIndex(0);
                                }}
                                className="p-4 bg-purple-600 rounded-full text-white shadow-xl hover:scale-110 active:scale-95 transition-all text-xs font-mono tracking-widest uppercase flex items-center gap-2 font-black cursor-pointer border-0"
                              >
                                {t.projects_view_details} <ExternalLink className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Info block text */}
                          <div className="p-6">
                            <div className="text-[10px] font-mono text-purple-400 tracking-[3px] uppercase mb-2 font-extrabold">{projTagline}</div>
                            <h3 className="text-xl sm:text-2xl font-display font-black text-white">{projTitle}</h3>
                            <p className="text-purple-200/70 text-sm font-light mt-3 leading-relaxed">{projDesc}</p>
                          </div>
                        </div>

                        <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-purple-950/30">
                          <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{t.projects_ownership}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(p);
                              setActiveGalleryIndex(0);
                            }}
                            className="text-xs font-display font-bold text-purple-300 group-hover:text-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer bg-transparent border-0 hover:scale-105"
                          >
                            {t.projects_view_details} <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </section>

          {/* Quick Order Box Feature */}
          <section className="py-20 scroll-mt-24 bg-gradient-to-r from-purple-950/20 via-pink-950/10 to-transparent p-8 sm:p-14 rounded-[36px] my-10 border border-purple-950/40 relative overflow-hidden" id="order">
            <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-purple-500/5 to-transparent blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-700/30 text-xs font-mono text-purple-300 w-max">
                  <MessageSquare className="w-4 h-4" /> {t.order_badge}
                </div>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-white leading-tight">
                  {t.order_title}
                </h2>
                <p className="text-purple-200/75 leading-relaxed font-light text-sm">
                  {t.order_desc}
                </p>
              </div>

              {/* Dynamic submit inputs */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#050008]/90 border border-white/5 backdrop-blur-md flex flex-col gap-4 shadow-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-purple-300 uppercase tracking-wider font-bold">{t.order_service_group}</label>
                    <select
                      value={orderServiceType}
                      onChange={(e) => setOrderServiceType(e.target.value)}
                      className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-900 text-purple-100 text-sm focus:outline-none focus:border-purple-500 font-mono"
                    >
                      <option value="Web Development">{lang === "bn" ? "ওয়েব ডেভেলপমেন্ট" : "Web Development"}</option>
                      <option value="Graphic Design">{lang === "bn" ? "গ্রাফিক ডিজাইন" : "Graphic Design"}</option>
                      <option value="Digital Marketing">{lang === "bn" ? "ডিজিটাল মার্কেটিং" : "Digital Marketing"}</option>
                      <option value="Video Editing">{lang === "bn" ? "ভিডিও এডিটিং" : "Video Editing"}</option>
                      <option value="Copywriting">{lang === "bn" ? "কপিরাইটিং" : "Copywriting"}</option>
                      <option value="SMM Panel Services">{lang === "bn" ? "এসএমএম প্যানেল সার্ভিস" : "SMM Panel Services"}</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-purple-300 uppercase tracking-wider font-bold">{t.order_checkout_standard}</label>
                    <div className="p-3.5 bg-purple-950/10 border border-purple-900/40 rounded-xl text-xs font-mono text-amber-300 flex items-center justify-between font-bold">
                      <span>{t.order_rate_info}</span>
                      <span className="bg-amber-400 text-purple-950 px-2 py-0.5 rounded font-extrabold">{t.order_instant_reply}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-purple-300 uppercase tracking-wider font-bold">{t.order_explain_req}</label>
                  <textarea
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    placeholder={t.order_textarea_placeholder}
                    rows={3}
                    className="p-4 rounded-xl bg-purple-950/20 border border-purple-900 placeholder:text-white/20 text-purple-100 text-sm focus:outline-none focus:border-purple-500 resize-none font-sans"
                  />
                </div>

                <button
                  onClick={validateAndProceedOrder}
                  className="w-full py-4 mt-2 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 text-white font-display text-xs font-bold uppercase tracking-widest rounded-xl hover:opacity-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/10"
                >
                  <MessageSquare className="w-4 h-4" /> {t.order_btn_send}
                </button>
              </div>

            </div>
          </section>

          {/* Core Footer */}
          <footer className="py-12 border-t border-purple-950/40 text-center flex flex-col items-center gap-6 mt-10">
            <div className="text-xl font-display font-extrabold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
              {lang === "bn" ? "তাকিন আহমেদ রিওন — প্রতিষ্ঠাতা" : "Tachin Ahmed Rion — Founder"}
            </div>
            <div className="text-xs font-mono tracking-widest text-purple-200/50 uppercase max-w-lg leading-relaxed">
              {t.footer_tagline}
            </div>
            
            {/* Branded Vector Icons Row in Footer */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 py-1">
              {SOCIALS.map((soc) => {
                const brand = getSocialPlatformDetails(soc.name);
                return (
                  <a
                    key={`footer-${soc.name}`}
                    href={soc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 hover:scale-110 shadow-sm ${brand.colorClass}`}
                    title={soc.name}
                  >
                    {brand.icon}
                  </a>
                );
              })}
            </div>
            
            {/* Disclaimer for moncy template licensing referenced by user */}
            <p className="text-[10px] font-mono text-white/20 max-w-2xl leading-relaxed italic border-t border-purple-950/20 pt-6">
              Concept inspiration and interaction styles curated referencing PPL personal license guidelines. Original assets, names, and customized details set up carefully.
            </p>

            <div className="text-xs font-mono text-purple-400">
              © {new Date().getFullYear()} Tachin AHmed. Active Global Support Online.
            </div>
          </footer>

        </motion.main>
      ) : (
        /* Multi-Page Payment & Interactive Checkout Flow */
        <motion.main
          key="checkout"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative z-10 max-w-3xl mx-auto px-6 py-12"
        >
          
          <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-purple-950/40 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#E40046] font-extrabold">// Payment Terminal</span>
              <h1 className="text-3xl sm:text-4xl font-display font-black text-white mt-1">Freelancer Tachin Support</h1>
            </div>
            
            <button
              onClick={() => setActiveTab("home")}
              className="px-5 py-2.5 rounded-xl border border-white/10 hover:border-purple-500/40 text-purple-200 text-xs font-mono uppercase tracking-wider bg-white/5 hover:bg-white/10 transition-colors cursor-pointer self-center sm:self-auto"
            >
              Cancel Payment
            </button>
          </div>

          {/* Current Service Card Detail */}
          <div className="p-6 sm:p-8 rounded-3xl bg-purple-950/20 border border-purple-500/40 backdrop-blur-md mb-8 relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent pointer-events-none" />
            
            <div className="z-10">
              <p className="text-xs font-mono text-purple-400 tracking-wider font-bold">Selected Project Package</p>
              <h2 className="text-2xl font-display font-extrabold text-white mt-1">
                {checkoutService?.name}
              </h2>
              <p className="text-xs text-white/50 font-mono mt-1 font-light">Custom calibration and SMM integrations listed auto</p>
            </div>

            <div className="z-10 text-left sm:text-right bg-[#050008]/40 border border-white/5 py-3 px-6 rounded-2xl w-max">
              <div className="text-2xl font-display font-black text-amber-300 leading-tight">
                ৳{checkoutService?.priceBDT.toLocaleString()} BDT
              </div>
              <div className="text-[10px] font-mono text-purple-300 font-extrabold uppercase mt-1">
                Equiv. ${checkoutService?.priceUSD} USD
              </div>
            </div>
          </div>

          {/* Checkout Selector Grid step 1 */}
          {paymentPageStep === 1 ? (
            <div className="flex flex-col gap-6">
              <h3 className="text-lg font-display font-bold text-white tracking-tight text-center">
                Select Your Mobile Payment Gateway
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* bKash card element */}
                <div
                  onClick={() => setPaymentMethod("bkash")}
                  className={`p-5 rounded-2xl bg-[#050008]/80 border cursor-pointer hover:scale-[1.02] transform transition-all flex flex-col justify-between h-40 relative group overflow-hidden ${paymentMethod === "bkash" ? "border-[#E40046] ring-1 ring-[#E40046]/50 bg-[#E40046]/5 shadow-xl" : "border-white/10 opacity-70 hover:opacity-100"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono tracking-widest text-[#E40046] font-black uppercase">bKash</span>
                    <input
                      type="radio"
                      checked={paymentMethod === "bkash"}
                      onChange={() => setPaymentMethod("bkash")}
                      className="accent-[#E40046] cursor-pointer"
                    />
                  </div>
                  <div className="h-10 w-20 bg-white/5 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center pt-1">
                    <img
                      src="https://blogger.googleusercontent.com/img/a/AVvXsEhTkwZ3EHGs_iDeivgrgHwt767NDTvVpsqauchDLw6SAfYwvMXRrapZdRbXKT1VlyRfxfjYEKXYe1iiuNDq5PHZpoeNzdg9MbNN_SnttMOX0RucBL3Pr50XVq8BVZ0PwY3-q0K8nzwy5n8upNhsRJKKvJcCLu2QI14it6BttAv3KxVADQhG1XKFDqkHqNM=s16000"
                      alt="bKash standard"
                      className="max-h-[90%] max-w-[95%] object-contain referrerPolicy='no-referrer'"
                    />
                  </div>
                  <p className="text-[10px] font-mono text-white/50 tracking-wide">Personal • Send Money</p>
                </div>

                {/* Nagad Card Element */}
                <div
                  onClick={() => setPaymentMethod("nagad")}
                  className={`p-5 rounded-2xl bg-[#050008]/80 border cursor-pointer hover:scale-[1.02] transform transition-all flex flex-col justify-between h-40 relative group overflow-hidden ${paymentMethod === "nagad" ? "border-[#F05A28] ring-1 ring-[#F05A28]/50 bg-[#F05A28]/5 shadow-xl" : "border-white/10 opacity-70 hover:opacity-100"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono tracking-widest text-[#F05A28] font-black uppercase">Nagad</span>
                    <input
                      type="radio"
                      checked={paymentMethod === "nagad"}
                      onChange={() => setPaymentMethod("nagad")}
                      className="accent-[#F05A28] cursor-pointer"
                    />
                  </div>
                  <div className="h-10 w-20 bg-white/5 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center p-1">
                    <img
                      src="https://blogger.googleusercontent.com/img/a/AVvXsEjf9rEAPN2855k8eMTTfPmJkWhRijyrq0rKR0W__LuzQS132rJsK4w0CJjC3uRFdGOuhpRH03kC9pDCa0nPuLIJyay75Wfcqwiowa1kFjvWJc2kYPnPerc5u-gNtucGjjNxs7kSKQE0C-QHSoLX9CvuQH7FOukoyZaJp7SxndsF6FArmU6YGKOELRhwVac=s16000"
                      alt="Nagad gateway"
                      className="max-h-[90%] max-w-[95%] object-contain referrerPolicy='no-referrer'"
                    />
                  </div>
                  <p className="text-[10px] font-mono text-white/50 tracking-wide">Personal • Send Money</p>
                </div>

                {/* Rocket Card Element */}
                <div
                  onClick={() => setPaymentMethod("rocket")}
                  className={`p-5 rounded-2xl bg-[#050008]/80 border cursor-pointer hover:scale-[1.02] transform transition-all flex flex-col justify-between h-40 relative group overflow-hidden ${paymentMethod === "rocket" ? "border-[#8B2FC9] ring-1 ring-[#8B2FC9]/50 bg-[#8B2FC9]/5 shadow-xl" : "border-white/10 opacity-70 hover:opacity-100"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono tracking-widest text-[#8B2FC9] font-black uppercase">Rocket</span>
                    <input
                      type="radio"
                      checked={paymentMethod === "rocket"}
                      onChange={() => setPaymentMethod("rocket")}
                      className="accent-[#8B2FC9] cursor-pointer"
                    />
                  </div>
                  <div className="h-10 w-20 bg-white/5 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center pt-1">
                    <img
                      src="https://blogger.googleusercontent.com/img/a/AVvXsEg3Vz3mWw2vecjAJzlNp9_zpRz2oTIOZN8jeOa4GQnxDDJ8CFhCRpt3R2-XHxXlKAYBuSNICMfO0yTGjtaMyNie9U5Jaexct-s4wm8kEvEtf_R8kqj3gflaKaMP34oN4plKDHrd_gl7WHqN_qg6ghBetT4US1glX82e-aPOOijAcMQrodsXSiXo5aGxHOs"
                      alt="Rocket gateway pointer"
                      className="max-h-[90%] img-fluid max-w-[95%] object-contain referrerPolicy='no-referrer'"
                    />
                  </div>
                  <p className="text-[10px] font-mono text-white/50 tracking-wide">Personal • Send Money</p>
                </div>

              </div>

              <div className="p-4 rounded-xl bg-purple-950/20 text-purple-300 text-xs font-mono border border-purple-500/20 text-center leading-relaxed">
                📢 All payments compiled security audit personal numbers: <strong className="text-white">01940773721</strong>
              </div>

              <button
                onClick={() => setIsPaymentModalOpen(true)}
                className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 rounded-xl text-white font-display text-sm tracking-widest uppercase font-extrabold hover:opacity-95 text-center mt-3 cursor-pointer shadow-lg active:scale-[0.98] duration-150 flex items-center justify-center gap-2"
              >
                <span>Pay with Official {paymentMethod.toUpperCase()} Portal →</span>
              </button>

              <button
                onClick={() => setPaymentPageStep(2)}
                className="w-full py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-purple-200 text-xs font-mono tracking-wider text-center cursor-pointer transition-all"
              >
                View Manual Instructions Instead
              </button>
            </div>
          ) : (
            /* Multi-Page Step 2 detailing Send Money sequence */
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-display font-extrabold text-white tracking-tight flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E40046]" /> Send Money Instructions
                </h3>
                <span className="text-xs font-mono text-purple-300 tracking-wider">
                  Using {paymentMethod.toUpperCase()} Personal App
                </span>
              </div>

              {/* Instructions list steps with copy triggers */}
              <div className="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl bg-[#050008]/80 border border-white/10 relative">
                
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold font-mono text-white flex-shrink-0 mt-0.5">1</div>
                  <p className="text-sm text-purple-100 font-light pt-0.5">
                    Open your mobile banking app on your device and select <strong className="font-semibold text-white">Send Money</strong> option.
                  </p>
                </div>

                <div className="flex items-start gap-4 pt-3 border-t border-white/5">
                  <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold font-mono text-white flex-shrink-0 mt-0.5">2</div>
                  <div className="flex-1">
                    <p className="text-sm text-purple-100 font-light">
                      Enter our payment gateway phone number:
                    </p>
                    <div className="mt-2.5 p-3 rounded-xl bg-purple-950/40 border border-purple-900 flex items-center justify-between gap-4 font-mono">
                      <span className="text-amber-300 font-bold tracking-widest text-sm sm:text-base">01940773721</span>
                      <button
                        onClick={() => handleCopy("01940773721", "Phone Number")}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-purple-300 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy Number
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-3 border-t border-white/5">
                  <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold font-mono text-white flex-shrink-0 mt-0.5">3</div>
                  <div className="flex-1">
                    <p className="text-sm text-purple-100 font-light">
                      Enter the exact package amount:
                    </p>
                    <div className="mt-2.5 p-3 rounded-xl bg-purple-950/40 border border-purple-900 flex items-center justify-between gap-4 font-mono">
                      <span className="text-amber-300 font-bold tracking-widest text-sm sm:text-base">৳ {checkoutService?.priceBDT} BDT</span>
                      <button
                        onClick={() => handleCopy(`${checkoutService?.priceBDT}`, "Payment Amount")}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-purple-300 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy Amount
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-3 border-t border-white/5">
                  <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold font-mono text-white flex-shrink-0 mt-0.5">4</div>
                  <p className="text-sm text-purple-100 font-light pt-0.5">
                    Confirm reference note is <span className="font-semibold text-white font-mono">Tachin</span>, enter your secret PIN to authorize, and execute send.
                  </p>
                </div>

              </div>

              {/* Transaction verification box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-purple-950/20 border border-purple-500/40 backdrop-blur-md flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono uppercase tracking-[2px] text-purple-300 font-bold">
                    Input Your Transaction ID
                  </label>
                  <p className="text-xs text-white/50 font-light">Verify system tracking matches BDT payments safely</p>
                </div>

                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. TR-202394A8K9..."
                  className="w-full p-4 rounded-xl bg-[#050008] border border-purple-900 placeholder:text-white/20 text-white font-mono text-sm focus:outline-none focus:border-purple-500 tracking-wider"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <button
                    onClick={handleVerifyPayment}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-display text-xs font-bold uppercase tracking-widest rounded-xl hover:opacity-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/25"
                  >
                    Verify &amp; Confirm
                  </button>
                  <button
                    onClick={() => {
                      const msgText = `Hi Tachin! I need assistance with checkout process of package ${checkoutService?.name}.`;
                      window.open(`https://wa.me/8801790735166?text=${encodeURIComponent(msgText)}`, "_blank");
                    }}
                    className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-purple-200 hover:text-white font-mono text-xs tracking-wider rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <HelpCircle className="w-4 h-4" /> Need Help? Contact Helpdesk
                  </button>
                </div>
              </div>

              <button
                onClick={() => setPaymentPageStep(1)}
                className="text-xs font-mono text-purple-400 hover:text-purple-300 self-center tracking-widest uppercase py-2 cursor-pointer"
              >
                ← Back to payment selector
              </button>

            </div>
          )}

        </motion.main>
      )}
      </AnimatePresence>

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="cart-overlay-drawer">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-md w-full bg-[#070110] border-l border-purple-950/40 p-6 flex flex-col justify-between shadow-2xl relative">
            
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-purple-950/40 pb-4 mb-6">
                <div className="flex items-center gap-2 font-display font-extrabold text-lg text-white">
                  <ShoppingCart className="w-5 h-5 text-purple-400" /> {t.cart_title}
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-purple-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Close Cart"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              {cart.length === 0 ? (
                <div className="text-center py-16 flex flex-col items-center gap-4">
                  <ShoppingCart className="w-12 h-12 text-white/10" />
                  <p className="text-sm font-mono text-white/40">{t.cart_empty}</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-2 text-xs font-mono text-purple-400 hover:text-purple-300 underline underline-offset-4 cursor-pointer"
                  >
                    {t.cart_pick_service}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 overflow-y-auto max-h-[60vh] no-scrollbar">
                  {cart.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-purple-950/20 border border-purple-900/40 flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                        <span className="text-xs font-mono text-amber-300 mt-1 block">
                          ৳{item.priceBDT.toLocaleString()} BDT
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            handlePurchaseNow(item);
                          }}
                          className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 rounded-lg text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          {lang === "bn" ? "চেকআউট" : "Checkout"}
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Total Block & Action */}
            {cart.length > 0 && (
              <div className="border-t border-purple-950/40 pt-6">
                <div className="flex justify-between items-baseline mb-6 font-mono">
                  <span className="text-sm text-white/50">{t.cart_total}</span>
                  <div className="text-right">
                    <div className="text-xl font-display font-black text-amber-300">
                      ৳{cart.reduce((sum, i) => sum + i.priceBDT, 0).toLocaleString()} BDT
                    </div>
                    <span className="text-[10px] font-bold uppercase text-purple-300">
                      {t.cart_total_equiv} ${cart.reduce((sum, i) => sum + i.priceUSD, 0)} USD Included
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      // take first cart item for checkout directly
                      handlePurchaseNow(cart[0]);
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-display text-xs font-bold uppercase tracking-widest text-center cursor-pointer hover:shadow-lg hover:shadow-purple-500/10"
                  >
                    {t.cart_direct_checkout}
                  </button>
                  <button
                    onClick={() => {
                      const listText = cart.map((i) => `* ${i.name} (৳${i.priceBDT})`).join("\n");
                      const consolidatedMsg = `Hi Tachin! I have gathered the following services in my basket:\n\n${listText}\n\nCan we schedule a call to initiate complete brand setup? 🙏`;
                      window.open(`https://wa.me/8801790735166?text=${encodeURIComponent(consolidatedMsg)}`, "_blank");
                    }}
                    className="w-full py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-purple-300 text-center text-xs font-mono tracking-wider cursor-pointer transition-colors"
                  >
                    {t.cart_whatsapp_bulk}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* High-Fidelity Official bKash/Nagad/Rocket Replicas Popup Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        service={checkoutService}
        initialPaymentMethod={paymentMethod}
        onSuccess={handlePaymentModalSuccess}
      />

      {/* Elegant Portfolio Project Details Modal with slider gallery, technology indicators and rich description specs */}
      <ProjectDetailsModal
        isOpen={selectedProject !== null}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        t={t}
        lang={lang}
      />

      {/* Global Interactive Notification Toast element */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#070110] border border-purple-500 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in-up">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <p className="text-xs font-mono text-purple-100">{toastMessage}</p>
        </div>
      )}

    </div>
  );
}
