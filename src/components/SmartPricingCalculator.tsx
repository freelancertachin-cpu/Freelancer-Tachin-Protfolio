import { useState } from "react";
import { Calculator, Check, ShoppingCart, MessageSquare, Flame } from "lucide-react";
import { Service } from "../data";

interface PricingCalculatorProps {
  lang: "en" | "bn";
  addToCart: (service: Service) => void;
  showToast: (msg: string) => void;
  t: any;
}

const BASE_WEBSITES = [
  { id: "landing", name: "Landing Page", nameBN: "ল্যান্ডিং পেজ", baseUSD: 25, baseBDT: 3250 },
  { id: "portfolio", name: "Premium Portfolio", nameBN: "পোর্টফোলিও ওয়েবসাইট", baseUSD: 35, baseBDT: 4550 },
  { id: "business", name: "Corporate Website", nameBN: "ব্যবসায়িক ওয়েবসাইট", baseUSD: 50, baseBDT: 6500 },
  { id: "saas", name: "SaaS App Panel", nameBN: "সাশ (SaaS) অ্যাপ্লিকেশন", baseUSD: 75, baseBDT: 9750 },
  { id: "ecommerce", name: "E-Commerce Suite", nameBN: "ই-কমার্স ওয়েব স্টোর", baseUSD: 95, baseBDT: 12350 },
];

const ADDONS = [
  { id: "auth", name: "Secure Custom Auth", nameBN: "ইউজার লগইন ও প্রোফাইল", usd: 10, bdt: 1300 },
  { id: "dash", name: "Analytics Dashboard", nameBN: "অ্যানালিটিক্স ড্যাশবোর্ড", usd: 15, bdt: 1950 },
  { id: "payment", name: "Bkash / SSL Gateway", nameBN: "পেমেন্ট গেটওয়ে ইন্টিগ্রেশন", usd: 20, bdt: 2600 },
  { id: "blog", name: "SEO Content Blog Layout", nameBN: "এসইও রেডি ব্লগ লেআউট", usd: 8, bdt: 1040 },
  { id: "api", name: "External API Integration", nameBN: "এক্সটার্নাল এপিআই লিংকস", usd: 12, bdt: 1560 },
  { id: "ai", name: "Gemini Smart AI Features", nameBN: "জেমিনি এআই চ্যাটবট হুকস", usd: 25, bdt: 3250 },
];

