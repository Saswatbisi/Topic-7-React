import React from 'react';
import { ProductCard, Product } from './ProductCard';

const PRODUCTS: Product[] = [
  { id: '1', name: 'React Advanced Course', price: 99.00 },
  { id: '2', name: 'Next.js Arch Cookbook', price: 49.00 },
  { id: '3', name: 'TypeScript Deep Dive', price: 79.00 },
  { id: '4', name: 'Modern CSS & Sass Masterclass', price: 39.00 },
  { id: '5', name: 'State Management with Redux/Zustand', price: 59.00 },
  { id: '6', name: 'Node.js Security Best Practices', price: 89.00 },
];

export function ProductCatalog() {
  return (
    <section className="product-catalog-section">
      <h2 className="section-title">Available Premium Courses</h2>
      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
