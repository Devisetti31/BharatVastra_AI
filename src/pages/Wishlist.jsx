import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OptimizedImage from '../components/OptimizedImage';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  return (
    <div className="min-h-screen bg-[#FFF4DF] py-10 sm:py-14">
      <div className="bv-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#292522]/12">
          <div>
            <span className="bv-eyebrow uppercase text-[#B32632] block mb-1">
              Your Curated Favorites
            </span>
            <h1 className="bv-h1 text-[#292522]">My Wishlist</h1>
          </div>
          <span className="text-sm font-semibold text-[#5C534C]">
            Saved Items: <strong className="text-[#B32632]">{wishlist.length}</strong>
          </span>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-[#B32632]/10 text-[#B32632] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="bv-h3 mb-2">Your Wishlist is Empty</h2>
            <p className="bv-body text-[#5C534C] mb-6">
              Save your favorite sarees, sherwanis, kurtas, and kids&apos; festive wear to compare and shop whenever you&apos;re ready.
            </p>
            <Link to="/collections" className="bv-btn-primary">
              <span>Discover Collections</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="bv-product-grid">
            {wishlist.map((product) => (
              <article key={product.id} className="bv-product-card">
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
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFBF4]/95 hover:bg-[#B32632] text-[#292522] hover:text-[#FFF4DF] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="bv-metadata text-[#5C534C]">
                        {product.category} · {product.subcategory}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-semibold">
                        <Star className="w-3.5 h-3.5 fill-[#E7B83D] text-[#E7B83D]" />
                        <span>{product.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <Link
                      to={`/product/${product.id}`}
                      className="hover:text-[#B32632] transition-colors"
                    >
                      <h3 className="bv-h4 line-clamp-2">{product.name}</h3>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-[#292522]/10 space-y-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-[#B32632]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#7A6F67] line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMoveToCart(product)}
                        className="bv-btn-primary flex-1 py-2 text-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Cart</span>
                      </button>
                      <Link
                        to={`/product/${product.id}`}
                        className="bv-btn-outline py-2 px-3 text-xs"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
