import { produce } from 'immer';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalPrice: number;
  discount?: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: { id: string; name: string; price: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_COUPON'; payload: number };

export const initialCartState: CartState = {
  items: [],
  totalPrice: 0,
};

function calculateTotalPrice(draft: CartState) {
  const basePrice = draft.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountPercent = draft.discount || 0;
  draft.totalPrice = Number((basePrice * (1 - discountPercent / 100)).toFixed(2));
}

export const cartReducer = produce((draft: CartState, action: CartAction) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const product = action.payload;
      const existingItem = draft.items.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        draft.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        });
      }
      calculateTotalPrice(draft);
      break;
    }

    case 'REMOVE_ITEM': {
      const id = action.payload.id;
      const existingItemIndex = draft.items.findIndex(item => item.id === id);
      if (existingItemIndex > -1) {
        const existingItem = draft.items[existingItemIndex];
        if (existingItem.quantity <= 1) {
          draft.items.splice(existingItemIndex, 1);
        } else {
          existingItem.quantity -= 1;
        }
      }
      calculateTotalPrice(draft);
      break;
    }

    case 'UPDATE_QUANTITY': {
      const id = action.payload.id;
      const quantity = action.payload.quantity;
      const existingItemIndex = draft.items.findIndex(item => item.id === id);
      if (existingItemIndex > -1) {
        if (quantity <= 0) {
          draft.items.splice(existingItemIndex, 1);
        } else {
          draft.items[existingItemIndex].quantity = quantity;
        }
      }
      calculateTotalPrice(draft);
      break;
    }

    case 'CLEAR_CART': {
      draft.items = [];
      draft.totalPrice = 0;
      delete draft.discount;
      break;
    }

    case 'APPLY_COUPON': {
      const discount = action.payload;
      draft.discount = discount;
      calculateTotalPrice(draft);
      break;
    }

    default:
      // Action exhaustiveness check or fallback is handled automatically, but switch type matching handles it.
      break;
  }
}, initialCartState);
