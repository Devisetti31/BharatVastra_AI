import React from 'react';
import { CheckCircle2, Sparkles, HeartHandshake, Gem } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

const CORE_VALUES = [
  {
    name: 'Quality',
    detail: 'Pure handloom silks, organic mulmul cottons, and authentic zari tested for lasting lustre.'
  },
  {
    name: 'Comfort',
    detail: 'Breathable natural fibers and soft hypoallergenic linings tailored for Indian climates.'
  },
  {
    name: 'Customer satisfaction',
    detail: 'Dedicated styling support, accurate sizing charts, and seamless doorstep delivery.'
  },
  {
    name: 'Tradition',
    detail: 'Preserving generational weaves from Varanasi, Kanchipuram, Jaipur, Lucknow, and Paithan.'
  },
  {
    name: 'Style',
    detail: 'Effortless harmony between timeless Indian heritage and contemporary silhouettes.'
  },
  {
    name: 'Affordability',
    detail: 'Direct-from-weaver pricing that makes luxury ethnic fashion accessible to every family.'
  }
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 lg:py-20 bg-[#FFFBF4] border-b border-[#292522]/10"
    >
      <div className="bv-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Story, Mission, Vision, and Values */}
          <div className="lg:col-span-7">
            <div className="bv-ornament-line mb-3">
              <span className="bv-eyebrow uppercase text-[#B32632]">
                Heritage &amp; Philosophy
              </span>
            </div>

            <h2 className="bv-h2 text-[#292522] mb-6">About Bharat Vastra</h2>

            {/* Our Story */}
            <div className="mb-6">
              <h3 className="bv-h3 text-[#B32632] mb-2">Our Story</h3>
              <p className="bv-body text-[#292522] mb-3">
                Born in the heart of Jaipur, <strong>Bharat Vastra</strong> is an Indian fashion house celebrating the rich tapestry of Indian clothing, culture, and traditional elegance. From sacred temple weaves of the South to royal zardozi courts of the North, we partner directly with over 450 master artisan families to bring authentic handloom craftsmanship into contemporary wardrobes for Men, Women, and Kids.
              </p>
            </div>

            {/* Our Mission & Our Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-5 rounded-xl bg-[#FFF4DF] border border-[#B32632]/20">
                <div className="flex items-center gap-2 text-[#B32632] mb-2">
                  <HeartHandshake className="w-5 h-5" />
                  <h3 className="bv-h4 text-[#B32632]">Our Mission</h3>
                </div>
                <p className="bv-body-secondary text-[#292522]">
                  To make beautiful, comfortable, and stylish fashion accessible to everyone.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#FFF4DF] border border-[#57345C]/25">
                <div className="flex items-center gap-2 text-[#57345C] mb-2">
                  <Gem className="w-5 h-5" />
                  <h3 className="bv-h4 text-[#57345C]">Our Vision</h3>
                </div>
                <p className="bv-body-secondary text-[#292522]">
                  To bring traditional Indian fashion and modern clothing styles together.
                </p>
              </div>
            </div>

            {/* Our Values */}
            <div>
              <h3 className="bv-h3 text-[#292522] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E68A23]" />
                <span>Our Values</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.name}
                    className="p-3.5 rounded-xl bg-[#FFF4DF]/70 border border-[#292522]/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#B32632] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-bold text-[#292522]">{val.name}</h4>
                      <p className="text-xs text-[#5C534C] mt-0.5 leading-relaxed">
                        {val.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Fashion & Traditional Craftsmanship Imagery */}
          <div className="lg:col-span-5">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border-2 border-[#B32632]/25 shadow-lg bg-[#292522]">
                <OptimizedImage
                  src="/images/about/heritage-craft.jpg"
                  alt="Bharat Vastra Indian Textile Heritage and Master Weavers"
                  width={1100}
                  height={614}
                  sizes="(min-width: 1024px) 500px, calc(100vw - 2rem)"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover object-center block"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden border border-[#292522]/15 bg-[#FFF4DF] p-3 flex items-center gap-3">
                  <OptimizedImage
                    src="/images/womens/women-1.jpg"
                    alt="Kanjeevaram Silk Saree Weave"
                    width={56}
                    height={64}
                    sizes="56px"
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-16 object-cover object-top rounded-lg shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#B32632]">Pure Silk Mark</p>
                    <p className="text-[11px] text-[#5C534C]">Handwoven Zari</p>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-[#292522]/15 bg-[#FFF4DF] p-3 flex items-center gap-3">
                  <OptimizedImage
                    src="/images/mens/men-2.jpg"
                    alt="Royal Zardozi Craft"
                    width={56}
                    height={64}
                    sizes="56px"
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-16 object-cover object-top rounded-lg shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#57345C]">Royal Tailoring</p>
                    <p className="text-[11px] text-[#5C534C]">Bespoke Ethnic Fit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
