import React from 'react';
import ProductCard from './ProductCard';
import { PackageSearch, RotateCcw } from 'lucide-react';

export default function ProductGrid({ products, onResetFilters }) {
  if (!products || products.length === 0) {
    return (
      <div className="bg-[#FFFBF4] border border-[#292522]/15 rounded-2xl p-10 sm:p-14 text-center my-4">
        <div className="w-14 h-14 rounded-full bg-[#B32632]/10 text-[#B32632] flex items-center justify-center mx-auto mb-4">
          <PackageSearch className="w-7 h-7" />
        </div>
        <h3 className="bv-h3 mb-2">No Matching Outfits Found</h3>
        <p className="bv-body text-[#5C534C] max-w-md mx-auto mb-6">
          We couldn’t find any products matching your current search or filter criteria. Try adjusting your price range, size, or color filters.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="bv-btn-primary inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bv-product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
