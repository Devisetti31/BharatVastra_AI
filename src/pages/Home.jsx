import React from 'react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import Offers from '../components/Offers';
import Reviews from '../components/Reviews';
import About from '../components/About';
import Contact from '../components/Contact';
import { products } from '../data/products';

export default function Home() {
  const mensProducts = products.filter((p) => p.category === 'Men').slice(0, 8);
  const womensProducts = products.filter((p) => p.category === 'Women').slice(0, 8);
  const kidsProducts = products.filter((p) => p.category === 'Kids').slice(0, 8);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Category-Wise Products Section (Men, Women, Kids) */}
      <CategorySection
        id="mens-collection-section"
        eyebrow="Royal Gentlemen's Edit"
        title="Men's Collection"
        description="Handwoven Banarasi kurtas, regal velvet sherwanis, Nehru jackets, Sanganeri cotton shirts, and tailored Jodhpuri formal wear."
        products={mensProducts}
        viewAllPath="/mens"
        viewAllLabel="View All"
        accentTone="primary"
      />

      <CategorySection
        id="womens-collection-section"
        eyebrow="Graceful Heritage & Couture"
        title="Women's Collection"
        description="Pure Kanjeevaram and Paithani silk sarees, bridal brocade lehengas, Chanderi Anarkali suits, Lucknowi Chikankari kurtis, and Indo-Western fusion styles."
        products={womensProducts}
        viewAllPath="/womens"
        viewAllLabel="View All"
        accentTone="purple"
      />

      <CategorySection
        id="kids-collection-section"
        eyebrow="Little Celebrations"
        title="Kids' Collection"
        description="Festive silk kurta-dhoti sets, traditional Pattu Pavadai lehengas, Nehru waistcoat combos, and breathable cotton party dresses."
        products={kidsProducts}
        viewAllPath="/kids"
        viewAllLabel="View All"
        accentTone="saffron"
      />

      {/* 3. Offers Section */}
      <Offers />

      {/* 4. Customer Reviews Section */}
      <Reviews />

      {/* 5. About Section */}
      <About />

      {/* 6. Contact Section */}
      <Contact />
    </div>
  );
}
