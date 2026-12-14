import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OptimizedImage from './OptimizedImage';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <article className="bv-product-card group">
      {/* Product Image Container */}
      <div className="bv-product-image-wrap">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <OptimizedImage
            src={product.image}
            alt={product.name}
            width={400}
            height={500}
            sizes="(max-width: 459px) calc(100vw - 2rem), (max-width: 600px) calc(50vw - 1.5rem), (max-width: 900px) calc(50vw - 2rem), (max-width: 1200px) calc(33vw - 2rem), 290px"
            loading="lazy"
            decoding="async"
            className="bv-product-image"
            fallback={
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF4DF] to-[#F5DFB8]">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B32632] mb-2">
                  Bharat Vastra
                </span>
                <span className="text-base font-bold text-[#292522]">{product.name}</span>
              </div>
            }
          />
        </Link>

        {/* Top-left Discount Badge */}
        {product.discount > 0 && (
          <span className="bv-badge absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#E7B83D] text-[#292522] shadow-xs">
            -{product.discount}% OFF
          </span>
        )}

        {/* Top-right Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer ${
            wishlisted
              ? 'bg-[#B32632] text-[#FFF4DF]'
              : 'bg-[#FFFBF4]/90 text-[#292522] hover:bg-[#B32632] hover:text-[#FFF4DF]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Overlay Action */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex justify-center">
          <button
            type="button"
            onClick={handleQuickView}
            className="w-full py-2 px-3 rounded-lg bg-[#292522]/90 hover:bg-[#292522] text-[#FFF4DF] text-xs font-semibold flex items-center justify-center gap-1.5 backdrop-blur-xs shadow-md cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#E7B83D]" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Unboxed Clean Metadata Line: Category · Subcategory · Rating */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="bv-metadata text-[#5C534C] truncate">
              <span>{product.category}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{product.subcategory}</span>
            </div>

            <div
              className="flex items-center gap-1 shrink-0 text-xs font-semibold text-[#292522]"
              title={`Rated ${product.rating} out of 5`}
            >
              <Star className="w-3.5 h-3.5 fill-[#E7B83D] text-[#E7B83D]" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Product Heading (H4: 18-19px) */}
          <Link
            to={`/product/${product.id}`}
            className="block group-hover:text-[#B32632] transition-colors"
          >
            <h4 className="bv-h4 line-clamp-2 min-h-[2.65rem]">
              {product.name}
            </h4>
          </Link>
        </div>

        {/* Pricing & Actions Footer */}
        <div className="pt-2 border-t border-[#292522]/10 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[#B32632]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-[#7A6F67] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleQuickView}
              className="sm:hidden text-xs font-semibold text-[#57345C] underline cursor-pointer"
            >
              Quick View
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              justAdded
                ? 'bg-[#57345C] text-[#FFF4DF]'
                : 'bg-[#B32632] hover:bg-[#8F1D27] text-[#FFF4DF]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
