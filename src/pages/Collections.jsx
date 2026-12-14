import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import { products, colorSwatchMap } from '../data/products';

const CATEGORY_TABS = [
  { id: 'All', label: 'All Products' },
  { id: 'Men', label: "Men's Collection" },
  { id: 'Women', label: "Women's Collection" },
  { id: 'Kids', label: "Kids' Collection" }
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-2000', label: 'Under ₹2,000', min: 0, max: 2000 },
  { id: '2000-4500', label: '₹2,000 – ₹4,500', min: 2000, max: 4500 },
  { id: '4500-8000', label: '₹4,500 – ₹8,000', min: 4500, max: 8000 },
  { id: 'above-8000', label: 'Above ₹8,000', min: 8000, max: Infinity }
];

const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'newest', label: 'Newest Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' }
];

export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || ''
  );
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');

  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setSearchQuery(q);
    }
    const cat = searchParams.get('category');
    if (cat && ['All', 'Men', 'Women', 'Kids'].includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Compute available sizes and colors dynamically from the active category
  const availableSizes = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? products
        : products.filter((p) => p.category === selectedCategory);
    const set = new Set();
    base.forEach((p) => p.availableSizes.forEach((s) => set.add(s)));
    return ['All', ...Array.from(set)];
  }, [selectedCategory]);

  const availableColors = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? products
        : products.filter((p) => p.category === selectedCategory);
    const set = new Set();
    base.forEach((p) => p.availableColors.forEach((c) => set.add(c)));
    return ['All', ...Array.from(set)];
  }, [selectedCategory]);

  const filteredAndSortedProducts = useMemo(() => {
    const rangeObj =
      PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      if (query) {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesSubcategory = product.subcategory.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesSubcategory && !matchesDesc) {
          return false;
        }
      }

      if (product.price < rangeObj.min || product.price > rangeObj.max) {
        return false;
      }

      if (
        selectedSize !== 'All' &&
        !product.availableSizes.includes(selectedSize)
      ) {
        return false;
      }

      if (
        selectedColor !== 'All' &&
        !product.availableColors.includes(selectedColor)
      ) {
        return false;
      }

      if (minRating > 0 && product.rating < minRating) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
      default:
        sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
    }

    return sorted;
  }, [
    selectedCategory,
    searchQuery,
    priceRangeId,
    selectedSize,
    selectedColor,
    minRating,
    sortBy
  ]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRangeId('all');
    setSelectedSize('All');
    setSelectedColor('All');
    setMinRating(0);
    setSortBy('popularity');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#FFF4DF] pb-16">
      {/* Page Hero Header */}
      <div className="bg-gradient-to-r from-[#292522] via-[#57345C] to-[#B32632] text-[#FFF4DF] py-12 sm:py-14 border-b-4 border-[#E7B83D]">
        <div className="bv-container text-center">
          <div className="inline-flex items-center gap-2 text-[#E7B83D] mb-2">
            <Sparkles className="w-4 h-4" />
            <span className="bv-eyebrow uppercase tracking-widest">
              Bharat Vastra Complete Catalog
            </span>
          </div>
          <h1 className="bv-h1 text-[#FFF4DF] mb-3">Explore Our Collections</h1>
          <p className="bv-body text-[#FFF4DF]/85 max-w-2xl mx-auto">
            Browse 24+ curated traditional and contemporary Indian outfits across Men&apos;s, Women&apos;s, and Kids&apos; collections. Filter by category, price, size, color, or rating.
          </p>
        </div>
      </div>

      <div className="bv-container pt-8">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Category Filter Tabs"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-8"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            const count =
              tab.id === 'All'
                ? products.length
                : products.filter((p) => p.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setSelectedSize('All');
                }}
                className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#B32632] text-[#FFF4DF] shadow-sm'
                    : 'bg-[#FFFBF4] text-[#292522] border border-[#292522]/15 hover:border-[#B32632]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-md ${
                    active
                      ? 'bg-[#FFF4DF]/20 text-[#FFF4DF]'
                      : 'bg-[#292522]/10 text-[#292522]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Filtering & Sorting Control Bar */}
        <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-5">
            {/* Search Box */}
            <div className="md:col-span-5 relative">
              <label htmlFor="collections-search" className="bv-label block mb-1.5 text-[#292522]">
                Search by Name, Category, or Outfit Type
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5C534C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="collections-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g., Saree, Sherwani, Kurta, Lehenga, Shirt..."
                  className="bv-form-control pl-10"
                />
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="md:col-span-3">
              <label htmlFor="collections-price" className="bv-label block mb-1.5 text-[#292522]">
                Price Range
              </label>
              <select
                id="collections-price"
                value={priceRangeId}
                onChange={(e) => setPriceRangeId(e.target.value)}
                className="bv-form-control"
              >
                {PRICE_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="md:col-span-4">
              <label htmlFor="collections-sort" className="bv-label block mb-1.5 text-[#292522]">
                Sort Products By
              </label>
              <select
                id="collections-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bv-form-control"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Secondary Filter Row: Size, Color, Rating & Reset */}
          <div className="pt-4 border-t border-[#292522]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* Size Filter */}
            <div>
              <label htmlFor="collections-size" className="bv-label block mb-1.5 text-[#292522]">
                Size
              </label>
              <select
                id="collections-size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="bv-form-control"
              >
                {availableSizes.map((size) => (
                  <option key={size} value={size}>
                    {size === 'All' ? 'All Sizes' : `Size: ${size}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Color Filter */}
            <div>
              <label htmlFor="collections-color" className="bv-label block mb-1.5 text-[#292522]">
                Color
              </label>
              <select
                id="collections-color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="bv-form-control"
              >
                {availableColors.map((color) => (
                  <option key={color} value={color}>
                    {color === 'All' ? 'All Colors' : color}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <label htmlFor="collections-rating" className="bv-label block mb-1.5 text-[#292522]">
                Minimum Customer Rating
              </label>
              <select
                id="collections-rating"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="bv-form-control"
              >
                <option value={0}>All Ratings</option>
                <option value={4.5}>4.5 ★ &amp; Above</option>
                <option value={4.7}>4.7 ★ &amp; Above</option>
                <option value={4.8}>4.8 ★ &amp; Above</option>
              </select>
            </div>

            {/* Results Counter & Reset */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs font-semibold text-[#5C534C]">
                Showing <strong className="text-[#B32632]">{filteredAndSortedProducts.length}</strong> of {products.length} items
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-3.5 py-2.5 rounded-lg border border-[#292522]/20 bg-[#FFF4DF] hover:bg-[#B32632] hover:text-[#FFF4DF] hover:border-[#B32632] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Color Swatch Quick Selector */}
          <div className="mt-4 pt-3 border-t border-[#292522]/10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#5C534C] flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B32632]" />
              Quick Color Filter:
            </span>
            {availableColors.map((color) => {
              const active = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#292522] text-[#FFF4DF] border-[#292522]'
                      : 'bg-[#FFF4DF] text-[#292522] border-[#292522]/15 hover:border-[#B32632]'
                  }`}
                >
                  {color !== 'All' && (
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: colorSwatchMap[color] || '#B32632' }}
                    />
                  )}
                  <span>{color}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <ProductGrid
          products={filteredAndSortedProducts}
          onResetFilters={handleResetFilters}
        />
      </div>
    </div>
  );
}
