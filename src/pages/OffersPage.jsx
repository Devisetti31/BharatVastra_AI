import React from 'react';
import Offers from '../components/Offers';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

export default function OffersPage() {
  // Show highest discount products
  const topDealProducts = [...products]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-[#FFF4DF] pb-16">
      <Offers />

      <div className="bv-container pt-12">
        <div className="mb-8">
          <span className="bv-eyebrow uppercase text-[#B32632] block mb-1">
            Special Festive Deals
          </span>
          <h2 className="bv-h2 text-[#292522]">Top Discounted Festive Picks</h2>
          <p className="bv-body text-[#5C534C] mt-1">
            Shop our steepest festive markdowns across Men, Women, and Kids collections.
          </p>
        </div>

        <ProductGrid products={topDealProducts} />
      </div>
    </div>
  );
}
