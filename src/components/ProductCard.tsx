import React from 'react';
import { useCartDispatch } from '../store/CartContext';

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useCartDispatch();

  // Explicit MouseEvent handler typing
  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div className="product-card">
      <h3 className="product-title">{product.name}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button
        className="add-to-cart-btn"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}
