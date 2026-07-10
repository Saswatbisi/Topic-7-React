import React from 'react';
import { CartItem as CartItemType } from '../store/cartReducer';

export interface CartItemProps {
  item: CartItemType;
  onIncrease: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDecrease: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onRemove: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onQuantityChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function CartItem({ item, onIncrease, onDecrease, onRemove, onQuantityChange }: CartItemProps) {
  return (
    <li className="cart-item">
      <div className="cart-item-details">
        <span className="cart-item-name">{item.name}</span>
        <span className="cart-item-price">${item.price.toFixed(2)} each</span>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button className="qty-btn" onClick={onDecrease}>
            -
          </button>
          <input
            type="number"
            min="0"
            className="qty-input"
            value={item.quantity}
            onChange={onQuantityChange}
          />
          <button className="qty-btn" onClick={onIncrease}>
            +
          </button>
        </div>
        <button className="remove-item-btn" onClick={onRemove}>
          Remove
        </button>
      </div>
      <div className="cart-item-total">
        Total: ${(item.price * item.quantity).toFixed(2)}
      </div>
    </li>
  );
}
