import React, { useState } from "react";
import { Lock, FileCheck, CheckCircle2, Circle, Upload, FileText, Send, Calendar, Clock } from "lucide-react";

interface ClientDashboardProps {
  lang: "en" | "bn";
  showToast: (msg: string) => void;
}

interface ProjectMilestone {
  id: string;
  name: string;
  nameBN: string;
  date: string;
  completed: boolean;
}

interface MockProject {
  id: string;
  title: string;
  titleBN: string;
  progress: number;
  expectedDelivery: string;
  expectedDeliveryBN: string;
  milestones: ProjectMilestone[];
  logs: string[];
  logsBN: string[];
}

const MOCK_PROJECTS: Record<string, MockProject> = {
  "vintorex-334": {
    id: "vintorex-334",
    title: "VintoreX Shop Checkout Upgrade",
    titleBN: "ভিন্টোরেক্স শপ পেমেন্ট ও কার্ট আপডেট",
    progress: 75,
    expectedDelivery: "November 18, 2026",
    expectedDeliveryBN: "১৮ নভেম্বর, ২০২৬",
    milestones: [
      { id: "m1", name: "Mobile responsive wireframes", nameBN: "মোবাইল ফ্রেন্ডলি ওয়্যারফ্রেম", date: "Oct 10", completed: true },
      { id: "m2", name: "High conversion product grid layout", nameBN: "আকর্ষণীয় প্রোডাক্ট গ্রিড লেআউট", date: "Oct 22", completed: true },
      { id: "m3", name: "Bkash & SSLCommerz Payment setup", nameBN: "বিকাশ ও পেমেন্ট গেটওয়ে ইন্টিগ্রেশন", date: "Nov 02", completed: true },
      { id: "m4", name: "Performance diagnostics & live launch", nameBN: "পারফরম্যান্স টেস্ট ও লাইভ পাবলিশ", date: "Nov 18", completed: false },
    ],
    logs: [
      "Nov 02: Payment sandbox tests compiled successfully.",
      "Oct 24: High resolution images optimized to next-gen formats.",
      "Oct 15: Checkout path reduced to an instantaneous 3-step loop.",
    ],
    logsBN: [
      "০২ নভেম্বর: পেমেন্ট গেটওয়ে স্যান্ডবক্স টেস্ট সফল হয়েছে।",
      "২৪ অক্টোবর: হাই-রেজোলিউশন ছবিগুলো লোডিং স্পিডের জন্য অপ্টিমাইজড করা হয়েছে।",
      "১৫ অক্টোবর: চেকআউট প্রক্রিয়াটি দ্রুত ৩-স্টেপে সম্পন্ন করার ব্যবস্থা করা হয়েছে।"
    ]
  },
  "ai-pack-990": {
    id: "ai-pack-990",
    title: "Tachin Auto-SMM Intel Dashboard",
    titleBN: "তাছিন অটো-SMM এআই ইন্টেল ড্যাশবোর্ড",
    progress: 100,
    expectedDelivery: "Completed",
    expectedDeliveryBN: "সম্পন্ন হয়েছে",
    milestones: [
      { id: "m1", name: "NLP API Core hooks and setup", nameBN: "এনএলপি এপিআই হুকস ও বেস সেটআপ", date: "Sep 12", completed: true },
      { id: "m2", name: "Workflow database triggers sync", nameBN: "ডাটাবেজ রিদেম ও অটো সিনক্রোনাইজেশন", date: "Sep 20", completed: true },
      { id: "m3", name: "Production server lock & delivery", nameBN: "প্রোডাকশন সার্ভার কনফিগারেশন ও রিলিজ", date: "Sep 28", completed: true },
    ],
    logs: [
      "Sep 28: Final dashboard keys handed over to client.",
      "Sep 22: Added real-time WhatsApp alert hooks.",
    ],
    logsBN: [
      "২৮ সেপ্টেম্বর: ড্যাশবোর্ডের মূল লাইসেন্স চাবি ক্লায়েন্টকে বুঝিয়ে দেওয়া হয়েছে।",
      "২২ সেপ্টেম্বর: রিয়েল-টাইম হোয়াটসঅ্যাপ অ্যালার্ট ট্রিগার যুক্ত হয়েছে।"
    ]
  }
};

