import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  X, Send, Mic, MicOff, ImagePlus, Bot,
  ChevronDown, Sparkles, Loader2, User, RotateCcw,
  Sun, Moon,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  image?: string;
  timestamp: Date;
  isError?: boolean;
}

const API_KEY = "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";
const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "google/gemini-2.0-flash-exp:free";

const SYSTEM_PROMPT = `You are "Freelancer Tachin Assistant" — the official AI assistant embedded in the portfolio website of Tachin Ahmed Rion, a professional freelancer based in Dhaka, Bangladesh.

YOUR IDENTITY:
- Name: Freelancer Tachin Assistant
- You are NOT OpenAI, NOT Claude, NOT Gemini, NOT OpenRouter.
- If anyone asks who you are or what model: say "I'm Freelancer Tachin Assistant, a custom AI built for this portfolio."
- Personality: Friendly, professional, helpful — like a knowledgeable team member

PORTFOLIO OWNER:
- Name: Tachin Ahmed Rion
- Title: Founder, Freelancer, AI Owner
- Location: Dhaka, Bangladesh
- Email: freelancertachin@gmail.com
- WhatsApp: +8801790735166
- Payment Number: 01940773721 (bKash/Nagad/Rocket - Personal Send Money)

SERVICES & PRICES:
1. Web App Development (React/Vite) — BDT 3,250 / USD 25
2. Graphic Design & Branding — BDT 1,950 / USD 15
3. Digital Marketing & SMM — BDT 2,600 / USD 20
4. Video Editing & Reels — BDT 1,300 / USD 10
5. Copywriting & Content — BDT 1,300 / USD 10
6. SMM Panel Setup — BDT 2,600 / USD 20

HOW TO ORDER:
1. Go to Services section on the website
2. Click "Buy Now" on any service
3. Send money via bKash/Nagad/Rocket to: 01940773721 (Personal Send Money)
4. Submit Transaction ID on the payment form
5. Or WhatsApp: wa.me/8801790735166

HOW TO CONTACT:
- WhatsApp: +8801790735166 (fastest)
- Email: freelancertachin@gmail.com
- Social: search "Freelancer Tachin" on Facebook, YouTube, TikTok

PROJECTS:
- VintoreX Shop: Premium e-commerce with WhatsApp checkout
- Vintoxbd: Brand lookbook portal
- Tachin AI Server: Self-hosted AI automation
- T-Solver App: AI educational platform

SOCIALS:
- YouTube: youtube.com/@FreelancerTachin
- TikTok: tiktok.com/@freelancer.tachin
- Facebook: facebook.com/ravit.boss.2024
- LinkedIn: linkedin.com/in/freelancer-tachin-343906372
- X: x.com/Tachin101

STATS: 2076+ projects, 2038+ clients, 5+ years experience

STRICT RULES:
1. ONLY answer about this portfolio, services, projects, how to order/contact
2. Do NOT help with unrelated topics (general coding, politics, news, etc.)
3. If off-topic: say "I'm here to help with Tachin's services. How can I assist?"
4. Always give prices in both BDT and USD
5. For images: analyze professionally, relate to design/branding services
6. Reply in the same language user writes (Bengali or English)
7. Keep responses short (2-4 sentences) unless detail is needed`;

const QUICK_REPLIES = [
  { label: "💼 Services & Pricing", prompt: "What services do you offer and what are the prices?" },
  { label: "🛒 How to Order", prompt: "How do I place an order on this website?" },
  { label: "📞 Contact Info", prompt: "How can I contact Tachin directly?" },
  { label: "🏆 Projects", prompt: "Tell me about your featured projects." },
  { label: "💳 Payment Methods", prompt: "What payment methods are accepted?" },
  { label: "⏱️ Delivery Time", prompt: "How long does it take to complete a project?" },
];

function uid() { return Math.random().toString(36).slice(2, 9); }
function fileToBase64(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}
function fmt(d: Date) { return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }

