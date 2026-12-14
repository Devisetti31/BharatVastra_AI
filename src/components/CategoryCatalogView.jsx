import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, RotateCcw, Sparkles, ArrowLeft } from 'lucide-react';
import ProductGrid from './ProductGrid';
import OptimizedImage from './OptimizedImage';
import { products, colorSwatchMap } from '../data/products';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-2000', label: 'Under ₹2,000', min: 0, max: 2000 },
  { id: '2000-4500', label: '₹2,000 – ₹4,500', min: 2000, max: 4500 },
  { id: 'above-4500', label: 'Above ₹4,500', min: 4500, max: Infinity }
];

const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'newest', label: 'Newest Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' }
];

export default function CategoryCatalogView({
  categoryKey,
  title,
  eyebrow,
  description,
  bannerBg = 'from-[#B32632] to-[#57345C]',
  featuredImage
}) {
  const categoryProducts = useMemo(
    () => products.filter((p) => p.category === categoryKey),
    [categoryKey]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');

  const subcategories = useMemo(() => {
    const set = new Set(categoryProducts.map((p) => p.subcategory));
    return ['All', ...Array.from(set)];
  }, [categoryProducts]);

  const availableSizes = useMemo(() => {
    const set = new Set();
    categoryProducts.forEach((p) => p.availableSizes.forEach((s) => set.add(s)));
    return ['All', ...Array.from(set)];
  }, [categoryProducts]);

  const availableColors = useMemo(() => {
    const set = new Set();
    categoryProducts.forEach((p) => p.availableColors.forEach((c) => set.add(c)));
    return ['All', ...Array.from(set)];
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    const rangeObj =
      PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const q = searchQuery.trim().toLowerCase();

    const filtered = categoryProducts.filter((product) => {
      if (
        selectedSubcategory !== 'All' &&
        product.subcategory !== selectedSubcategory
      ) {
        return false;
      }

      if (q) {
        const matchName = product.name.toLowerCase().includes(q);
        const matchSub = product.subcategory.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        if (!matchName && !matchSub && !matchDesc) return false;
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
    categoryProducts,
    selectedSubcategory,
    searchQuery,
    priceRangeId,
    selectedSize,
    selectedColor,
    sortBy
  ]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedSubcategory('All');
    setPriceRangeId('all');
    setSelectedSize('All');
    setSelectedColor('All');
    setSortBy('popularity');
  };

  return (
    <div className="min-h-screen bg-[#FFF4DF] pb-16">
      {/* Category Banner */}
      <div className={`bg-gradient-to-r ${bannerBg} text-[#FFF4DF] py-12 border-b-4 border-[#E7B83D]`}>
        <div className="bv-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <Link
                to="/collections"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E7B83D] hover:underline mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Collections</span>
              </Link>
              <div className="flex items-center gap-2 text-[#E7B83D] mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="bv-eyebrow uppercase tracking-widest">
                  {eyebrow}
                </span>
              </div>
              <h1 className="bv-h1 text-[#FFF4DF] mb-3">{title}</h1>
              <p className="bv-body text-[#FFF4DF]/90 max-w-2xl">
                {description}
              </p>
            </div>

            <div className="lg:col-span-4 hidden lg:flex justify-end">
              <div className="w-48 h-56 rounded-2xl overflow-hidden border-2 border-[#E7B83D] shadow-lg bg-[#FFF4DF]">
                <OptimizedImage
                  src={featuredImage}
                  alt={title}
                  width={192}
                  height={224}
                  sizes="(min-width: 1024px) 192px, 1px"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bv-container pt-8">
        {/* Subcategory Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {subcategories.map((sub) => {
            const active = selectedSubcategory === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubcategory(sub)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B32632] text-[#FFF4DF]'
                    : 'bg-[#FFFBF4] text-[#292522] border border-[#292522]/15 hover:border-[#B32632]'
                }`}
              >
                {sub === 'All' ? `All ${title}` : sub}
              </button>
            );
          })}
        </div>

        {/* Search, Price, Size, Color, and Sorting Bar */}
        <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-5 mb-8 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="bv-label block mb-1 text-[#292522]">
                Search {categoryKey}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5C534C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search styles..."
                  className="bv-form-control pl-9"
                />
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <label className="bv-label block mb-1 text-[#292522]">
                Price Filter
              </label>
              <select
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

            {/* Size Filter */}
            <div>
              <label className="bv-label block mb-1 text-[#292522]">
                Size Filter
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="bv-form-control"
              >
                {availableSizes.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Sizes' : s}
                  </option>
                ))}
              </select>
            </div>

            {/* Color Filter */}
            <div>
              <label className="bv-label block mb-1 text-[#292522]">
                Color Filter
              </label>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="bv-form-control"
              >
                {availableColors.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Colors' : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="bv-label block mb-1 text-[#292522]">
                Sort By
              </label>
              <select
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

          <div className="mt-4 pt-3 border-t border-[#292522]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#5C534C]">Colors:</span>
              {availableColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 border cursor-pointer ${
                    selectedColor === color
                      ? 'bg-[#292522] text-[#FFF4DF] border-[#292522]'
                      : 'bg-[#FFF4DF] text-[#292522] border-[#292522]/15'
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
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#5C534C]">
                Showing <strong className="text-[#B32632]">{filteredProducts.length}</strong> of {categoryProducts.length} products
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-lg border border-[#292522]/20 bg-[#FFF4DF] hover:bg-[#B32632] hover:text-[#FFF4DF] text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Product Grid */}
        <ProductGrid products={filteredProducts} onResetFilters={handleReset} />
      </div>
    </div>
  );
}
