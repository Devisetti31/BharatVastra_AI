import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductGrid from './ProductGrid';

export default function CategorySection({
  id,
  eyebrow,
  title,
  description,
  products,
  viewAllPath,
  viewAllLabel,
  accentTone = 'primary'
}) {
  const accentColor =
    accentTone === 'purple'
      ? 'text-[#57345C]'
      : accentTone === 'saffron'
      ? 'text-[#E68A23]'
      : 'text-[#B32632]';

  return (
    <section
      id={id}
      className="py-14 lg:py-16 border-b border-[#292522]/10 bg-[#FFF4DF]"
    >
      <div className="bv-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="bv-ornament-line mb-2">
              <span className={`bv-eyebrow uppercase ${accentColor}`}>
                {eyebrow}
              </span>
            </div>
            <h2 className="bv-h2 text-[#292522]">{title}</h2>
            <p className="bv-body text-[#5C534C] max-w-2xl mt-2">
              {description}
            </p>
          </div>

          <Link
            to={viewAllPath}
            className="bv-btn-outline self-start md:self-auto shrink-0"
          >
            <span>{viewAllLabel || 'View All'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 8 Products Displayed in 2 Rows of 4 on Desktop */}
        <ProductGrid products={products} />

        {/* Bottom View All CTA Button (Mandatory Requirement 4.2) */}
        <div className="mt-10 text-center">
          <Link to={viewAllPath} className="bv-btn-primary px-7 py-3">
            <span>View All {title}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