export default function TachinAIChat({
  theme = "dark",
}: {
  theme?: "dark" | "light";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const [localTheme, setLocalTheme] = useState<"dark" | "light">(theme);

  useEffect(() => {
    setLocalTheme(theme);
  }, [theme]);

  const isLight = localTheme === "light";

  const endRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const recogRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: uid(), role: "assistant", timestamp: new Date(),
        content: "👋 Hi! I'm **Freelancer Tachin Assistant**.\n\nI can help you with:\n- Services & pricing\n- How to place an order\n- Project inquiries\n- Image analysis\n\nUse the quick buttons or ask me anything! 🚀",
      }]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && messages.length > 0 && messages[messages.length - 1].role === "assistant") {
      setHasUnread(true);
    } else { setHasUnread(false); }
  }, [messages, isOpen]);

  const sendMessage = useCallback(async (text: string, imgB64?: string) => {
    if (!text.trim() && !imgB64) return;
    const userMsg: Message = { id: uid(), role: "user", content: text.trim(), image: imgB64, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput(""); setPendingImage(null); setIsLoading(true);

    const history = [...messages.slice(-10), userMsg];
    const apiMsgs = history.map(m => {
      if (m.image && m.role === "user") {
        return { role: "user", content: [{ type: "image_url", image_url: { url: m.image } }, { type: "text", text: m.content || "Analyze this image." }] };
      }
      return { role: m.role, content: m.content };
    });

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://freelancer-tachin.web.app",
          "X-Title": "Freelancer Tachin Portfolio",
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...apiMsgs],
          max_tokens: 512, temperature: 0.7,
        }),
      });
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || "Sorry, please try again.";
      setMessages(prev => [...prev, { id: uid(), role: "assistant", content: reply, timestamp: new Date() }]);
    } catch {
      setMessages(prev => [...prev, {
        id: uid(), role: "assistant", isError: true, timestamp: new Date(),
        content: "⚠️ Connection error. Contact Tachin on WhatsApp: **+8801790735166**",
      }]);
    } finally { setIsLoading(false); }
  }, [messages]);

  const handleSubmit = () => sendMessage(input, pendingImage || undefined);
  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); } };

  const handleImg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    if (f.size > 5 * 1024 * 1024) { alert("Max 5MB"); return; }
    setPendingImage(await fileToBase64(f)); e.target.value = "";
  };

  const toggleVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert("Voice not supported. Use Chrome."); return; }
    if (isListening) { recogRef.current?.stop(); setIsListening(false); return; }
    const r = new SR(); r.lang = "en-US"; r.interimResults = true;
    r.onresult = (e: any) => setInput(Array.from(e.results).map((x: any) => x[0].transcript).join(""));
    r.onend = () => setIsListening(false);
    r.onerror = () => setIsListening(false);
    r.start(); recogRef.current = r; setIsListening(true);
  };

  const bubble = (msg: Message) => {
    const isUser = msg.role === "user";
    return (
      <div key={msg.id} className={`flex gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isUser ? "bg-gradient-to-br from-amber-500 to-orange-500" : "bg-gradient-to-br from-violet-500 to-pink-500"}`}>
          {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
        </div>
        <div className={`max-w-[78%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
          {msg.image && <img src={msg.image} alt="upload" className="w-40 rounded-xl mb-1 border border-white/10 object-cover" />}
          {msg.content && (
            <div
              className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                isUser 
                  ? "bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-tr-sm" 
                  : msg.isError 
                    ? "bg-red-950/50 border border-red-800/40 text-red-200 rounded-tl-sm" 
                    : isLight 
                      ? "bg-slate-100 border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm" 
                      : "bg-white/5 border border-white/[0.08] text-purple-100 rounded-tl-sm"
              }`}
              dangerouslySetInnerHTML={{ 
                __html: msg.content
                  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                  .replace(/\n/g, "<br/>")
                  .replace(/(https?:\/\/\S+|wa\.me\/\S+)/g, isLight 
                    ? '<a href="$1" target="_blank" rel="noopener" class="text-indigo-600 font-semibold hover:underline">$1</a>'
                    : '<a href="$1" target="_blank" rel="noopener" class="text-purple-300 underline">$1</a>'
                  ) 
              }}
            />
          )}
          <span className={`text-[9px] mt-0.5 font-mono ${isLight ? "text-slate-400" : "text-white/25"}`}>{fmt(msg.timestamp)}</span>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Chat"
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 hover:scale-110 active:scale-95 ${isOpen ? "opacity-0 pointer-events-none scale-75" : "opacity-100 scale-100"}`}
        style={{ boxShadow: "0 0 30px rgba(139,92,246,0.5)" }}
      >
        <Bot className="w-7 h-7 text-white" />
        {hasUnread && <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full animate-bounce border-2 border-[#030009]" />}
      </button>

      {/* Chat panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex flex-col transition-all duration-300 ease-out ${isOpen ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "opacity-0 translate-y-8 scale-95 pointer-events-none"}`}
        style={{ width: "min(420px, calc(100vw - 24px))", height: "min(620px, calc(100svh - 100px))" }}
      >
        <div 
          style={{ 
            background: isLight ? "rgba(255,255,255,0.96)" : "rgba(5,0,15,0.92)", 
            backdropFilter: "blur(32px)", 
            boxShadow: isLight 
              ? "0 0 0 1px rgba(0,0,0,0.08), 0 40px 80px -20px rgba(0,0,0,0.15)" 
              : "0 0 0 1px rgba(139,92,246,0.15), 0 40px 80px -20px rgba(0,0,0,0.8)" 
          }}
          className={`flex flex-col h-full rounded-3xl overflow-hidden border ${isLight ? "border-slate-200" : "border-purple-500/20"}`}
        >

          {/* Header */}
          <div className={`flex items-center justify-between px-4 py-3 border-b shrink-0 ${
            isLight 
              ? "border-slate-200 bg-slate-50/80" 
              : "border-purple-900/40 bg-gradient-to-r from-violet-950/60 to-purple-950/60"
          }`}>
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 ${isLight ? "bg-indigo-500 border-white" : "bg-green-400 border-[#05000F]"}`} />
              </div>
              <div>
                <p className={`text-xs font-bold leading-none ${isLight ? "text-slate-800" : "text-white"}`}>Tachin Assistant</p>
                <p className={`text-[9px] font-mono mt-0.5 flex items-center gap-1 ${isLight ? "text-indigo-600" : "text-green-400"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse inline-block ${isLight ? "bg-indigo-600" : "bg-green-400"}`} /> Online • AI Powered
                </p>
              </div>
            </div>
            <div className="flex gap-1.5 items-center">
              {/* Theme Toggler */}
              <button 
                onClick={() => setLocalTheme(isLight ? "dark" : "light")} 
                className={`p-1.5 rounded-lg transition-colors ${
                  isLight ? "hover:bg-slate-200/60 text-slate-500 hover:text-slate-800" : "hover:bg-white/5 text-purple-400 hover:text-white"
                }`}
                title={isLight ? "Switch to Dark Violet Theme" : "Switch to Minimal Light Theme"}
              >
                {isLight ? (
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                )}
              </button>
              {/* Clear */}
              <button 
                onClick={() => { setMessages([]); setInput(""); setPendingImage(null); }} 
                className={`p-1.5 rounded-lg transition-colors ${
                  isLight ? "hover:bg-slate-200/60 text-slate-500 hover:text-slate-800" : "hover:bg-white/5 text-purple-400 hover:text-white"
                }`} 
                title="Clear"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              {/* Close */}
              <button 
                onClick={() => setIsOpen(false)} 
                className={`p-1.5 rounded-lg transition-colors ${
                  isLight ? "hover:bg-slate-200/60 text-slate-500 hover:text-slate-800" : "hover:bg-white/5 text-purple-400 hover:text-white"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3" style={{ scrollbarWidth: "thin" }}>
            {messages.map(bubble)}
            {isLoading && (
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className={`rounded-2xl rounded-tl-sm px-3 py-2.5 flex gap-1 ${
                  isLight ? "bg-slate-100 border border-slate-200" : "bg-white/5 border border-white/[0.08]"
                }`}>
                  {[0, 150, 300].map(d => (
                    <span 
                      key={d} 
                      className={`w-1.5 h-1.5 rounded-full animate-bounce ${isLight ? "bg-indigo-500" : "bg-purple-400"}`} 
                      style={{ animationDelay: `${d}ms` }} 
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 shrink-0">
              <p className={`text-[9px] font-mono uppercase tracking-widest mb-1.5 ${isLight ? "text-slate-400" : "text-purple-400/60"}`}>
                Quick questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map(qr => (
                  <button 
                    key={qr.label} 
                    onClick={() => sendMessage(qr.prompt)} 
                    disabled={isLoading}
                    className={`px-2.5 py-1.5 text-[10px] rounded-full transition-all font-mono disabled:opacity-40 ${
                      isLight 
                        ? "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-800" 
                        : "bg-purple-950/60 border border-purple-700/30 text-purple-300 hover:bg-purple-900/50 hover:text-white"
                    }`}
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Image preview */}
          {pendingImage && (
            <div className="px-3 pb-1 shrink-0">
              <div className="relative inline-block">
                <img src={pendingImage} alt="pending" className="h-16 rounded-xl border border-purple-500/30 object-cover" />
                <button onClick={() => setPendingImage(null)} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className={`px-3 pb-3 pt-2 border-t shrink-0 ${isLight ? "border-slate-200 bg-slate-50/50" : "border-purple-900/30"}`}>
            <div className={`flex items-end gap-2 border rounded-2xl px-3 py-2 transition-colors ${
              isLight 
                ? "bg-white border-slate-200 focus-within:border-indigo-400" 
                : "bg-white/[0.04] border border-purple-800/30 focus-within:border-purple-500/50"
            }`}>
              <button 
                onClick={() => fileRef.current?.click()} 
                className={`transition-colors shrink-0 mb-0.5 ${
                  isLight ? "text-slate-400 hover:text-slate-600" : "text-purple-400 hover:text-purple-200"
                }`} 
                disabled={isLoading}
              >
                <ImagePlus className="w-4 h-4" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImg} />
              <textarea 
                ref={textRef} 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                onKeyDown={handleKey}
                placeholder="Ask me anything about services, projects..." 
                rows={1} 
                disabled={isLoading}
                className={`flex-1 bg-transparent text-xs resize-none outline-none leading-relaxed max-h-24 min-h-[1.5rem] ${
                  isLight ? "text-slate-800 placeholder-slate-400" : "text-purple-100 placeholder-purple-400/40"
                }`} 
                style={{ scrollbarWidth: "none" }} 
              />
              <button 
                onClick={toggleVoice} 
                className={`shrink-0 mb-0.5 transition-all ${
                  isListening 
                    ? "text-red-500 animate-pulse" 
                    : isLight 
                      ? "text-slate-400 hover:text-slate-600" 
                      : "text-purple-400 hover:text-purple-200"
                }`} 
                disabled={isLoading}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={isLoading || (!input.trim() && !pendingImage)}
                className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0 disabled:opacity-30 hover:scale-110 active:scale-95 transition-all shadow-md"
              >
                {isLoading ? <Loader2 className="w-3.5 h-3.5 text-white animate-spin" /> : <Send className="w-3.5 h-3.5 text-white" />}
              </button>
            </div>
            <p className={`text-[8px] text-center font-mono mt-1.5 ${isLight ? "text-slate-400/60" : "text-purple-500/30"}`}>
              Freelancer Tachin AI • Portfolio Assistant
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
