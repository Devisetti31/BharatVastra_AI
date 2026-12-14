import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { offers } from '../data/offers';
import { useCart } from '../context/CartContext';
import OptimizedImage from './OptimizedImage';

export default function Offers() {
  const [copiedCode, setCopiedCode] = useState(null);
  const { applyCouponCode } = useCart();

  const handleCopyCoupon = (code) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    applyCouponCode(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2500);
  };

  return (
    <section
      id="offers"
      className="py-16 bg-gradient-to-b from-[#FFF4DF] via-[#FBE9C8] to-[#FFF4DF] border-b border-[#B32632]/15"
    >
      <div className="bv-container">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#B32632] mb-2">
            <Sparkles className="w-4 h-4 text-[#E68A23]" />
            <span className="bv-eyebrow uppercase tracking-widest">
              Indian Festivals &amp; Seasonal Promotions
            </span>
          </div>
          <h2 className="bv-h2 text-[#292522] mb-3">
            Festive Special Offers &amp; Celebratory Deals
          </h2>
          <p className="bv-body text-[#5C534C]">
            Celebrate Diwali, weddings, and family milestones with curated festive discounts. Click any coupon code below to apply it directly to your shopping bag.
          </p>
        </div>

        {/* Promotional Banners Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {offers.map((offer) => {
            const isCopied = copiedCode === offer.couponCode;

            return (
              <div
                key={offer.id}
                className="rounded-2xl overflow-hidden bg-[#FFFBF4] border border-[#292522]/12 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row"
              >
                {/* Offer Visual Banner */}
                <div className="sm:w-2/5 relative bg-[#292522] aspect-[8/5] sm:aspect-auto sm:min-h-[210px]">
                  <OptimizedImage
                    src={offer.image}
                    alt={offer.title}
                    width={800}
                    height={500}
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, calc(100vw - 2rem)"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="bv-badge absolute top-3 left-3 px-2.5 py-1 rounded bg-[#E7B83D] text-[#292522] shadow-xs">
                    {offer.discountBadge}
                  </span>
                </div>

                {/* Offer Content */}
                <div className="sm:w-3/5 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="bv-metadata text-[#57345C] font-semibold block mb-1">
                      {offer.subtitle} · {offer.validUntil}
                    </span>
                    <h3 className="bv-h3 text-[#B32632] mb-2">{offer.title}</h3>
                    <p className="bv-body-secondary text-[#5C534C]">
                      {offer.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#292522]/10 flex flex-wrap items-center justify-between gap-3">
                    {/* Coupon Code Action */}
                    <button
                      type="button"
                      onClick={() => handleCopyCoupon(offer.couponCode)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFF4DF] border border-dashed border-[#B32632] text-xs font-bold text-[#B32632] hover:bg-[#B32632] hover:text-[#FFF4DF] transition-colors cursor-pointer"
                      title="Click to copy & apply coupon"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Code: {offer.couponCode}</span>
                      {isCopied ? (
                        <span className="inline-flex items-center gap-1 text-[#292522] bg-[#E7B83D] px-1.5 py-0.5 rounded text-[11px]">
                          <Check className="w-3 h-3" /> Applied
                        </span>
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-75" />
                      )}
                    </button>

                    <Link
                      to={offer.categoryLink}
                      className="bv-btn-primary py-2 px-4 text-xs"
                    >
                      <span>Shop Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Royal Purple & Turmeric Coupon Ribbon */}
        <div className="rounded-2xl bg-[#57345C] text-[#FFF4DF] p-6 sm:p-8 border-2 border-[#E7B83D]/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="bv-badge uppercase px-2.5 py-1 rounded bg-[#E7B83D] text-[#292522] inline-block mb-2">
              Royal Wedding &amp; Utsav Privilege
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#FFF4DF] mb-1">
              Planning Family Outfits for a Wedding or Festival?
            </h3>
            <p className="bv-body-secondary text-[#FFF4DF]/85">
              Combine Men&apos;s, Women&apos;s, and Kids&apos; collections in your cart and apply code{' '}
              <strong className="text-[#E7B83D]">UTSAV50</strong> at checkout for instant festive privileges.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/offers"
              className="bv-btn-secondary bg-[#E68A23] hover:bg-[#E7B83D] text-[#292522]"
            >
              <span>Explore All Offers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
