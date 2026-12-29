import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Tag,
  CheckCircle2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import OptimizedImage from '../components/OptimizedImage';

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCartQuantity,
    cartSubtotal,
    productDiscountSavings,
    couponDiscountAmount,
    shippingFee,
    cartTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState(null);
  const [demoOrderPlaced, setDemoOrderPlaced] = useState(null);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponStatus(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleDemoCheckout = () => {
    const orderNumber = `BV-${Math.floor(100000 + Math.random() * 900000)}`;
    setDemoOrderPlaced({
      orderNumber,
      itemCount: totalCartQuantity,
      totalPaid: cartTotal,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    });
    clearCart();
  };

  if (demoOrderPlaced) {
    return (
      <div className="min-h-screen bg-[#FFF4DF] py-16">
        <div className="bv-container max-w-2xl">
          <div className="bg-[#FFFBF4] border-2 border-[#E68A23] rounded-2xl p-8 sm:p-10 text-center shadow-md">
            <div className="w-16 h-16 rounded-full bg-[#B32632] text-[#FFF4DF] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="bv-badge uppercase px-3 py-1 rounded bg-[#E7B83D] text-[#292522] inline-block mb-3">
              Frontend Demonstration Order Summary
            </span>
            <h1 className="bv-h2 text-[#292522] mb-2">
              Thank You for Your Bharat Vastra Order!
            </h1>
            <p className="bv-body text-[#5C534C] mb-6">
              Demonstration Order <strong>#{demoOrderPlaced.orderNumber}</strong> for{' '}
              <strong>{demoOrderPlaced.itemCount} item(s)</strong> totaling{' '}
              <strong className="text-[#B32632]">
                ₹{demoOrderPlaced.totalPaid.toLocaleString('en-IN')}
              </strong>{' '}
              has been simulated on the frontend. No real payment or backend transaction was processed.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/collections" className="bv-btn-primary">
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/" className="bv-btn-outline">
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF4DF] py-10 sm:py-14">
      <div className="bv-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#292522]/12">
          <div>
            <span className="bv-eyebrow uppercase text-[#B32632] block mb-1">
              Your Festive Selection
            </span>
            <h1 className="bv-h1 text-[#292522]">Shopping Cart</h1>
          </div>
          {cart.length > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-[#5C534C]">
                Total Items: <strong className="text-[#B32632]">{totalCartQuantity}</strong>
              </span>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-[#B32632] hover:underline cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>

        {/* Empty Cart State */}
        {cart.length === 0 ? (
          <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-[#B32632]/10 text-[#B32632] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="bv-h3 mb-2">Your Shopping Bag is Empty</h2>
            <p className="bv-body text-[#5C534C] mb-6">
              Looks like you haven&apos;t added any outfits yet. Explore our Men&apos;s, Women&apos;s, and Kids&apos; collections to discover timeless Indian fashion.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link to="/collections" className="bv-btn-primary">
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/offers" className="bv-btn-secondary">
                View Festive Offers
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartItemKey}
                  className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs"
                >
                  <Link
                    to={`/product/${item.id}`}
                    className="w-24 h-28 rounded-xl overflow-hidden bg-[#F7E8CC] border border-[#292522]/10 shrink-0"
                  >
                    <OptimizedImage
                      src={item.image}
                      alt={item.name}
                      width={96}
                      height={112}
                      sizes="96px"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <span className="bv-metadata text-[#57345C] font-semibold">
                      {item.category} · {item.subcategory}
                    </span>
                    <Link
                      to={`/product/${item.id}`}
                      className="block hover:text-[#B32632] transition-colors"
                    >
                      <h3 className="bv-h4 truncate">{item.name}</h3>
                    </Link>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C534C] mt-1.5">
                      <span>
                        Size: <strong className="text-[#292522]">{item.selectedSize}</strong>
                      </span>
                      <span>·</span>
                      <span>
                        Color: <strong className="text-[#292522]">{item.selectedColor}</strong>
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-base font-bold text-[#B32632]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-xs text-[#7A6F67] line-through">
                          ₹{item.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Stepper & Subtotal */}
                  <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#292522]/10">
                    <div className="flex items-center border border-[#292522]/20 rounded-lg bg-[#FFF4DF]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemKey, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="p-2 text-[#292522] hover:text-[#B32632] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-bold text-[#292522]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemKey, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="p-2 text-[#292522] hover:text-[#B32632] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-bold text-[#292522]">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemKey)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="p-2 rounded-lg text-[#5C534C] hover:text-[#B32632] hover:bg-[#B32632]/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary & Coupon Application */}
            <div className="lg:col-span-4 bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-6 shadow-xs sticky top-24">
              <h2 className="bv-h3 text-[#292522] pb-4 border-b border-[#292522]/12 mb-5">
                Order Summary
              </h2>

              {/* Coupon Box */}
              <div className="mb-6">
                <label className="bv-label block mb-1.5 text-[#292522]">
                  Festive Coupon Code
                </label>
                {appliedCoupon ? (
                  <div className="p-3 rounded-xl bg-[#FFF4DF] border border-[#E68A23] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#B32632]">
                      <Sparkles className="w-4 h-4 text-[#E68A23]" />
                      <span>
                        {appliedCoupon.code} ({appliedCoupon.label})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs font-semibold text-[#292522] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try UTSAV50"
                      className="bv-form-control uppercase"
                    />
                    <button type="submit" className="bv-btn-secondary px-4 py-2">
                      <Tag className="w-4 h-4" />
                      <span>Apply</span>
                    </button>
                  </form>
                )}
                {couponStatus && !appliedCoupon && (
                  <p
                    className={`mt-1.5 text-xs ${
                      couponStatus.success ? 'text-[#57345C]' : 'text-[#B32632]'
                    }`}
                  >
                    {couponStatus.message}
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm pb-5 border-b border-[#292522]/12">
                <div className="flex justify-between text-[#5C534C]">
                  <span>Total Quantity</span>
                  <span className="font-semibold text-[#292522]">
                    {totalCartQuantity} {totalCartQuantity === 1 ? 'Item' : 'Items'}
                  </span>
                </div>

                <div className="flex justify-between text-[#5C534C]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#292522]">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {productDiscountSavings > 0 && (
                  <div className="flex justify-between text-[#57345C]">
                    <span>Festive MRP Savings</span>
                    <span className="font-semibold">
                      -₹{productDiscountSavings.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#B32632]">
                    <span>Coupon Discount ({appliedCoupon?.code})</span>
                    <span className="font-semibold">
                      -₹{couponDiscountAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                {appliedCoupon?.freeGift && (
                  <div className="flex justify-between text-[#57345C]">
                    <span>Festive Surprise Gift ({appliedCoupon.code})</span>
                    <span className="font-semibold">FREE</span>
                  </div>
                )}

                <div className="flex justify-between text-[#5C534C]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#292522]">
                    {shippingFee === 0 ? (
                      <span className="text-[#B32632]">FREE</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
              </div>

              <div className="py-4 flex items-baseline justify-between">
                <span className="text-base font-bold text-[#292522]">Total Price</span>
                <span className="text-2xl font-bold text-[#B32632]">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="button"
                onClick={handleDemoCheckout}
                className="bv-btn-primary w-full py-3.5 mb-3"
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#5C534C] text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#57345C] shrink-0" />
                <span>Frontend-only demonstration checkout · Saved in localStorage</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
