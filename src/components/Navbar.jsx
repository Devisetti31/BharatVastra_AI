import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import OptimizedImage from './OptimizedImage';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/', type: 'route' },
  { id: 'collections', label: 'Collections', path: '/collections', type: 'route' },
  { id: 'mens', label: 'Mens', path: '/mens', type: 'route' },
  { id: 'womens', label: 'Womens', path: '/womens', type: 'route' },
  { id: 'kids', label: 'Kids', path: '/kids', type: 'route' },
  { id: 'offers', label: 'Offers', path: '/#offers', sectionId: 'offers', type: 'section' },
  { id: 'reviews', label: 'Reviews', path: '/#reviews', sectionId: 'reviews', type: 'section' },
  { id: 'about', label: 'About', path: '/#about', sectionId: 'about', type: 'section' },
  { id: 'contact', label: 'Contact', path: '/#contact', sectionId: 'contact', type: 'section' }
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalCartQuantity, wishlist } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position for sticky elevation and active section highlighting on homepage
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (location.pathname === '/') {
        const sections = ['offers', 'reviews', 'about', 'contact'];
        let found = 'home';
        for (const sec of sections) {
          const el = document.getElementById(sec);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom >= 160) {
              found = sec;
              break;
            }
          }
        }
        setActiveSection(found);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Handle hash scroll after route transition to '/'
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (item.type === 'section') {
      if (location.pathname === '/') {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(item.sectionId);
        }
      } else {
        navigate(`/#${item.sectionId}`);
      }
      return;
    }

    if (item.id === 'home' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }

    navigate(item.path);
  };

  const isNavItemActive = (item) => {
    if (location.pathname === '/') {
      if (item.type === 'section') {
        return activeSection === item.sectionId;
      }
      if (item.id === 'home') {
        return activeSection === 'home';
      }
      return false;
    }
    if (item.path === '/offers' && location.pathname === '/offers') return true;
    return location.pathname === item.path;
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/collections?search=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
      setSearchQuery('');
    } else {
      navigate('/collections');
      setSearchOpen(false);
    }
  };

  const quickSearchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <header
      className={`bv-sticky-navbar sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FFF4DF]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(41,37,34,0.1)] border-b border-[#B32632]/20'
          : 'bg-[#FFF4DF] border-b border-[#292522]/12'
      }`}
    >
      {/* Main Navigation Bar */}
      <div className="bv-container">
        <div className="flex items-center justify-between h-18 gap-4">
          {/* Left: Bharat Vastra Logo & Brand Name */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-[#B32632] flex items-center justify-center text-[#FFF4DF] font-bold text-lg border border-[#E7B83D]/60 shadow-sm group-hover:bg-[#8F1D27] transition-colors">
              BV
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#B32632] leading-none whitespace-nowrap">
                Bharat Vastra
              </span>
              <span className="text-[11px] font-medium text-[#57345C] tracking-widest uppercase mt-0.5 whitespace-nowrap">
                Indian Couture
              </span>
            </div>
          </Link>

          {/* Center: 9 Navigation Links in Specified Order */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-1 lg:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`bv-nav-link px-2.5 py-2 rounded-md transition-colors relative ${
                    active
                      ? 'text-[#B32632] font-semibold'
                      : 'text-[#292522] hover:text-[#B32632]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-2.5 right-2.5 h-0.5 bg-[#B32632] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Search, Wishlist, and Shopping Cart Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search products"
              className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-[#B32632] text-[#FFF4DF]'
                  : 'text-[#292522] hover:bg-[#B32632]/10 hover:text-[#B32632]'
              }`}
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className={`relative p-2.5 rounded-lg transition-colors ${
                location.pathname === '/wishlist'
                  ? 'bg-[#B32632]/15 text-[#B32632]'
                  : 'text-[#292522] hover:bg-[#B32632]/10 hover:text-[#B32632]'
              }`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E68A23] text-[#292522] text-[11px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping Cart (${totalCartQuantity} items)`}
              className={`relative p-2.5 rounded-lg transition-colors ${
                location.pathname === '/cart'
                  ? 'bg-[#B32632]/15 text-[#B32632]'
                  : 'text-[#292522] hover:bg-[#B32632]/10 hover:text-[#B32632]'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartQuantity > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B32632] text-[#FFF4DF] text-[11px] font-bold flex items-center justify-center">
                  {totalCartQuantity}
                </span>
              )}
            </Link>

            {/* Mobile & Tablet Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2.5 rounded-lg text-[#292522] hover:bg-[#B32632]/10 hover:text-[#B32632] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Drawer */}
        {searchOpen && (
          <div className="py-3.5 border-t border-[#292522]/10">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
              <Search className="w-4 h-4 text-[#5C534C] absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sarees, kurtas, sherwanis, kids ethnic wear..."
                className="bv-form-control pl-10 pr-4 py-2.5"
                autoFocus
              />
              <button type="submit" className="bv-btn-primary py-2.5 px-5">
                Search
              </button>
            </form>

            {quickSearchResults.length > 0 && (
              <div className="mt-2 bg-[#FFFBF4] border border-[#292522]/15 rounded-lg p-2 shadow-md">
                <div className="text-xs font-semibold text-[#5C534C] px-2 py-1">
                  Matching Products
                </div>
                <div className="divide-y divide-[#292522]/10">
                  {quickSearchResults.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between gap-3 px-2 py-2 hover:bg-[#FFF4DF] rounded-md transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <OptimizedImage
                          src={item.image}
                          alt={item.name}
                          width={40}
                          height={48}
                          sizes="40px"
                          loading="lazy"
                          decoding="async"
                          className="w-10 h-12 object-cover object-top rounded border border-[#292522]/10 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#292522] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#5C534C]">
                            {item.category} · {item.subcategory}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-bold text-[#B32632]">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#5C534C]" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Responsive Hamburger Menu Drawer for Mobile/Tablet */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FFFBF4] border-t border-[#292522]/15 shadow-lg">
          <div className="bv-container py-4">
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`bv-nav-link px-3.5 py-2.5 rounded-lg flex items-center justify-between transition-colors ${
                      active
                        ? 'bg-[#B32632] text-[#FFF4DF] font-semibold'
                        : 'text-[#292522] hover:bg-[#B32632]/10 hover:text-[#B32632]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-70" />
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
