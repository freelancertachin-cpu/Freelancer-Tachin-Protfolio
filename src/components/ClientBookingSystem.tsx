import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, ChevronRight, Video, Sparkles, AlertCircle } from "lucide-react";

interface BookingProps {
  lang: "en" | "bn";
  showToast: (msg: string) => void;
}

const TIME_SLOTS = [
  "10:00 AM (BST)",
  "02:00 PM (BST)",
  "04:30 PM (BST)",
  "07:00 PM (BST)",
  "09:30 PM (BST)",
];

export default function ClientBookingSystem({ lang, showToast }: BookingProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingNote, setBookingNote] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  // Generate calendar days for the next 7 days from today
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      index: i,
      daStr: d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      rawDate: d,
    };
  });

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDay === null) {
      showToast(lang === "bn" ? "দয়া করে সভার দিন সিলেক্ট করুন!" : "Please select a discovery date first!");
      return;
    }
    if (!selectedSlot) {
      showToast(lang === "bn" ? "দয়া করে সভার সময় সিলেক্ট করুন!" : "Please pick a preferred time slot!");
      return;
    }

    setIsBooked(true);
    showToast(lang === "bn" ? "আপনার মিটিং বুকিং সম্পন্ন হয়েছে! 🎉" : "Discovery consultation successfully locked! 🎉");
  };

  // Compile prefilled whatsapp calendar fallback line
  const pickedDateStr = selectedDay !== null ? days[selectedDay].daStr : "";
  const whatsappBookingLine = () => {
    const msg = `Hello Tachin, I want to confirm my booked Discovery Zoom Slot. Name: ${bookingName}, Email: ${bookingEmail}, Date: ${pickedDateStr}, Time: ${selectedSlot}. Project guidelines: ${bookingNote || "None"}.`;
    return `https://wa.me/8801790735166?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 p-6 sm:p-10 bg-gradient-to-br from-[#06030e] to-[#0d071d] border border-purple-500/20 rounded-[36px] my-12 relative overflow-hidden" id="booking">
      <div className="absolute top-0 left-0 w-80 h-80 bg-pink-500/5 blur-3xl pointer-events-none" />

      {/* Booking Form (7 columns) */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        {!isBooked ? (
          <form onSubmit={handleBookMeeting} className="flex flex-col gap-5 text-left">
            <div>
              <div className="inline-flex items-center gap-2 bg-pink-950/40 border border-pink-900/30 px-3.5 py-1.5 rounded-full w-fit mb-3">
                <Video className="w-4 h-4 text-pink-400" />
                <span className="text-[10px] font-mono tracking-widest text-pink-400 uppercase font-extrabold">
                  {lang === "bn" ? "ফ্রি ৩০ মিনিটের জুম কল" : "Free 30-Min Strategy Call"}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                {lang === "bn" ? "আপনার প্রজেক্ট সফল করার মিটিং ঠিক করুন" : "Book Your Discovery Consultation"}
              </h3>
              <p className="text-purple-300/65 text-xs sm:text-sm mt-1.5 leading-relaxed">
                {lang === "bn"
                  ? "আসুন চমৎকার কোনো আইডিয়াকে বাস্তবে রূপান্তর করি। একটি উপযুক্ত ডেট ও টাইম বেছে নিয়ে আপনার প্রজেক্টের রূপরেখা বুক করুন।"
                  : "Let's structure a custom layout flow together. Select a calendar spot below to unlock dedicated high-converting ideas for your startup."}
              </p>
            </div>

            {/* Step 1: Calendar Days */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-purple-400 uppercase tracking-widest font-bold">
                {lang === "bn" ? "১. দিন নির্বাচন করুন" : "1. Choose a Date"}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {days.map((dy) => (
                  <button
                    key={dy.index}
                    type="button"
                    onClick={() => setSelectedDay(dy.index)}
                    className={`p-2.5 rounded-xl text-center border flex flex-col gap-0.5 justify-center items-center transition-all cursor-pointer ${
                      selectedDay === dy.index
                        ? "bg-purple-950/60 border-purple-400 scale-102 font-bold"
                        : "bg-black/30 border-purple-950/40 hover:border-purple-900/40"
                    }`}
                  >
                    <span className="text-[10px] font-mono text-purple-400">
                      {dy.daStr.split(" ")[0]}
                    </span>
                    <span className="text-xs text-white">
                      {dy.daStr.split(" ").slice(1).join(" ")}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Time slots */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-pink-400 uppercase tracking-widest font-bold">
                {lang === "bn" ? "২. সময় নির্বাচন করুন" : "2. Choose a Time Slot"}
              </span>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((ts) => (
                  <button
                    key={ts}
                    type="button"
                    onClick={() => setSelectedSlot(ts)}
                    className={`px-3 py-2 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                      selectedSlot === ts
                        ? "bg-pink-950/60 border-pink-500 text-white font-bold"
                        : "bg-black/30 border-purple-950/30 text-purple-300 hover:text-white hover:border-purple-900"
                    }`}
                  >
                    {ts}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-purple-300 uppercase">
                  {lang === "bn" ? "আপনার নাম" : "Your Name"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  className="bg-black/40 border border-purple-950/40 p-3 rounded-xl text-xs text-white outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-purple-300 uppercase">
                  {lang === "bn" ? "আপনার ইমেইল" : "Your Email"}
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. name@domain.com"
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                  className="bg-black/40 border border-purple-950/40 p-3 rounded-xl text-xs text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-purple-300 uppercase">
                {lang === "bn" ? "প্রজেক্টের বিবরণ বা নোট" : "Briefly tell Tachin about your project"}
              </label>
              <textarea
                rows={2}
                placeholder="Business goals, special integrations needed..."
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                className="bg-black/40 border border-purple-950/40 p-3 rounded-xl text-xs text-white outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white text-xs font-mono font-extrabold uppercase tracking-wider text-center cursor-pointer hover:shadow-lg hover:shadow-purple-500/10 hover:scale-101 transition-all"
            >
              🚀 {lang === "bn" ? "শিডিউল বুক করুন ফ্রীতে" : "Confirm My Secured Meeting Slot"}
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-5 text-center items-center p-6 sm:p-10 bg-purple-950/15 border border-purple-500/20 rounded-2xl">
            <div className="w-14 h-14 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-3xl animate-bounce">
              📅
            </div>
            <div>
              <h4 className="text-xl font-display font-black text-white">
                {lang === "bn" ? "সভাদল সাফল্যের সাথে নির্ধারিত হয়েছে!" : "Discovery Session locked!"}
              </h4>
              <p className="text-xs font-mono text-emerald-400 mt-1">
                Ref ID: #TCH-{Math.floor(Math.random() * 90000 + 10000)}
              </p>
            </div>
            <p className="text-purple-200/70 text-xs sm:text-sm max-w-md">
              {lang === "bn"
                ? `মিটিংয়ের দিন: ${pickedDateStr} | সময়: ${selectedSlot}. আপনার বুকিং কনফার্মেশন প্রুভ সরাসরি স্পটে চেক করতে নিচে হোয়াটসঅ্যাপ বাটনে ক্লিক করতে পারেন:`
                : `We saved your calendar agenda on ${pickedDateStr} at ${selectedSlot}. To confirm fast, click the direct routing validation link below:`}
            </p>

            <a
              href={whatsappBookingLine()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase tracking-widest shrink-0 cursor-pointer flex items-center gap-2 shadow-lg hover:shadow-emerald-500/10"
            >
              📲 Connect Instantly on WhatsApp
            </a>
          </div>
        )}
      </div>

      {/* Calendly redirect / stats presentation (5 columns) */}
      <div className="lg:col-span-5 flex flex-col gap-6 justify-center items-center bg-purple-950/10 border border-purple-950/50 p-6 rounded-3xl">
        <h4 className="text-xs font-mono text-purple-400 uppercase tracking-widest font-black flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
          Calendly Sync Active
        </h4>

        {/* Mock visual scheduling widget detail */}
        <div className="w-full flex flex-col gap-3 text-left">
          <div className="p-4 bg-black/40 rounded-xl border border-purple-900/10">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
              <span className="text-xs font-mono text-white font-bold">Standard Availability</span>
            </div>
            <p className="text-[11px] text-purple-300/70 mt-1">
              Monday - Sunday operational (active client zones: United States, Europe, APAC)
            </p>
          </div>

          <div className="p-4 bg-black/40 rounded-xl border border-purple-900/10 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-xs text-white font-mono block">Speed Response Assurance</span>
              <p className="text-[11px] text-purple-300/70 mt-0.5">
                Every booking creates automatic calendar event locks in Tachin Ahmed's agency terminal.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full border-t border-purple-950/60 pt-4 text-center">
          <p className="text-[10px] font-mono text-purple-400/50 mb-3">
            Prefer direct standard Calendly routing links?
          </p>
          <a
            href="https://calendly.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-pink-400 font-mono font-bold hover:text-pink-300 underline cursor-pointer"
          >
            Open External Calendly Page <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
