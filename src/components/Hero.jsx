import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck, Award } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function Hero() {
  const handleShopNowScroll = (e) => {
    e.preventDefault();
    const el = document.getElementById('mens-collection-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF4DF] pt-8 pb-14 lg:py-16 border-b border-[#B32632]/15">
      {/* Subtle Traditional Background Motif Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E7B83D]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#B32632]/10 blur-3xl"
      />

      <div className="bv-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading, Supporting Description, CTA Buttons */}
          <div className="lg:col-span-7 bv-hero-fade-in">
            <div className="bv-ornament-line mb-4">
              <span className="bv-eyebrow uppercase text-[#B32632] tracking-widest">
                Bharat Vastra · Royal Festive &amp; Heritage Edit
              </span>
            </div>

            <h1 className="bv-h1 text-[#292522] mb-5">
              Discover the Beauty of{' '}
              <span className="text-[#B32632]">Indian Fashion</span>
            </h1>

            <p className="bv-body text-[#5C534C] max-w-2xl mb-8 text-base sm:text-lg leading-relaxed">
              Celebrate every moment with elegant collections for Men, Women, and Kids. Explore traditional charm with modern fashion.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link to="/collections" className="bv-btn-primary px-6 py-3.5">
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#mens-collection-section"
                onClick={handleShopNowScroll}
                className="bv-btn-secondary px-6 py-3.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </a>
            </div>

            {/* Category Quick Jump Links */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-[#292522]/12 max-w-xl">
              <Link
                to="/mens"
                className="group p-2.5 rounded-xl bg-[#FFFBF4] border border-[#292522]/10 hover:border-[#B32632] transition-colors flex items-center gap-2.5"
              >
                <OptimizedImage
                  src="/images/mens/men-1.jpg"
                  alt="Men's Ethnic Wear"
                  width={40}
                  height={48}
                  sizes="40px"
                  loading="eager"
                  decoding="async"
                  className="w-10 h-12 rounded-lg object-cover object-top shrink-0 border border-[#292522]/10"
                />
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-[#57345C] uppercase">
                    For Him
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#292522] group-hover:text-[#B32632] flex items-center justify-between mt-0.5 truncate">
                    <span className="truncate">Men&apos;s</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </div>
              </Link>

              <Link
                to="/womens"
                className="group p-2.5 rounded-xl bg-[#FFFBF4] border border-[#292522]/10 hover:border-[#B32632] transition-colors flex items-center gap-2.5"
              >
                <OptimizedImage
                  src="/images/womens/women-1.jpg"
                  alt="Women's Silk Sarees"
                  width={40}
                  height={48}
                  sizes="40px"
                  loading="eager"
                  decoding="async"
                  className="w-10 h-12 rounded-lg object-cover object-top shrink-0 border border-[#292522]/10"
                />
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-[#57345C] uppercase">
                    For Her
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#292522] group-hover:text-[#B32632] flex items-center justify-between mt-0.5 truncate">
                    <span className="truncate">Women&apos;s</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </div>
              </Link>

              <Link
                to="/kids"
                className="group p-2.5 rounded-xl bg-[#FFFBF4] border border-[#292522]/10 hover:border-[#B32632] transition-colors flex items-center gap-2.5"
              >
                <OptimizedImage
                  src="/images/kids/kids-1.jpg"
                  alt="Kids' Festive Wear"
                  width={40}
                  height={48}
                  sizes="40px"
                  loading="eager"
                  decoding="async"
                  className="w-10 h-12 rounded-lg object-cover object-top shrink-0 border border-[#292522]/10"
                />
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-[#57345C] uppercase">
                    Kids
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#292522] group-hover:text-[#B32632] flex items-center justify-between mt-0.5 truncate">
                    <span className="truncate">Kids&apos;</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column: High-Quality Indian Fashion Image with Continuous Floating Animation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-full">
              {/* Decorative Backplate */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-3xl border-2 border-[#E68A23]/40 bg-gradient-to-tr from-[#B32632]/10 via-transparent to-[#E7B83D]/20"
              />

              {/* Floating Hero Image Container */}
              <div className="bv-hero-float relative rounded-2xl overflow-hidden shadow-xl border-2 border-[#B32632]/30 bg-[#FFFBF4]">
                <OptimizedImage
                  src="/images/hero/bharat-vastra-hero.jpg"
                  alt="Bharat Vastra Indian Traditional and Contemporary Fashion for Men, Women, and Kids"
                  width={1200}
                  height={896}
                  sizes="(min-width: 1024px) 500px, (min-width: 640px) 448px, calc(100vw - 2rem)"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-auto aspect-[4/3] sm:aspect-[10/9] object-cover object-center block"
                />

                {/* Bottom Floating Craftsmanship Caption Bar */}
                <div className="absolute bottom-3 inset-x-3 bg-[#292522]/92 backdrop-blur-xs text-[#FFF4DF] px-4 py-3 rounded-xl border border-[#E7B83D]/40 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#E7B83D] uppercase tracking-wider">
                      Utsav &amp; Bridal Lookbook
                    </p>
                    <p className="text-sm font-bold text-[#FFF4DF]">
                      24+ Curated Festive Designs
                    </p>
                  </div>
                  <Link
                    to="/collections"
                    className="px-3 py-1.5 rounded-lg bg-[#B32632] hover:bg-[#E68A23] hover:text-[#292522] text-xs font-semibold text-[#FFF4DF] transition-colors shrink-0"
                  >
                    View Edit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Heritage Trust Bar Below Hero */}
        <div className="mt-12 pt-8 border-t border-[#292522]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#B32632]/10 text-[#B32632] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#292522]">Authentic Indian Weaves</h3>
              <p className="text-xs text-[#5C534C]">
                Banarasi, Kanjeevaram, Paithani &amp; Chikankari craft
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E68A23]/15 text-[#B32632] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#292522]">Pan-India Express Delivery</h3>
              <p className="text-xs text-[#5C534C]">
                Complimentary shipping on orders above ₹2,999
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#57345C]/12 text-[#57345C] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#292522]">Tailored Family Sizing</h3>
              <p className="text-xs text-[#5C534C]">
                Easy 7-day size exchange for Men, Women &amp; Kids
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
