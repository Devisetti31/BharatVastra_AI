import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  X
} from 'lucide-react';

const SUPPORT_INFO = {
  faqs: {
    title: 'Frequently Asked Questions',
    content: [
      {
        q: 'Are Bharat Vastra silk sarees and handloom kurtas authentic?',
        a: 'Yes. Every handloom silk garment is sourced directly from weaver clusters across Varanasi, Kanchipuram, Paithan, Jaipur, and Lucknow.'
      },
      {
        q: 'How do I choose the right size for Men, Women, and Kids?',
        a: 'Every product page includes standard Indian sizing (XS to XXL for adults, and 2-3Y to 12-13Y for kids) with relaxed ethnic fit margins.'
      },
      {
        q: 'Can I apply festival coupon codes in the shopping cart?',
        a: 'Yes! Use codes like UTSAV50, PARAMPARA30, PARIVAR25, or NAYA20 in the Shopping Cart to test instant frontend discount calculations.'
      }
    ]
  },
  shipping: {
    title: 'Shipping Information',
    content: [
      {
        q: 'Complimentary Express Delivery',
        a: 'We offer free insured shipping across India on all orders above ₹2,999. Standard orders below ₹2,999 carry a nominal ₹149 shipping fee.'
      },
      {
        q: 'Dispatch & Transit Timelines',
        a: 'Ready-to-ship festive ensembles are dispatched within 24–48 hours and delivered within 3–5 business days across major metro and tier-2 cities.'
      }
    ]
  },
  returns: {
    title: 'Return & Exchange Policy',
    content: [
      {
        q: '7-Day Hassle-Free Size Exchanges & Returns',
        a: 'Unused items with intact original tags and zari fold packaging can be exchanged or returned within 7 days of delivery.'
      },
      {
        q: 'Quality Assurance Guarantee',
        a: 'Each garment undergoes a 3-stage artisan weave and finishing inspection prior to dispatch.'
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    content: [
      {
        q: 'Frontend-Only LocalStorage Privacy',
        a: 'Bharat Vastra is a static frontend e-commerce demonstration. Your cart and wishlist preferences are stored locally in your browser via localStorage and are never transmitted to any external server.'
      }
    ]
  }
};

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSupportModal, setActiveSupportModal] = useState(null);

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="bg-[#292522] text-[#FFF4DF] pt-8 pb-5 border-t-2 border-[#B32632]">
      <div className="bv-container">
        {/* Compact 4-Column Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pb-6 border-b border-[#FFF4DF]/15">
          {/* Column 1: Brand Information */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-2.5 group">
              <div className="w-8 h-8 rounded-md bg-[#B32632] flex items-center justify-center text-[#FFF4DF] font-bold text-sm border border-[#E7B83D]/60">
                BV
              </div>
              <div>
                <span className="text-lg font-bold text-[#FFF4DF] block leading-none">
                  Bharat Vastra
                </span>
                <span className="text-[10px] font-medium text-[#E7B83D] tracking-widest uppercase">
                  Heritage &amp; Couture
                </span>
              </div>
            </Link>
            <p className="bv-footer-text text-[#FFF4DF]/80 mb-3 text-xs leading-relaxed">
              Celebrating the timeless beauty of Indian textiles and craftsmanship for Men, Women, and Kids.
            </p>
            <div className="flex items-center gap-2">
              {[
                { label: 'Instagram', icon: Instagram, href: '#contact' },
                { label: 'Facebook', icon: Facebook, href: '#contact' },
                { label: 'Twitter', icon: Twitter, href: '#contact' },
                { label: 'YouTube', icon: Youtube, href: '#contact' }
              ].map((soc) => {
                const IconComp = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    onClick={(e) => handleSectionLink(e, 'contact')}
                    aria-label={soc.label}
                    className="w-8 h-8 rounded-md bg-[#FFF4DF]/10 hover:bg-[#B32632] text-[#FFF4DF] flex items-center justify-center transition-colors"
                  >
                    <IconComp className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-[#E7B83D] uppercase tracking-wider mb-2.5">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/" className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/mens"
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Mens
                </Link>
              </li>
              <li>
                <Link
                  to="/womens"
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Womens
                </Link>
              </li>
              <li>
                <Link
                  to="/kids"
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Kids
                </Link>
              </li>
              <li>
                <Link
                  to="/offers"
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h4 className="text-xs font-semibold text-[#E7B83D] uppercase tracking-wider mb-2.5">
              Customer Support
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleSectionLink(e, 'contact')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleSectionLink(e, 'about')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSupportModal('faqs')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors font-normal text-left cursor-pointer text-xs"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSupportModal('shipping')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors font-normal text-left cursor-pointer text-xs"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSupportModal('returns')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors font-normal text-left cursor-pointer text-xs"
                >
                  Return Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSupportModal('privacy')}
                  className="text-[#FFF4DF]/85 hover:text-[#E68A23] transition-colors font-normal text-left cursor-pointer text-xs"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="text-xs font-semibold text-[#E7B83D] uppercase tracking-wider mb-2.5">
              Contact Information
            </h4>
            <ul className="space-y-2 text-xs text-[#FFF4DF]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#E68A23] shrink-0 mt-0.5" />
                <span>
                  42 Heritage Emporium, Johari Bazar Road, Jaipur, Rajasthan – 302003
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#E68A23] shrink-0" />
                <span>+91 98290 45108 / 1800-120-8844</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#E68A23] shrink-0" />
                <span>namaste@bharatvastra.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Payment Icons */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#FFF4DF]/75">
          <p className="text-xs text-center md:text-left">
            © {new Date().getFullYear()} <strong className="text-[#FFF4DF]">Bharat Vastra</strong>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {['UPI', 'RuPay', 'Visa', 'Mastercard', 'COD'].map((method) => (
              <span
                key={method}
                className="px-2 py-0.5 rounded bg-[#FFF4DF]/10 border border-[#FFF4DF]/15 text-[#FFF4DF] font-medium text-[11px]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Support Policy Modal */}
      {activeSupportModal && SUPPORT_INFO[activeSupportModal] && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveSupportModal(null)}
        >
          <div
            className="bg-[#FFF4DF] text-[#292522] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#B32632]/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#292522]/15 mb-5">
              <h3 className="bv-h3 text-[#B32632]">
                {SUPPORT_INFO[activeSupportModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveSupportModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg hover:bg-[#292522]/10 text-[#292522] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {SUPPORT_INFO[activeSupportModal].content.map((item, idx) => (
                <div key={idx} className="bg-[#FFFBF4] p-4 rounded-xl border border-[#292522]/10">
                  <h4 className="font-semibold text-[#292522] text-sm mb-1">{item.q}</h4>
                  <p className="bv-body-secondary text-[#5C534C]">{item.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSupportModal(null)}
                className="bv-btn-primary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