export default function ClientDashboard({ lang, showToast }: ClientDashboardProps) {
  const [pin, setPin] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedProj, setSelectedProj] = useState<string>("vintorex-334");
  
  // Custom uploaded files array inside client workspace
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; date: string }>>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pin.trim().toLowerCase();
    if (cleanPin === "client" || cleanPin === "tachin2026") {
      setIsLoggedIn(true);
      showToast(lang === "bn" ? "ক্লায়েন্ট পোর্টালে স্বাগতম! 🔑" : "Welcome back to your client portal! 🔑");
    } else {
      showToast(lang === "bn" ? "ভুল রেফারেন্স পিন কোড! ডেমো পিন: client টাইপ করুন" : "Invalid credential code! Try entering: client");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processMockFile = (name: string, bytesSize: number) => {
    const sizeStr = (bytesSize / 1024).toFixed(1) + " KB";
    const today = new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
      day: "numeric",
      month: "short",
    });

    setUploadedFiles((prev) => [
      { name, size: sizeStr, date: today },
      ...prev,
    ]);
    showToast(lang === "bn" ? "ফাইল সফলভাবে আপলোড হয়েছে! 📄" : "Asset successfully uploaded to sandbox! 📄");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processMockFile(file.name, file.size);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processMockFile(file.name, file.size);
    }
  };

  const activeProject = MOCK_PROJECTS[selectedProj];

  return (
    <div className="flex flex-col gap-6 p-6 sm:p-10 bg-gradient-to-br from-[#0c0416] via-[#05010a] to-[#0a0314] border border-purple-500/15 rounded-[36px] my-12 text-left relative overflow-hidden" id="client-dashboard">
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Title */}
      <div className="border-b border-purple-950/40 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-extrabold block mb-1">
            {lang === "bn" ? "প্রিমিয়াম ক্লায়েন্ট ওয়ার্কস্পেস" : "Premium Client Workspace Portal"}
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
            {lang === "bn" ? "প্রজেক্ট ট্র্যাকিং ও আপডেট ড্যাশবোর্ড" : "Active Project Milestones & Assets"}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {isLoggedIn && (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-xs font-mono text-purple-400 hover:text-white border border-purple-950/40 bg-purple-950/20 px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Secure Lock Out
            </button>
          )}
        </div>
      </div>

      {!isLoggedIn ? (
        /* Login State screen */
        <div className="flex flex-col items-center justify-center py-10 max-w-sm mx-auto text-center gap-5">
          <div className="w-14 h-14 rounded-full bg-purple-950/50 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Lock className="w-6 h-6 animate-pulse" />
          </div>

          <div>
            <h4 className="text-lg font-display font-bold text-white">
              {lang === "bn" ? "ওয়ার্কস্পেস অ্যাক্সেস করুন" : "Enter Project Access Code"}
            </h4>
            <p className="text-xs text-purple-300/60 mt-1">
              {lang === "bn"
                ? "টিমের প্রজেক্ট অগ্রগতি দেখতে আপনার কোড বা ডেমো পিন: client টাইপ করুন"
                : "Input project handle or demonstration code (hint: client) to launch logs"}
            </p>
          </div>

          <form onSubmit={handleLogin} className="w-full flex gap-2">
            <input
              type="password"
              placeholder="e.g. client"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-black/40 border border-purple-900/30 px-4 py-3 rounded-xl text-xs text-white outline-none focus:border-purple-500 text-center font-mono placeholder:text-center"
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl cursor-pointer"
            >
              Verify
            </button>
          </form>
          <span className="text-[10px] font-mono text-slate-500">🔒 Session secured under personal encryption keys</span>
        </div>
      ) : (
        /* Logged In Dashboard console */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
          
          {/* Left pipeline: Selector column + Milestones log (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Select tracker drop dropdown */}
            <div className="flex items-center justify-between bg-purple-950/20 border border-purple-950/60 p-4 rounded-xl">
              <span className="text-xs font-mono text-purple-300">Active Pipeline Instance:</span>
              <select
                value={selectedProj}
                onChange={(e) => setSelectedProj(e.target.value)}
                className="bg-[#05020c] border border-purple-900/40 text-xs font-mono text-white p-2 rounded-lg outline-none cursor-pointer"
              >
                <option value="vintorex-334">Proj: VintoreX Shop Checkout</option>
                <option value="ai-pack-990">Proj: SMM Auto-Intelligence Panel</option>
              </select>
            </div>

            {/* Progress Bar metric details */}
            <div className="bg-purple-955/20 border border-purple-900/20 p-5 rounded-2xl">
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-sm font-display font-bold text-white">
                  {lang === "bn" ? activeProject.titleBN : activeProject.title}
                </span>
                <span className="text-xs font-mono text-amber-300 font-bold bg-amber-400/5 px-2.5 py-0.5 rounded border border-amber-300/10">
                  {activeProject.progress}% {lang === "bn" ? "সম্পন্ন" : "Done"}
                </span>
              </div>
              <div className="w-full h-2.5 bg-neutral-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-505 to-amber-400 rounded-full transition-all duration-1000"
                  style={{ width: `${activeProject.progress}%` }}
                />
              </div>

              <div className="flex items-center gap-4 text-[11px] font-mono mt-3.5 text-purple-400/60">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Delivery Goal: {lang === "bn" ? activeProject.expectedDeliveryBN : activeProject.expectedDelivery}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Status: Standard Velocity
                </span>
              </div>
            </div>

            {/* Milestones list */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-mono text-purple-300 font-bold uppercase tracking-wider">
                Pipeline Milestones Checklist
              </h4>
              <div className="flex flex-col gap-2.5">
                {activeProject.milestones.map((ms) => (
                  <div
                    key={ms.id}
                    className="flex justify-between items-center p-3.5 rounded-xl border border-white/5 bg-white/[0.01]"
                  >
                    <div className="flex items-center gap-3">
                      {ms.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-purple-850 shrink-0" />
                      )}
                      <span className={`text-xs md:text-sm font-medium ${ms.completed ? "text-slate-300 line-through opacity-70" : "text-white"}`}>
                        {lang === "bn" ? ms.nameBN : ms.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-purple-400 bg-purple-950/20 px-2 py-0.5 rounded border border-purple-900/10">
                      {ms.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Log lines */}
            <div className="flex flex-col gap-2 bg-[#090412] p-4.5 rounded-2xl border border-purple-950/70">
              <span className="text-[10px] font-mono text-amber-300 uppercase font-black block tracking-wider">Developer Activity Logs</span>
              <ul className="flex flex-col gap-2 text-xs font-mono text-purple-300/80 mt-2 list-none">
                {(lang === "bn" ? activeProject.logsBN : activeProject.logs).map((lg, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <span className="text-amber-400 select-none">›</span>
                    <span>{lg}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right pipeline: File upload playground sandbox (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h4 className="text-xs font-mono text-pink-400 font-bold uppercase tracking-wider">
              Asset Workspace Sandbox
            </h4>

            {/* Drag & drop asset dropzone */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`p-6 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center gap-3 transition-all relative ${
                dragActive
                  ? "border-pink-500 bg-pink-500/5 scale-102"
                  : "border-purple-950/50 hover:border-purple-900/50 bg-black/10"
              }`}
            >
              <input
                type="file"
                id="workspace-file-upload"
                multiple={false}
                onChange={handleFileChange}
                className="hidden"
              />
              <Upload className="w-8 h-8 text-purple-400 animate-pulse" />
              <div>
                <span className="text-xs font-mono font-bold text-slate-200">
                  Drag files here or{" "}
                  <label
                    htmlFor="workspace-file-upload"
                    className="text-pink-400 cursor-pointer underline hover:text-pink-300"
                  >
                    browse
                  </label>
                </span>
                <p className="text-[10px] text-purple-300/50 mt-1">
                  Upload layouts, copy reference charts daily safely (.pdf, .png, .txt)
                </p>
              </div>
            </div>

            {/* List of uploaded files */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">
                Queued Project Assets ({uploadedFiles.length})
              </span>
              <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto no-scrollbar">
                {uploadedFiles.length > 0 ? (
                  uploadedFiles.map((f, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#080411]/50 border border-purple-950/60 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2 max-w-[70%]">
                        <FileText className="w-4 h-4 text-pink-400 shrink-0" />
                        <span className="text-slate-200 font-medium truncate font-mono text-[11px]" title={f.name}>
                          {f.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-purple-400/80 bg-purple-950/30 px-1.5 py-0.5 rounded border border-purple-900/10">
                          {f.size}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500">
                          {f.date}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs font-mono text-purple-400/40 bg-purple-950/5 border border-purple-900/10 rounded-xl">
                    No files queued (drag asset in sandbox)
                  </div>
                )}
              </div>
            </div>

            {/* Direct message link */}
            <div className="bg-purple-950/20 border border-purple-500/10 p-4 rounded-xl flex items-start gap-2 text-xs">
              <FileCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1">
                <span className="font-mono font-bold text-white">System Sync: Ready</span>
                <p className="text-[11px] text-purple-300/70">
                  Any asset dropped here is staged for instant team workspace ingestion. Contact Tachin to verify files fast!
                </p>
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
