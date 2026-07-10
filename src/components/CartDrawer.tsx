import React, { useState } from 'react';
import { useCartState, useCartDispatch } from '../store/CartContext';
import { CartItem } from './CartItem';
import { CartItem as CartItemType } from '../store/cartReducer';

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, totalPrice, discount } = useCartState();
  const dispatch = useCartDispatch();
  const [couponInput, setCouponInput] = useState('');

  // onSubmit Event handler typing
  const handleApplyCoupon = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let discountPercent = 0;
    const input = couponInput.trim().toUpperCase();
    if (input === 'SAVE10') {
      discountPercent = 10;
    } else if (input === 'SAVE20') {
      discountPercent = 20;
    } else if (input === 'SAVE30') {
      discountPercent = 30;
    } else {
      const num = parseInt(input);
      if (!isNaN(num) && num >= 0 && num <= 100) {
        discountPercent = num;
      }
    }
    dispatch({ type: 'APPLY_COUPON', payload: discountPercent });
  };

  const handleQuantityChange = (id: string, val: string) => {
    const qty = parseInt(val);
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: isNaN(qty) ? 0 : qty } });
  };

  const totalBasePrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCouponInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCouponInput(e.target.value);
  };

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close Cart">&times;</button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-cart-message">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <ul className="cart-items-list">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={() => dispatch({ type: 'ADD_ITEM', payload: item })}
                  onDecrease={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}
                  onRemove={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: 0 } })}
                  onQuantityChange={(e) => handleQuantityChange(item.id, e.target.value)}
                />
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="price-summary">
              <div className="price-row">
                <span>Subtotal:</span>
                <span>${totalBasePrice.toFixed(2)}</span>
              </div>
              {discount !== undefined && discount > 0 && (
                <div className="price-row discount-row">
                  <span>Discount ({discount}%):</span>
                  <span>-${(totalBasePrice * (discount / 100)).toFixed(2)}</span>
                </div>
              )}
              <div className="price-row total-row">
                <span>Grand Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleApplyCoupon} className="coupon-form">
              <input
                type="text"
                placeholder="Coupon (e.g. SAVE10)"
                value={couponInput}
                onChange={handleCouponInputChange}
                className="coupon-input"
              />
              <button type="submit" className="coupon-btn">Apply</button>
            </form>

            <div className="drawer-actions">
              <button
                className="clear-cart-btn"
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
              >
                Clear Cart
              </button>
              <button className="checkout-btn" onClick={() => alert("Proceeding to checkout...")}>Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
