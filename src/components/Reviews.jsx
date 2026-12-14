import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { reviews } from '../data/reviews';
import OptimizedImage from './OptimizedImage';

export default function Reviews() {
  const [startIndex, setStartIndex] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(true);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  // Rotate reviews based on startIndex so Previous/Next controls dynamically reorder the displayed cards
  const orderedReviews = [
    ...reviews.slice(startIndex),
    ...reviews.slice(0, startIndex)
  ];

  const displayedReviews = showAllGrid ? orderedReviews.slice(0, 6) : orderedReviews.slice(0, 3);

  return (
    <section
      id="reviews"
      className="py-16 bg-[#FFF4DF] border-b border-[#292522]/10"
    >
      <div className="bv-container">
        {/* Header & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="bv-ornament-line mb-2">
              <span className="bv-eyebrow uppercase text-[#B32632]">
                Customer Testimonials
              </span>
            </div>
            <h2 className="bv-h2 text-[#292522]">
              Loved by Families Across India
            </h2>
            <p className="bv-body text-[#5C534C] max-w-2xl mt-2">
              Read verified experiences from patrons who celebrated weddings, festivals, and special occasions in Bharat Vastra.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#292522]/20 bg-[#FFFBF4] text-[#292522] hover:border-[#B32632] cursor-pointer"
            >
              {showAllGrid ? 'Compact View (3)' : 'Show All (6)'}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="w-10 h-10 rounded-lg border border-[#292522]/20 bg-[#FFFBF4] hover:bg-[#B32632] hover:text-[#FFF4DF] hover:border-[#B32632] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="w-10 h-10 rounded-lg border border-[#292522]/20 bg-[#FFFBF4] hover:bg-[#B32632] hover:text-[#FFF4DF] hover:border-[#B32632] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reviews Grid (Minimum 6 Customer Reviews) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedReviews.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFBF4] border border-[#292522]/12 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
            >
              <div>
                {/* Rating & Date Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1" aria-label={`Rated ${item.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= item.rating
                            ? 'fill-[#E7B83D] text-[#E7B83D]'
                            : 'text-[#292522]/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="bv-caption text-[#7A6F67]">{item.date}</span>
                </div>

                {/* Review Description */}
                <div className="relative">
                  <Quote className="w-6 h-6 text-[#B32632]/15 mb-2" />
                  <p className="bv-body text-[#292522] leading-relaxed">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>
              </div>

              {/* Customer Profile Footer */}
              <div className="pt-4 border-t border-[#292522]/10 flex items-center gap-3.5">
                <OptimizedImage
                  src={item.avatar}
                  alt={item.customerName}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover object-top border-2 border-[#E68A23] shrink-0"
                  fallback={
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 rounded-full bg-[#B32632] text-[#FFF4DF] border-2 border-[#E68A23] shrink-0 flex items-center justify-center text-sm font-bold"
                    >
                      {item.customerName
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  }
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#292522] truncate">
                    {item.customerName}
                  </h4>
                  <p className="bv-caption text-[#5C534C] truncate">
                    {item.location}
                  </p>
                  <p className="text-[11px] font-medium text-[#B32632] flex items-center gap-1 mt-0.5 truncate">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.verifiedPurchase}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
