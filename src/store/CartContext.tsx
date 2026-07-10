import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartReducer, initialCartState, CartState, CartAction } from './cartReducer';

export interface CartContextType {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
}

// 1. Single Context typed as CartContextType | undefined
export const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: React.ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialCartState,
    (initial: CartState): CartState => {
      if (typeof window !== 'undefined') {
        try {
          const persisted = localStorage.getItem('app_cart_state');
          return persisted ? JSON.parse(persisted) : initial;
        } catch (e) {
          console.error('Failed to parse cart state from localStorage', e);
          return initial;
        }
      }
      return initial;
    }
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('app_cart_state', JSON.stringify(state));
    }
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

// 2. useCartContext hook throws if used outside provider
export function useCartContext(): CartContextType {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}

// 3. For compatibility with migrated components
export function useCartState(): CartState {
  return useCartContext().state;
}

export function useCartDispatch(): React.Dispatch<CartAction> {
  return useCartContext().dispatch;
}
