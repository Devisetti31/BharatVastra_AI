import React, { createContext, useContext, useState, useEffect } from 'react';
import { parseSpinDemoCoupon } from '../utils/spinWheelLogic';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'bharat_vastra_cart_v1';
const WISHLIST_STORAGE_KEY = 'bharat_vastra_wishlist_v1';

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      return JSON.parse(saved).map((item) => ({
        ...item,
        image: item.image ? item.image.replace(/\.svg$/, '.jpg') : item.image
      }));
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!saved) return [];
      return JSON.parse(saved).map((item) => ({
        ...item,
        image: item.image ? item.image.replace(/\.svg$/, '.jpg') : item.image
      }));
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const showToast = (text) => {
    setToastMessage(text);
    setTimeout(() => {
      setToastMessage((prev) => (prev === text ? null : prev));
    }, 3000);
  };

  const addToCart = (product, quantity = 1, selectedSize = null, selectedColor = null) => {
    const size = selectedSize || (product.availableSizes && product.availableSizes[0]) || 'Standard';
    const color = selectedColor || (product.availableColors && product.availableColors[0]) || 'Default';
    const cartItemKey = `${product.id}__${size}__${color}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.cartItemKey === cartItemKey);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [
        ...prevCart,
        {
          ...product,
          cartItemKey,
          selectedSize: size,
          selectedColor: color,
          quantity
        }
      ];
    });

    showToast(`Added "${product.name}" to your shopping bag`);
  };

  const removeFromCart = (cartItemKey) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemKey !== cartItemKey));
    showToast('Item removed from shopping bag');
  };

  const updateQuantity = (cartItemKey, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.cartItemKey !== cartItemKey) return item;
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, product];
      }
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
    showToast('Removed item from wishlist');
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const totalCartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartOriginalTotal = cart.reduce(
    (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
    0
  );
  const productDiscountSavings = cartOriginalTotal - cartSubtotal;

  const couponDiscountAmount = appliedCoupon
    ? appliedCoupon.percent
      ? Math.round(cartSubtotal * (appliedCoupon.percent / 100))
      : appliedCoupon.flatAmount
      ? Math.min(cartSubtotal, appliedCoupon.flatAmount)
      : 0
    : 0;

  const shippingFee =
    cartSubtotal === 0
      ? 0
      : cartSubtotal >= 2999 || appliedCoupon?.freeShipping
      ? 0
      : 149;
  const cartTotal = Math.max(0, cartSubtotal - couponDiscountAmount + shippingFee);

  const applyCouponCode = (code) => {
    const clean = (code || '').trim().toUpperCase();
    const validCoupons = {
      UTSAV50: { code: 'UTSAV50', percent: 15, label: 'Festive Extra 15% Off' },
      PARAMPARA30: { code: 'PARAMPARA30', percent: 10, label: 'Heritage Extra 10% Off' },
      PARIVAR25: { code: 'PARIVAR25', percent: 12, label: 'Family Bundle Extra 12% Off' },
      NAYA20: { code: 'NAYA20', percent: 10, label: 'New Season Extra 10% Off' }
    };
    const resolvedCoupon = validCoupons[clean] || parseSpinDemoCoupon(clean);
    if (resolvedCoupon) {
      setAppliedCoupon(resolvedCoupon);
      showToast(`Coupon ${clean} applied! (${resolvedCoupon.label})`);
      return { success: true, message: `${resolvedCoupon.label} applied!` };
    }
    return {
      success: false,
      message:
        'Invalid code. Try UTSAV50, PARAMPARA30, PARIVAR25, NAYA20, or a Spin & Win code.'
    };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        totalCartQuantity,
        cartSubtotal,
        cartOriginalTotal,
        productDiscountSavings,
        couponDiscountAmount,
        shippingFee,
        cartTotal,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        quickViewProduct,
        openQuickView: (product) => setQuickViewProduct(product),
        closeQuickView: () => setQuickViewProduct(null),
        toastMessage,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
