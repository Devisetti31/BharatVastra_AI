import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  ArrowLeft,
  Truck,
  ShieldCheck,
  RefreshCw,
  Check
} from 'lucide-react';
import { products, colorSwatchMap } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductGrid from '../components/ProductGrid';
import OptimizedImage from '../components/OptimizedImage';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageTone, setActiveImageTone] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.availableSizes?.[0] || '');
      setSelectedColor(product.availableColors?.[0] || '');
      setQuantity(1);
      setActiveImageTone(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="bv-container py-20 text-center">
        <h2 className="bv-h2 mb-3">Product Not Found</h2>
        <p className="bv-body text-[#5C534C] mb-6">
          The outfit you are looking for could not be found in our catalog.
        </p>
        <Link to="/collections" className="bv-btn-primary">
          Explore All Collections
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const categoryRoute =
    product.category === 'Men'
      ? '/mens'
      : product.category === 'Women'
      ? '/womens'
      : '/kids';

  return (
    <div className="min-h-screen bg-[#FFF4DF] py-8 sm:py-12">
      <div className="bv-container">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#5C534C] mb-8">
          <Link to="/" className="hover:text-[#B32632]">
            Home
          </Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-[#B32632]">
            Collections
          </Link>
          <span>/</span>
          <Link to={categoryRoute} className="hover:text-[#B32632]">
            {product.category}&apos;s Collection
          </Link>
          <span>/</span>
          <span className="text-[#292522] font-semibold truncate max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Contiguous Purchase Module (Gallery Left + Purchase Details Right) */}
        <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: Product Images Gallery */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-[#F7E8CC] border border-[#292522]/12 aspect-[4/5]">
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  width={800}
                  height={1000}
                  sizes="(min-width: 1024px) 560px, calc(100vw - 3rem)"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className={`w-full h-full object-cover object-top transition-all duration-300 ${
                    activeImageTone === 1
                      ? 'scale-105 contrast-105'
                      : activeImageTone === 2
                      ? 'scale-110 brightness-95'
                      : ''
                  }`}
                  fallback={
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FFF4DF] to-[#F5DFB8]">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#B32632] mb-2">
                        Bharat Vastra
                      </span>
                      <span className="text-lg font-bold text-[#292522]">{product.name}</span>
                    </div>
                  }
                />
                {product.discount > 0 && (
                  <span className="bv-badge absolute top-4 left-4 px-3 py-1 rounded-md bg-[#E7B83D] text-[#292522] shadow-xs">
                    -{product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Gallery View Selector Thumbnails */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                {['Full Lookbook View', 'Zari & Weave Detail', 'Silhouette Drape'].map(
                  (viewLabel, idx) => (
                    <button
                      key={viewLabel}
                      type="button"
                      onClick={() => setActiveImageTone(idx)}
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        activeImageTone === idx
                          ? 'border-[#B32632] bg-[#FFF4DF] shadow-xs'
                          : 'border-[#292522]/15 bg-[#FFFBF4] hover:border-[#B32632]/50'
                      }`}
                    >
                      <OptimizedImage
                        src={product.image}
                        alt={`${product.name} - ${viewLabel}`}
                        width={40}
                        height={48}
                        sizes="48px"
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-12 object-cover object-top rounded shrink-0"
                      />
                      <span className="text-xs font-semibold text-[#292522] leading-tight">
                        {viewLabel}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Right: Product Info & Purchase Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="bv-metadata text-[#57345C] font-semibold uppercase tracking-wider">
                    {product.category} · {product.subcategory}
                  </span>
                  {product.isNewArrival && (
                    <span className="bv-badge px-2.5 py-0.5 rounded bg-[#E68A23]/20 text-[#B32632]">
                      New Arrival
                    </span>
                  )}
                </div>

                <h1 className="bv-h2 text-[#292522] mb-3">{product.name}</h1>

                {/* Star Rating */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(product.rating)
                            ? 'fill-[#E7B83D] text-[#E7B83D]'
                            : 'text-[#292522]/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-[#292522]">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-[#5C534C]">
                    ({product.reviewsCount} verified customer reviews)
                  </span>
                </div>

                {/* Pricing */}
                <div className="p-4 rounded-xl bg-[#FFF4DF] border border-[#B32632]/20 mb-6">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-3xl font-bold text-[#B32632]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-base text-[#7A6F67] line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="bv-badge px-2.5 py-1 rounded bg-[#E7B83D] text-[#292522]">
                      Save {product.discount}% (₹{(product.originalPrice - product.price).toLocaleString('en-IN')})
                    </span>
                  </div>
                  <p className="text-xs text-[#5C534C] mt-1.5">
                    Inclusive of all taxes · Use code <strong className="text-[#B32632]">UTSAV50</strong> in cart for extra festive discount
                  </p>
                </div>

                {/* Description */}
                <p className="bv-body text-[#292522] mb-6">
                  {product.description}
                </p>

                {/* Available Sizes */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="bv-label text-[#292522]">
                      Available Size: <span className="text-[#B32632]">{selectedSize}</span>
                    </label>
                    <span className="text-xs text-[#57345C] font-medium">
                      Standard Indian Comfort Fit
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.availableSizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-[#B32632] text-[#FFF4DF] border-[#B32632] shadow-xs'
                            : 'bg-[#FFF4DF] text-[#292522] border-[#292522]/20 hover:border-[#B32632]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Available Colors */}
                <div className="mb-6">
                  <label className="bv-label block mb-2 text-[#292522]">
                    Available Color: <span className="text-[#B32632]">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.availableColors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold border flex items-center gap-2 transition-all cursor-pointer ${
                          selectedColor === color
                            ? 'bg-[#292522] text-[#FFF4DF] border-[#292522]'
                            : 'bg-[#FFF4DF] text-[#292522] border-[#292522]/20 hover:border-[#292522]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: colorSwatchMap[color] || '#B32632' }}
                        />
                        <span>{color}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Selector & Primary Actions */}
                <div className="flex flex-wrap items-center gap-3.5 pt-4 border-t border-[#292522]/15 mb-6">
                  <div className="flex items-center border border-[#292522]/25 rounded-xl bg-[#FFF4DF]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-3 text-[#292522] hover:text-[#B32632] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-base font-bold text-[#292522]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-3 text-[#292522] hover:text-[#B32632] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`bv-btn-primary flex-1 py-3.5 px-6 ${
                      addedFeedback ? 'bg-[#57345C] border-[#57345C]' : ''
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Shopping Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className={`py-3.5 px-4 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                      wishlisted
                        ? 'bg-[#B32632] text-[#FFF4DF] border-[#B32632]'
                        : 'bg-[#FFF4DF] text-[#292522] border-[#292522]/25 hover:border-[#B32632]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">
                      {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Fabric, Occasion & Assurance Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#292522]/10 text-xs">
                <div className="p-3 rounded-lg bg-[#FFF4DF] flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#B32632] shrink-0" />
                  <span>Free Shipping above ₹2,999</span>
                </div>
                <div className="p-3 rounded-lg bg-[#FFF4DF] flex items-center gap-2.5">
                  <RefreshCw className="w-4 h-4 text-[#E68A23] shrink-0" />
                  <span>7-Day Easy Size Exchange</span>
                </div>
                <div className="p-3 rounded-lg bg-[#FFF4DF] flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#57345C] shrink-0" />
                  <span>{product.fabric || 'Authentic Handloom'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <span className="bv-eyebrow uppercase text-[#B32632] block mb-1">
                Complete the Festive Look
              </span>
              <h2 className="bv-h2 text-[#292522]">Related Products</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate(categoryRoute)}
              className="bv-btn-outline py-2 px-4 inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>More in {product.category}</span>
            </button>
          </div>

          <ProductGrid products={relatedProducts} />
        </div>
      </div>
    </div>
  );
}
