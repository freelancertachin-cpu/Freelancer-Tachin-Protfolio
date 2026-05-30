import { useState, useEffect } from "react";
import { Copy, AlertCircle, CheckCircle, Shield, ArrowLeft } from "lucide-react";
import { Service } from "../data";
import { TRANSLATIONS } from "../translations";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
  initialPaymentMethod: "bkash" | "nagad" | "rocket";
  onSuccess: (transactionId: string, paymentMethod: string, customerPhone: string) => void;
  lang?: "en" | "bn";
}

export default function PaymentModal({
  isOpen,
  onClose,
  service,
  initialPaymentMethod,
  onSuccess,
  lang = "en",
}: PaymentModalProps) {
  const [method, setMethod] = useState<"bkash" | "nagad" | "rocket">(initialPaymentMethod);
  const [transactionId, setTransactionId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedText, setCopiedText] = useState("");
  const [invoiceId, setInvoiceId] = useState("");
  const [countdown, setCountdown] = useState(599); // 9 minutes 59 seconds countdown timer

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (isOpen) {
      setMethod(initialPaymentMethod);
      setTransactionId("");
      setErrorMessage("");
      setInvoiceId(`5-${Math.floor(1000000 + Math.random() * 9000000)}`);
      setCountdown(599);
    }
  }, [isOpen, initialPaymentMethod]);

  // Countdown timer thread for a real-time banking portal simulation
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 599));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen || !service) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Shared copy-to-clipboard function
  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  // Confirm order & trigger onSuccess handler
  const handleConfirmOrder = () => {
    const cleanTxId = transactionId.trim();
    if (!cleanTxId) {
      setErrorMessage(lang === "bn" ? "অনুগ্রহ করে ট্রানজেকশন আইডি প্রদান করুন।" : "Please enter the Transaction ID.");
      return;
    }
    if (cleanTxId.length < 5) {
      setErrorMessage(lang === "bn" ? "ভুল ট্রানজেকশন আইডি। ন্যূনতম ৫ অক্ষরের হতে হবে।" : "Invalid Transaction ID. Must be at least 5 characters.");
      return;
    }
    
    setErrorMessage("");
    // Dispatch selected transaction to the parent component configuration
    onSuccess(cleanTxId, method, "Not Provided");
  };

  // Recipient Personal Mobile Number
  const receiverNumber = "01940773721";

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm transition-all duration-300">
      
      {/* Outer wrapper casing containing both support information rail & interactive payment interface popups */}
      <div className="w-full max-w-4xl bg-[#090117] border border-purple-900/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row relative animate-scale-up">
        
        {/* Left helper info rail summarizing checkout details */}
        <div className="w-full lg:w-2/5 p-6 sm:p-8 bg-purple-950/10 border-b lg:border-b-0 lg:border-r border-purple-900/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-green-400 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-green-400">Secure AI Gateway</span>
            </div>

            <div className="flex flex-col gap-1 mb-6">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">{t.payment_selected_pack}</span>
              <h3 className="text-xl font-display font-black text-white">{service.name}</h3>
              <p className="text-xs text-purple-200/60 mt-1 font-light">Direct priority support from Tachin Ahmed included.</p>
            </div>

            {/* BDT Rate Highlight */}
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-900/60 mb-6">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-mono text-purple-300">Total BDT Rate</span>
                <span className="text-2xl font-display font-black text-amber-400">৳{service.priceBDT.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center mt-2 pt-2 border-t border-purple-900/30 text-[10px] font-mono text-purple-400">
                <span>Equivalent USD</span>
                <span>${service.priceUSD} USD</span>
              </div>
            </div>

            {/* Step instructions */}
            <div className="text-xs font-mono text-purple-300/80 leading-relaxed flex flex-col gap-3 font-semibold">
              <p className="flex items-start gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{lang === "bn" ? "বিকাশ, নগদ বা রকেট সিলেক্ট করে সেন্ড মানি সম্পূর্ণ করুন।" : "Select bKash, Nagad, or Rocket to complete Send Money."}</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{lang === "bn" ? "মালিকের মোবাইল নাম্বার: " : "Owner Number: "}<strong className="text-white hover:underline">{receiverNumber}</strong></span>
              </p>
              <p className="flex items-start gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{lang === "bn" ? "পেমেন্টের ট্রানজেকশন আইডি দিয়ে কনফার্ম করুন।" : "Confirm your order by putting payment Transaction ID."}</span>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-purple-900/30 flex items-center justify-between">
            <button
              onClick={onClose}
              className="text-xs font-mono text-purple-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {lang === "bn" ? "অ্যাপে ফিরে যান" : "Back to App"}
            </button>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full animate-ping ${method === "bkash" ? "bg-[#e2125d]" : method === "nagad" ? "bg-[#F05A28]" : "bg-[#8c329c]"}`} />
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">{method} {lang === "bn" ? "পোর্টাল সক্রিয়" : "Portal active"}</span>
            </div>
          </div>
        </div>

        {/* Right mockup view containing the simplified HIGH FIDELITY exact official style clones */}
        <div className="flex-1 p-4 sm:p-8 bg-[#0b051a]/95 flex flex-col items-center justify-center min-h-[500px]">
          
          {/* Main fast tab switchers styled on premium checkout panels */}
          <div className="flex items-center gap-2 mb-6 bg-purple-950/20 border border-purple-900/30 p-1 rounded-full w-full max-w-sm">
            <button
              onClick={() => { setMethod("bkash"); setErrorMessage(""); }}
              className={`flex-1 py-1.5 text-center text-xs font-mono font-bold rounded-full cursor-pointer transition-all ${method === "bkash" ? "bg-[#e2125d] text-white shadow-md shadow-pink-900/40" : "text-purple-300 hover:text-white"}`}
            >
              bKash
            </button>
            <button
              onClick={() => { setMethod("nagad"); setErrorMessage(""); }}
              className={`flex-1 py-1.5 text-center text-xs font-mono font-bold rounded-full cursor-pointer transition-all ${method === "nagad" ? "bg-[#F05A28] text-white shadow-md shadow-orange-950/40" : "text-purple-300 hover:text-white"}`}
            >
              Nagad
            </button>
            <button
              onClick={() => { setMethod("rocket"); setErrorMessage(""); }}
              className={`flex-1 py-1.5 text-center text-xs font-mono font-bold rounded-full cursor-pointer transition-all ${method === "rocket" ? "bg-[#8c329c] text-white shadow-md shadow-purple-950/40" : "text-purple-400 hover:text-white"}`}
            >
              Rocket
            </button>
          </div>

          {/* ========================================================= */}
          {/* 1. BKASH OFFICIAL POPUP DESIGN CLONE */}
          {/* ========================================================= */}
          {method === "bkash" && (
            <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl overflow-hidden text-neutral-800 border border-neutral-200 flex flex-col font-sans transition-all duration-200">
              
              {/* Header section with official bKash Logo */}
              <div className="bg-white border-b border-neutral-100 px-5 py-4 flex items-center justify-between">
                <img
                  src="https://blogger.googleusercontent.com/img/a/AVvXsEhTkwZ3EHGs_iDeivgrgHwt767NDTvVpsqauchDLw6SAfYwvMXRrapZdRbXKT1VlyRfxfjYEKXYe1iiuNDq5PHZpoeNzdg9MbNN_SnttMOX0RucBL3Pr50XVq8BVZ0PwY3-q0K8nzwy5n8upNhsRJKKvJcCLu2QI14it6BttAv3KxVADQhG1XKFDqkHqNM=s16000"
                  alt="bKash Logo"
                  className="h-10 object-contain"
                  referrerPolicy="no-referrer"
                />
                <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600 text-lg leading-none cursor-pointer">×</button>
              </div>

              {/* Invoice details layer */}
              <div className="bg-neutral-50 px-5 py-3 flex items-center justify-between border-b border-neutral-100">
                <div className="text-left font-sans">
                  <div className="text-[11px] font-bold text-neutral-700 tracking-tight">Tachin Ahmed (Owner)</div>
                  <div className="text-[9px] text-neutral-400 font-mono mt-0.5">Invoice: {invoiceId}</div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-neutral-800 font-sans">৳ {service.priceBDT}</div>
                </div>
              </div>

              {/* Crimson-Magenta Central Canvas */}
              <div className="bg-[#E2125D] p-5 sm:p-6 text-white text-center flex flex-col gap-4 min-h-[260px] justify-center relative">
                
                {/* Send Money manual info display */}
                <div className="bg-black/15 p-3 rounded-lg text-left text-xs border border-white/10 leading-relaxed">
                  <p className="text-[10px] text-pink-200 font-mono tracking-wider uppercase block">পেমেন্ট করার নিয়ম (Send Money):</p>
                  <p className="mt-1 font-sans text-[11px] text-white">বিকাশ পার্সোনাল সেন্ড মানি করুন <strong className="text-yellow-300 text-xs">৳{service.priceBDT} BDT</strong> এই নাম্বারে:</p>
                  
                  <div className="mt-2 p-1.5 bg-black/30 rounded flex justify-between items-center font-mono border border-white/5">
                    <span className="text-yellow-300 font-bold font-mono tracking-wider">{receiverNumber}</span>
                    <button
                      onClick={() => handleCopyText(receiverNumber, "bKash Number")}
                      className="px-2 py-0.5 bg-white/20 hover:bg-white/35 rounded text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                    >
                      {copiedText === "bKash Number" ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Direct Transaction ID input form */}
                <div className="text-left mt-1">
                  <label className="text-[10px] font-mono text-pink-200 uppercase tracking-widest font-bold block mb-1">
                    পেমেন্ট ট্রানজেকশন আইডি (TxnID)
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="যেমনঃ 9J87XD2A1"
                    className="w-full py-2.5 px-3 bg-white text-neutral-800 font-mono text-center text-sm font-black uppercase rounded shadow-inner focus:outline-none focus:ring-2 focus:ring-pink-300 border-none"
                  />
                </div>

                {errorMessage && (
                  <div className="p-2.5 bg-white text-red-600 text-[10px] sm:text-[11px] font-sans font-medium rounded flex items-center gap-1.5 justify-center leading-tight">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>

              {/* Action buttons matching bKash checkout protocol */}
              <div className="bg-neutral-100 flex py-3 px-4 justify-between gap-3 border-t border-[#f0f0f2]">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 bg-white border border-neutral-300 rounded font-bold font-sans text-xs text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700 active:scale-95 transition-all text-center cursor-pointer"
                >
                  {lang === "bn" ? "বাতিল করুন" : "Cancel"}
                </button>
                <button
                  onClick={handleConfirmOrder}
                  className="flex-1 py-2.5 text-center font-bold font-sans text-xs rounded active:scale-95 transition-all cursor-pointer text-white"
                  style={{ 
                    backgroundColor: transactionId.trim().length >= 5 ? "#E2125D" : "#d9d9db", 
                    color: transactionId.trim().length >= 5 ? "#ffffff" : "#a6a6a8" 
                  }}
                >
                  {lang === "bn" ? "অর্ডার নিশ্চিত করুন" : "Confirm Order"}
                </button>
              </div>

              {/* Helpline info banner */}
              <div className="bg-white py-3 border-t border-neutral-100 flex flex-col items-center justify-center gap-0.5">
                <div className="flex items-center gap-1 text-[#E2125D] text-[10px] font-bold font-sans">
                  <span>📞 16247</span>
                </div>
                <span className="text-[8px] text-neutral-400 font-mono uppercase tracking-wider">© 2026 bKash, All Rights Reserved</span>
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* 2. NAGAD OFFICIAL PORTAL DESIGN CLONE */}
          {/* ========================================================= */}
          {method === "nagad" && (
            <div className="w-full max-w-[380px] bg-white rounded-3xl shadow-2xl overflow-hidden text-neutral-800 border border-neutral-200 flex flex-col font-sans transition-all duration-200">
              
              {/* Payment Checkout header label */}
              <div className="bg-[#f4f4f6] px-4 py-2.5 border-b border-neutral-100 flex items-center justify-between">
                <span className="text-[11px] font-bold font-sans text-neutral-700 tracking-wide">Payment Checkout</span>
                <div className="px-2 py-0.5 bg-white border border-neutral-200 rounded text-[9px] font-mono flex items-center gap-0.5 font-bold text-neutral-500">
                  <span>🇬🇧</span>
                  <span>English</span>
                </div>
              </div>

              {/* Custom alert updates line */}
              <div className="bg-orange-50 px-4 py-1.5 border-b border-orange-100 text-center">
                <p className="text-[10px] font-sans font-bold text-[#E65100]">
                  🎉 Nagad ডিপোজিট সম্পূর্ণরূপে আপগ্রেড করা হয়েছে
                </p>
              </div>

              {/* Nagad Orange Gradient Banner featuring timer countdown */}
              <div className="bg-gradient-to-r from-[#F05A28] to-[#E65100] px-5 py-5 text-white text-center flex flex-col items-center justify-center relative">
                <div className="flex items-center gap-1.5 mb-1 bg-black/10 px-3 py-1 rounded-full border border-white/5">
                  <img
                    src="https://blogger.googleusercontent.com/img/a/AVvXsEjf9rEAPN2855k8eMTTfPmJkWhRijyrq0rKR0W__LuzQS132rJsK4w0CJjC3uRFdGOuhpRH03kC9pDCa0nPuLIJyay75Wfcqwiowa1kFjvWJc2kYPnPerc5u-gNtucGjjNxs7kSKQE0C-QHSoLX9CvuQH7FOukoyZaJp7SxndsF6FArmU6YGKOELRhwVac=s16000"
                    alt="Nagad Header"
                    className="h-6 object-contain brightness-0 invert"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[13px] font-black tracking-wide">Nagad Deposit</span>
                </div>
                <div className="mt-1 bg-black/20 px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 text-orange-200 border border-white/5">
                  <span>বাকি সময়:</span>
                  <span className="text-white font-black">{formatTimer(countdown)}</span>
                </div>
              </div>

              {/* Body form contents */}
              <div className="p-4 sm:p-5 bg-neutral-50 flex flex-col gap-4">
                
                {/* Real-time calculated BDT rate block */}
                <div className="bg-white rounded-xl p-3 border border-neutral-100 shadow-sm flex flex-col items-center text-center">
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xl font-black text-[#F05A28]">৳ {service.priceBDT.toLocaleString()} BDT</span>
                    <button
                      onClick={() => handleCopyText(`${service.priceBDT}`, "Amount")}
                      className="p-1 rounded text-neutral-400 hover:text-[#F05A28] transition-colors cursor-pointer"
                      title="Copy Amount BDT"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="mt-1 text-[8px] font-sans font-black text-[#F05A28] bg-[#F05A28]/5 border border-[#F05A28]/15 px-2 py-0.5 rounded uppercase">
                    অনুগ্রহ করে পরিমাণ পরিবর্তন করবেন না
                  </div>
                </div>

                {/* Step Instructions Panel containing receivers number */}
                <div className="bg-white rounded-xl p-3.5 border border-neutral-200 shadow-sm flex flex-col gap-2.5">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-700">
                    <span className="bg-[#F05A28] text-white w-4.5 h-4.5 rounded-full flex items-center justify-center font-serif text-[9px]">১</span>
                    <span>পার্সোনাল সেন্ড মানি করুন</span>
                  </div>
                  <p className="text-[9px] text-red-500 font-semibold leading-normal">🔔 এই Nagad নম্বরটিতে সেন্ড মানি করুন।</p>
                  
                  <div className="p-2.5 bg-neutral-50 rounded-lg flex items-center justify-between border border-neutral-100">
                    <div className="text-left font-mono">
                      <span className="text-[8px] font-bold text-neutral-400 block uppercase">নগদ অ্যাকাউন্ট</span>
                      <span className="text-xs font-black text-neutral-800 tracking-wider">{receiverNumber}</span>
                    </div>
                    <button
                      onClick={() => handleCopyText(receiverNumber, "Nagad Number")}
                      className="px-2 py-1 bg-[#F05A28]/5 border border-[#F05A28]/20 hover:bg-[#F05A28]/10 text-[#F05A28] rounded text-[9px] font-mono tracking-wider font-black uppercase cursor-pointer"
                    >
                      {copiedText === "Nagad Number" ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Submitting the verified transaction identification details */}
                <div className="bg-white rounded-xl p-3.5 border border-neutral-200 shadow-sm flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-700">
                    <span className="bg-[#F05A28] text-white w-4.5 h-4.5 rounded-full flex items-center justify-center font-serif text-[9px]">২</span>
                    <span>লেনদেন আইডি প্রবেশ করুন</span>
                  </div>
                  
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="লেনদেন আইডি (যেমনঃ 73SHY8XI)"
                    className="w-full py-2 px-3 bg-neutral-50 border border-neutral-300 rounded-lg text-center font-mono text-xs font-bold uppercase tracking-widest text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>

                {errorMessage && (
                  <div className="p-2.5 bg-red-50 text-red-600 text-[10px] font-sans font-medium rounded-lg border border-red-200 flex items-center gap-1 justify-center leading-tight">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Confirm payments layout */}
                <button
                  onClick={handleConfirmOrder}
                  className="w-full py-3 bg-[#F05A28] text-white rounded-xl text-center font-bold text-xs uppercase tracking-widest hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer shadow-md shadow-orange-500/10"
                >
                  {lang === "bn" ? "অর্ডার নিশ্চিত করুন" : "Confirm Order"}
                </button>

              </div>

              {/* Hotlines info line */}
              <div className="bg-neutral-100 border-t border-neutral-200 py-3 text-center text-[9px] text-neutral-400 font-mono tracking-wider">
                সহায়তা: <span className="text-[#F05A28] font-bold">16167</span> বা <span className="text-neutral-500 font-bold">09609616167</span>
              </div>
              
            </div>
          )}

          {/* ========================================================= */}
          {/* 3. ROCKET DESIGN PORTAL CLONE */}
          {/* ========================================================= */}
          {method === "rocket" && (
            <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl overflow-hidden text-neutral-800 border border-neutral-200 flex flex-col font-sans transition-all duration-200">
              
              {/* Header bar section */}
              <div className="bg-[#8c329c] px-4.5 py-3.5 flex items-center justify-between text-white border-b border-purple-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center p-1 font-serif text-[13px]">
                    🚀
                  </div>
                  <div className="text-left font-sans">
                    <span className="text-xs font-black uppercase tracking-wider block leading-none">DBBL Rocket</span>
                    <span className="text-[8px] text-purple-200 uppercase tracking-widest font-bold block mt-0.5">Mobile Banking</span>
                  </div>
                </div>
                <button onClick={onClose} className="text-purple-200 hover:text-white text-lg leading-none cursor-pointer">×</button>
              </div>

              {/* DBBL Rocket Sub-header details */}
              <div className="bg-[#f2ebf4] px-5 py-3 flex items-center justify-between border-b border-purple-100">
                <div className="font-sans">
                  <span className="text-[8px] font-bold uppercase tracking-wider text-purple-600 font-mono">Invoice Order</span>
                  <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{invoiceId}</div>
                </div>
                <div className="text-right">
                  <span className="text-[8px] text-[#8c329c] font-bold uppercase font-mono block">Order value BDT</span>
                  <span className="text-[14px] font-black text-[#8c329c] leading-none">৳ {service.priceBDT}</span>
                </div>
              </div>

              {/* Dynamic body inputs details */}
              <div className="p-5 sm:p-6 bg-neutral-50 flex flex-col gap-4">
                
                {/* Send Money manual details template */}
                <div className="bg-white rounded-xl p-3 border border-purple-200/50 shadow-sm flex flex-col gap-2">
                  <p className="text-[10px] sm:text-[11px] text-neutral-600 leading-normal font-sans">
                    রকেট পার্সোনাল নাম্বারে <strong className="text-neutral-800">Send Money</strong> সম্পন্ন করুন। পরিমাণ: <strong className="text-purple-700">৳{service.priceBDT} BDT</strong>
                  </p>
                  
                  <div className="bg-neutral-50 px-3 py-1.5 rounded-lg border border-purple-100 flex justify-between items-center font-mono">
                    <span className="text-xs font-bold text-[#8c329c] tracking-wider">{receiverNumber}</span>
                    <button
                      onClick={() => handleCopyText(receiverNumber, "Rocket Number")}
                      className="px-2 py-0.5 bg-[#8c329c]/5 hover:bg-[#8c329c]/10 text-[#8c329c] text-[8px] uppercase font-bold rounded cursor-pointer"
                    >
                      {copiedText === "Rocket Number" ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Transaction ID input box directly */}
                <div className="flex flex-col gap-1.5 bg-white p-3 rounded-xl border border-purple-200/50 shadow-sm">
                  <label className="text-[9px] font-mono text-purple-600 uppercase tracking-widest font-black block">
                    transaction code id (TxnID)
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="যেমনঃ RO-490382A9K8"
                    className="w-full py-2 px-3 border border-neutral-300 rounded font-mono text-xs tracking-wider uppercase font-extrabold focus:outline-none focus:ring-2 focus:ring-purple-300 text-center text-neutral-800"
                  />
                </div>

                {errorMessage && (
                  <div className="p-2 sm:p-3 bg-red-100/50 text-red-600 text-[10px] font-sans font-medium rounded border border-red-200/80 flex items-center justify-center gap-1 leading-tight">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  onClick={handleConfirmOrder}
                  className="w-full py-3 bg-[#8c329c] hover:bg-[#7a2c88] text-white rounded-xl font-bold font-sans text-xs uppercase tracking-widest text-center transition-all cursor-pointer mt-1"
                >
                  {lang === "bn" ? "অর্ডার নিশ্চিত করুন" : "Confirm Order"}
                </button>
              </div>

              {/* Bottom DBBL support details */}
              <div className="bg-neutral-100 py-3 border-t border-neutral-200 text-center flex flex-col items-center justify-center gap-0.5 text-[9px] font-semibold text-neutral-400">
                <span>Dutch-Bangla Bank Help Line: 16216</span>
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* TOAST indicator for clipboard feedback matching the PNG popup nicely */}
          {/* ========================================================= */}
          {copiedText && (
            <div className="absolute top-4 right-4 z-50 bg-[#160c2d] border border-green-500/50 px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 animate-bounce">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-[10px] font-mono text-green-400">{copiedText} copied to clipboard!</span>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
