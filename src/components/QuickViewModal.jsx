import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, ShoppingBag, Heart, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { colorSwatchMap } from '../data/products';
import OptimizedImage from './OptimizedImage';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist
  } = useCart();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.availableSizes?.[0] || '');
      setSelectedColor(quickViewProduct.availableColors?.[0] || '');
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isInWishlist(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(quickViewProduct, quantity, selectedSize, selectedColor);
    closeQuickView();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={closeQuickView}
    >
      <div
        className="bg-[#FFF4DF] text-[#292522] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#B32632]/25 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-[#F7E8CC] aspect-[4/5] md:aspect-auto">
            <OptimizedImage
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              width={400}
              height={500}
              sizes="(min-width: 768px) 384px, calc(100vw - 2rem)"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-top"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF4DF] to-[#F5DFB8]">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B32632] mb-2">
                    Bharat Vastra
                  </span>
                  <span className="text-base font-bold text-[#292522]">{quickViewProduct.name}</span>
                </div>
              }
            />
            {quickViewProduct.discount > 0 && (
              <span className="bv-badge absolute top-4 left-4 px-3 py-1 rounded-md bg-[#E7B83D] text-[#292522]">
                -{quickViewProduct.discount}% OFF
              </span>
            )}
          </div>

          {/* Product Details */}
          <div className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="bv-metadata text-[#57345C] font-semibold">
                  {quickViewProduct.category} · {quickViewProduct.subcategory}
                </span>
                <button
                  type="button"
                  onClick={closeQuickView}
                  aria-label="Close Quick View"
                  className="p-1.5 rounded-lg hover:bg-[#292522]/10 text-[#292522] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="bv-h3 mb-2">{quickViewProduct.name}</h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(quickViewProduct.rating)
                          ? 'fill-[#E7B83D] text-[#E7B83D]'
                          : 'text-[#292522]/25'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#292522]">
                  {quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-bold text-[#B32632]">
                  ₹{quickViewProduct.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-[#7A6F67] line-through">
                  ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-semibold text-[#E68A23]">
                  Save ₹{(quickViewProduct.originalPrice - quickViewProduct.price).toLocaleString('en-IN')}
                </span>
              </div>

              <p className="bv-body-secondary text-[#5C534C] mb-5">
                {quickViewProduct.description}
              </p>

              {/* Size Selector */}
              <div className="mb-4">
                <label className="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#292522]">
                  Select Size: <span className="text-[#B32632]">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#B32632] text-[#FFF4DF] border-[#B32632]'
                          : 'bg-[#FFFBF4] text-[#292522] border-[#292522]/20 hover:border-[#B32632]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="mb-5">
                <label className="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#292522]">
                  Select Color: <span className="text-[#B32632]">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.availableColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer ${
                        selectedColor === color
                          ? 'bg-[#292522] text-[#FFF4DF] border-[#292522]'
                          : 'bg-[#FFFBF4] text-[#292522] border-[#292522]/20 hover:border-[#292522]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ backgroundColor: colorSwatchMap[color] || '#B32632' }}
                      />
                      <span>{color}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#292522]/15 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#292522]/25 rounded-lg bg-[#FFFBF4]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-[#292522] hover:text-[#B32632] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 text-[#292522] hover:text-[#B32632] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="bv-btn-primary flex-1 py-2.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct)}
                  aria-label="Toggle Wishlist"
                  className={`p-2.5 rounded-lg border transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#B32632] text-[#FFF4DF] border-[#B32632]'
                      : 'bg-[#FFFBF4] text-[#292522] border-[#292522]/25 hover:border-[#B32632]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.id}`}
                onClick={closeQuickView}
                className="w-full py-2 text-xs font-semibold text-[#57345C] hover:text-[#B32632] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
