import { useState } from "react";
import { GitBranch, Star, Clock, Trophy, Server, Smartphone, Monitor } from "lucide-react";

interface SkillItem {
  name: string;
  level: number;
  projectCount: number;
  category: "frontend" | "backend" | "marketing" | "other";
}

const EXPERTISE_SKILLS: SkillItem[] = [
  { name: "React / React Native", level: 96, projectCount: 42, category: "frontend" },
  { name: "TypeScript / ESNext", level: 92, projectCount: 38, category: "frontend" },
  { name: "Tailwind CSS / Syne UI", level: 98, projectCount: 56, category: "frontend" },
  { name: "NodeJS / Express Server", level: 88, projectCount: 29, category: "backend" },
  { name: "SMM Panel Automation Integrations", level: 95, projectCount: 74, category: "backend" },
  { name: "SEO Optimization & Audits", level: 94, projectCount: 110, category: "marketing" },
  { name: "Meta targeted Ad Campaigns / Pixel", level: 90, projectCount: 82, category: "marketing" },
  { name: "Cinematic Video Editing & Shorts", level: 91, projectCount: 45, category: "other" },
  { name: "Database Entries / Google Sheets Data", level: 95, projectCount: 150, category: "other" },
];

export default function SkillExpertiseDashboard({ lang }: { lang: "en" | "bn" }) {
  const [activeCategory, setActiveCategory] = useState<"all" | "frontend" | "backend" | "marketing">("all");

  const filteredSkills = EXPERTISE_SKILLS.filter(
    (sk) => activeCategory === "all" || sk.category === activeCategory
  );

  // Generate simulated GitHub Contributions (53 weeks * 7 days)
  const columns = 28; // Reduced columns list to fit mobile beautifully
  const contributionGrid = Array.from({ length: 7 }, (_, dayIdx) =>
    Array.from({ length: columns }, (_, colIdx) => {
      const commitWeight = (dayIdx * colIdx + 11) % 5; // pseudo-random commits 0-4
      let colorClass = "bg-[#161b22]"; // neutral empty
      if (commitWeight === 1) colorClass = "bg-green-950/30 border-green-800/10";
      else if (commitWeight === 2) colorClass = "bg-green-900/40 border-green-700/20";
      else if (commitWeight === 3) colorClass = "bg-green-600/50 border-green-500/30";
      else if (commitWeight === 4) colorClass = "bg-green-400 border-green-300/30";

      return {
        commits: commitWeight === 0 ? "No" : commitWeight * 2,
        color: colorClass,
      };
    })
  );

  return (
    <div className="flex flex-col gap-8 w-full p-6 sm:p-10 bg-purple-950/5 border border-purple-900/20 rounded-[32px] overflow-hidden my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-extrabold block mb-1">
            {lang === "bn" ? "লাইভ স্কিল ট্র্যাকার" : "Live Competencies Index"}
          </span>
          <h3 className="text-2xl font-display font-black text-white">
            {lang === "bn" ? "প্রযুক্তিগত দক্ষতা এবং গিটহাব পরিসংখ্যান" : "Tech Stack Expertise & Contributions"}
          </h3>
        </div>

        {/* Categories toggler */}
        <div className="flex flex-wrap gap-1 bg-purple-950/40 border border-purple-900/40 p-1 rounded-xl">
          {(["all", "frontend", "backend", "marketing"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-purple-600 text-white font-bold"
                  : "text-purple-300/70 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* GitHub Commits Showcase Graph Mock */}
      <div className="bg-neutral-950/60 p-5 rounded-2xl border border-purple-950/40 flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-950/40 pb-2.5">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-emerald-400 font-bold">
              github.com/freelancer-tachin
            </span>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono text-purple-400">
            <span>2,084 Commits this year 🎯</span>
            <span className="hidden sm:inline">Active Production Branch: Main</span>
          </div>
        </div>

        {/* Contribution Matrix Grid */}
        <div className="overflow-x-auto pb-1 no-scrollbar flex flex-col gap-1 w-full">
          {contributionGrid.map((row, dayIdx) => (
            <div key={dayIdx} className="flex gap-1 shrink-0">
              {row.map((item, colIdx) => (
                <div
                  key={colIdx}
                  className={`w-3.5 h-3.5 rounded-sm border shrink-0 transition-all hover:scale-125 duration-100 ${item.color}`}
                  title={`${item.commits} operations executed on day`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center text-[9px] font-mono text-purple-300/40">
          <span>Less Activities</span>
          <div className="flex gap-1 items-center">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#161b22] border border-white/5" />
            <div className="w-2.5 h-2.5 rounded-sm bg-green-950/30" />
            <div className="w-2.5 h-2.5 rounded-sm bg-green-900/40" />
            <div className="w-2.5 h-2.5 rounded-sm bg-green-600/50" />
            <div className="w-2.5 h-2.5 rounded-sm bg-green-400" />
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Interactive skill columns with count animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((sk) => (
          <div
            key={sk.name}
            className="group relative bg-[#090315]/50 border border-purple-950/40 p-5 rounded-2xl overflow-hidden hover:border-purple-500/25 transition-all text-left"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/5 to-transparent blur-xl pointer-events-none" />

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-medium text-purple-200">
                {sk.name}
              </span>
              <span className="text-xs font-mono text-amber-300 font-bold bg-amber-400/5 px-2 py-0.5 rounded border border-amber-300/10">
                {sk.level}%
              </span>
            </div>

            {/* Glowing index bar */}
            <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 rounded-full transition-all duration-1000 group-hover:shadow-[0_0_8px_#8b5cf6]"
                style={{ width: `${sk.level}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-purple-400/60">
              <span className="flex items-center gap-1">
                <Trophy className="w-3 h-3 text-pink-400" />
                {sk.projectCount} Projects
              </span>
              <span>Mastery Confirmed</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
