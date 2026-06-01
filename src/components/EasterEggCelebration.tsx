import { useState, useEffect, useRef } from "react";
import { Sparkles, Terminal, Shield, Award, Flame, Coffee, Trophy, Hammer } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function EasterEggCelebration({ lang }: { lang: "en" | "bn" }) {
  const [unlocked, setUnlocked] = useState(false);
  const [konamiIdx, setKonamiIdx] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase() === "b" ? "b" : e.key.toLowerCase() === "a" ? "a" : e.key;
      const targetKey = KONAMI_CODE[konamiIdx];

      if (key === targetKey || (key === "b" && targetKey === "b") || (key === "a" && targetKey === "a")) {
        const nextIdx = konamiIdx + 1;
        setKonamiIdx(nextIdx);
        if (nextIdx === KONAMI_CODE.length) {
          setUnlocked(true);
          setShowConfetti(true);
          setKonamiIdx(0);
        }
      } else {
        setKonamiIdx(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [konamiIdx]);

  // Confetti Animation Canvas
  useEffect(() => {
    if (!showConfetti) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    const colors = ["#a78bfa", "#f472b6", "#fbbf24", "#34d399", "#60a5fa", "#f43f5e"];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 6,
        speedY: Math.random() * 8 + 5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
      });
    }

    let animationId: number;
    let cycles = 0;

    const drawConfetti = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y < canvas.height) {
          active = true;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      cycles++;
      if (active && cycles < 180) {
        animationId = requestAnimationFrame(drawConfetti);
      } else {
        setShowConfetti(false);
      }
    };

    drawConfetti();

    return () => cancelAnimationFrame(animationId);
  }, [showConfetti]);

  return (
    <>
      {showConfetti && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 w-full h-full pointer-events-none z-50 mix-blend-screen"
        />
      )}

      {/* Guide label subtle placeholder */}
      <div className="text-[10px] text-center font-mono opacity-25 mt-4 text-purple-400">
        🤫 {lang === "bn" ? "কি-বোর্ডে কনামী কোড টাইপ করুন: ↑ ↑ ↓ ↓ ← → ← → B A" : "Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A"}
      </div>

      <AnimatePresence>
        {unlocked && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-lg w-full bg-[#050012] border border-pink-500/30 rounded-3xl p-6 md:p-8 overflow-hidden shadow-[0_0_50px_rgba(236,72,153,0.3)]"
            >
              <div className="absolute inset-0 bg-radial from-pink-500/10 to-transparent blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-pink-905/20 pb-4">
                  <div className="flex items-center gap-2.5 text-pink-400">
                    <Terminal className="w-5 h-5 animate-pulse" />
                    <span className="font-mono text-sm tracking-widest font-black uppercase">
                      Classified Dossier Unlocked
                    </span>
                  </div>
                  <button
                    onClick={() => setUnlocked(false)}
                    className="p-1.5 rounded-lg border border-pink-500/20 bg-pink-950/30 text-pink-400 hover:bg-pink-500 hover:text-white transition-all text-xs font-mono cursor-pointer"
                  >
                    Destroy Log
                  </button>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center text-3xl font-display font-black text-white shadow-lg">
                    🕵️‍♂️
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-black text-white">Tachin Ahmed Rion</h3>
                    <p className="text-xs font-mono text-pink-400 tracking-wider">
                      The Rogue Operator (Founder & AI Host)
                    </p>
                  </div>
                </div>

                <p className="text-xs font-mono text-slate-300 leading-relaxed bg-pink-950/10 border border-pink-500/15 p-4 rounded-xl">
                  {lang === "bn"
                    ? "অভিনন্দন! আপনি সাইটের কনামী কোড ইস্টার এগটি আনলক করেছেন। নিচে সাইটের অন-ডিমান্ড ইন্টেলিজেন্স ও ফাইল মেমরির কিছু গোপন তথ্য দেওয়া হলো:"
                    : "Access Granted. You have unlocked the secret terminal protocols. Real-time freelancer workflow and Operational matrices loaded below:"}
                </p>

                <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
                  <div className="flex items-center gap-2 p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-pink-500/20 transition-all">
                    <Coffee className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Caffeine Fuel</p>
                      <p className="font-bold text-white text-xs">8,429 Liters</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-pink-500/20 transition-all">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Bypassed Bugs</p>
                      <p className="font-bold text-white text-xs">100% Resolved</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-pink-500/20 transition-all">
                    <Shield className="w-4 h-4 text-sky-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Server Firewalls</p>
                      <p className="font-bold text-white text-xs">9 Operational</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-pink-500/20 transition-all">
                    <Flame className="w-4 h-4 text-rose-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Streak Level</p>
                      <p className="font-bold text-white text-xs">Over 4 Years</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-pink-905/10 pt-4 text-[10px] font-mono text-pink-300">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    Operational Level: Premium
                  </span>
                  <span>Active IP: Encrypted 🕵️</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
