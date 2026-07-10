import React from 'react';
import { useCartState, useCartDispatch } from '../store/CartContext';

export function CartSummary() {
  const { items, totalPrice } = useCartState();
  const dispatch = useCartDispatch();

  if (items.length === 0) {
    return (
      <div className="cart-summary" style={{ border: '1px solid #ccc', padding: '16px', margin: '8px' }}>
        <h2>Your Cart</h2>
        <p>Cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart-summary" style={{ border: '1px solid #ccc', padding: '16px', margin: '8px' }}>
      <h2>Your Cart</h2>
      <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ margin: '8px 0', display: 'flex', justifyContent: 'space-between', width: '350px' }}>
            <span>{item.name} (x{item.quantity}) - ${item.price * item.quantity}</span>
            <div>
              <button 
                onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}
                style={{ marginRight: '4px' }}
              >
                -
              </button>
              <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: item })}>+</button>
            </div>
          </li>
        ))}
      </ul>
      <p><strong>Total Price:</strong> ${totalPrice}</p>
      <button onClick={() => dispatch({ type: 'CLEAR_CART' })} style={{ background: '#ff4d4f', color: '#fff', border: 'none', padding: '6px 12px', cursor: 'pointer' }}>
        Clear All
      </button>
    </div>
  );
}