export default function SmartPricingCalculator({ lang, addToCart, showToast, t }: PricingCalculatorProps) {
  const [selectedBase, setSelectedBase] = useState("landing");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const currentBase = BASE_WEBSITES.find((b) => b.id === selectedBase) || BASE_WEBSITES[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  // Compute total USD & BDT
  const baseUSD = currentBase.baseUSD;
  const baseBDT = currentBase.baseBDT;

  const addonsUSD = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (acc, cur) => acc + cur.usd,
    0
  );
  const addonsBDT = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (acc, cur) => acc + cur.bdt,
    0
  );

  const totalUSD = baseUSD + addonsUSD;
  const totalBDT = baseBDT + addonsBDT;

  const handleCheckout = () => {
    // Compile custom package as a calculated Service object
    const compiledAddonsList = ADDONS.filter((a) => selectedAddons.includes(a.id))
      .map((a) => (lang === "bn" ? a.nameBN : a.name))
      .join(", ");

    const compiledName = `${lang === "bn" ? currentBase.nameBN : currentBase.name} (${
      selectedAddons.length > 0
        ? (lang === "bn" ? "যোগ করা ফিচারসহ" : "With Add-ons: ") + compiledAddonsList
        : lang === "bn"
        ? "বেসিক প্যাক"
        : "Standard Baseline"
    })`;

    const customService: Service = {
      id: `calc-${selectedBase}-${selectedAddons.join("-") || "base"}`,
      name: compiledName,
      priceUSD: totalUSD,
      priceBDT: totalBDT,
      features: [
        `Base Frame: ${currentBase.name}`,
        ...ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.name),
        "Full support via AI agent panel",
      ],
      icon: "Code",
    };

    addToCart(customService);
    showToast(
      lang === "bn"
        ? "কাস্টম কোয়োট শপিং কার্টে যুক্ত হয়ে গেছে! 🛒"
        : "Custom quote is compiled & added to cart! 🛍️"
    );
  };

  // Compile prefilled whatsapp order line
  const whatsappLink = () => {
    const textBase = `Hello Tachin, I calculated an instant quote on your portfolio. Base: ${currentBase.name}. Addons: ${ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.name).join(", ") || "None"}. Calculated Price: $${totalUSD} / ${totalBDT} BDT.`;
    return `https://wa.me/8801790735166?text=${encodeURIComponent(textBase)}`;
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 p-6 sm:p-10 bg-gradient-to-br from-[#0c0419] to-[#04010a] border border-purple-500/15 rounded-[36px] my-12 relative overflow-hidden" id="calculator">
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Intro info (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-5 justify-center text-left">
        <div className="inline-flex items-center gap-2 bg-purple-950/40 border border-purple-800/30 px-3.5 py-1.5 rounded-full w-fit">
          <Calculator className="w-4 h-4 text-pink-400" />
          <span className="text-[10px] font-mono tracking-widest text-pink-400 uppercase font-extrabold">
            {lang === "bn" ? "তাত্ক্ষণিক বাজেট হিসাবক" : "Instant Budget Estimator"}
          </span>
        </div>

        <h3 className="text-3xl sm:text-4xl font-display font-black text-white leading-tight">
          {lang === "bn" ? "আপনার প্রজেক্টের খরচ হিসাব করুন" : "Calculate Your Project Cost"}
        </h3>

        <p className="text-purple-200/70 text-sm leading-relaxed">
          {lang === "bn"
            ? "আপনার নিজের ইচ্ছামত ফিচার সিলেক্ট করে পছন্দসই বাজেট রেডি করুন। আমাদের বাজেট হিসাবক সরাসরি পারিশ্রমিক ও পেমেন্ট ভ্যালুর সর্বোচ্চ মিল বজায় রেখে হিসাব প্রস্তুত করে।"
            : "No hidden layers or guessing. Drag and check custom items to build a fully tailored configuration. Pricing is compiled transparently based on current global standard rates."}
        </p>

        <div className="bg-purple-950/20 border border-purple-900/30 p-5 rounded-2xl flex items-center gap-3">
          <Flame className="w-6 h-6 text-amber-400 shrink-0 animate-bounce" />
          <p className="text-xs font-mono text-purple-300">
            {lang === "bn"
              ? "🎁 কাস্টম প্যাক সেটআপে ফেসবুক পিক্সেল ও মার্কেটিং অ্যাডিশন ফ্রী পাবেন!"
              : "🔥 Facebook Pixel & organic launch strategy items included FREE with any bundle!"}
          </p>
        </div>
      </div>

      {/* Selectors grid (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-6 bg-white/[0.01] border border-white/5 p-6 sm:p-8 rounded-3xl">
        {/* Base Website selector */}
        <div className="flex flex-col gap-2.5 text-left">
          <label className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">
            {lang === "bn" ? "১. ওয়েবসাইট ক্যাটাগরি নির্ধারণ করুন" : "1. Select Baseline Layout Frame"}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {BASE_WEBSITES.map((bw) => (
              <button
                key={bw.id}
                onClick={() => setSelectedBase(bw.id)}
                className={`p-4 rounded-xl text-left border flex flex-col gap-1 transition-all cursor-pointer ${
                  selectedBase === bw.id
                    ? "bg-purple-950/50 border-purple-500 scale-102 shadow-md shadow-purple-500/10"
                    : "bg-[#090412]/60 border-purple-950/50 hover:border-purple-900/50"
                }`}
              >
                <span className="text-sm font-display font-medium text-white">
                  {lang === "bn" ? bw.nameBN : bw.name}
                </span>
                <span className="text-xs font-mono text-purple-400">
                  {lang === "bn" ? `শুরু $${bw.baseUSD} থেকে` : `Starts from $${bw.baseUSD}`}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Integration checkbox addon selector */}
        <div className="flex flex-col gap-2.5 text-left">
          <label className="text-xs font-mono text-pink-400 font-bold uppercase tracking-wider">
            {lang === "bn" ? "২. প্রিমিয়াম প্যাক ফিচার যোগ করুন" : "2. Check Premium Integrations"}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ADDONS.map((ad) => {
              const isChecked = selectedAddons.includes(ad.id);
              return (
                <button
                  key={ad.id}
                  onClick={() => toggleAddon(ad.id)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                    isChecked
                      ? "bg-purple-950/40 border-pink-500/70"
                      : "bg-[#090412]/40 border-purple-950/40 hover:border-purple-900/30"
                  }`}
                >
                  <div className="flex flex-col shrink-0">
                    <span className="text-xs font-medium text-purple-200">
                      {lang === "bn" ? ad.nameBN : ad.name}
                    </span>
                    <span className="text-[10px] font-mono text-pink-400/90 font-bold">
                      +{lang === "bn" ? `${ad.bdt} BDT` : `$${ad.usd}`}
                    </span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      isChecked
                        ? "bg-pink-600 border-pink-500 text-white"
                        : "border-purple-800/40 bg-neutral-950/40 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 font-bold" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic calculations display */}
        <div className="border-t border-purple-950/60 pt-5 flex flex-col sm:flex-row items-center justify-between gap-5 bg-purple-950/10 p-5 rounded-2xl">
          <div className="text-center sm:text-left shrink-0">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-0.5">
              {lang === "bn" ? "আনুমানিক প্রজেক্ট বাজেট" : "Simulated Project Budget"}
            </span>
            <div className="flex flex-col">
              <span className="text-3xl font-display font-black text-white">
                ${totalUSD}.00 USD
              </span>
              <span className="text-xs font-mono text-amber-400 font-bold">
                ≈ {totalBDT.toLocaleString()} BDT
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full sm:w-auto shrink-0">
            <button
              onClick={handleCheckout}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/15"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              {lang === "bn" ? "কার্টে যুক্ত করুন" : "Add custom pack to cart"}
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 text-slate-200 hover:text-white text-xs font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all text-center"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
              {lang === "bn" ? "সরাসরি অর্ডার জানান" : "Order via WhatsApp"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
