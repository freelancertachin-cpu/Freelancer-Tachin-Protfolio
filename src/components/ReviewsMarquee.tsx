import { REVIEWS, Review } from "../data";
import { REVIEWS_TRANSLATED } from "../translations";

interface ReviewsMarqueeProps {
  lang?: "en" | "bn";
}

export default function ReviewsMarquee({ lang = "en" }: ReviewsMarqueeProps) {
  // Let's divide reviews into two parts to populate two parallel scrolling lines
  const row1 = REVIEWS.slice(0, 25);
  const row2 = REVIEWS.slice(25, 50);

  const renderCard = (rev: Review) => {
    // Generate star string based on review.stars
    const fullStars = Math.floor(rev.stars);
    const halfStar = rev.stars % 1 !== 0;
    const starString = "★".repeat(fullStars) + (halfStar ? "½" : "") + "☆".repeat(5 - Math.ceil(rev.stars));

    const translatedText = lang === "bn"
      ? (REVIEWS_TRANSLATED.bn[(rev.id - 1) % REVIEWS_TRANSLATED.bn.length] || rev.text)
      : rev.text;

    return (
      <div
        key={`${rev.id}-${rev.author}`}
        className="w-[280px] sm:w-[360px] p-6 mx-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:border-purple-500/30 hover:bg-white/10 group cursor-default"
      >
        <div>
          {/* Stars & Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-amber-400 font-mono text-sm tracking-wide">{starString}</span>
            <span className="text-white/40 text-xs font-mono">{rev.stars.toFixed(1)}</span>
          </div>

          {/* Testimonial text */}
          <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors duration-200">
            “{translatedText}”
          </p>
        </div>

        {/* Client identity */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="font-display font-semibold text-xs sm:text-sm text-purple-300 group-hover:text-purple-200">
            {rev.author}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-white/55">
            {rev.country}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden py-14 flex flex-col gap-6 relative" id="reviews-marquee-container">
      {/* Decorative gradient overlay blocks on both left and right edges */}
      <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#050008] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#050008] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Left-to-Right Scrolling */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-slow flex flex-row">
          {row1.map(renderCard)}
          {/* Duplicate row for infinite looping structure */}
          {row1.map(renderCard)}
        </div>
      </div>

      {/* Row 2: Right-to-Left Scrolling */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-fast flex flex-row">
          {row2.map(renderCard)}
          {/* Duplicate row for infinite looping structure */}
          {row2.map(renderCard)}
        </div>
      </div>
    </div>
  );
}
