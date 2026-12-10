import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  specifications?: string;
  ringSize?: number;
  quantity: number;
  /** Units the shop has (latest known). undefined = not checked yet. */
  stock?: number;
}

interface CartState {
  items: CartItem[];
  total: number;
}

const initialState: CartState = {
  items: [],
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      // Never add more than the shop has (all ring sizes share one stock).
      const stock = action.payload.stock
      if (typeof stock === 'number') {
        if (cartQuantityOf(state.items, action.payload.id) >= stock) return
        state.items.forEach((i) => { if (i.id === action.payload.id) i.stock = stock })
      }

      const existingItem = state.items.find(
        (item) => item.id === action.payload.id && item.ringSize === action.payload.ringSize // 👈 check ring size too
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.total = calculateTotal(state.items);
    },
    removeFromCart: (state, action: PayloadAction<{ id: string; ringSize?: number }>) => {
      state.items = state.items.filter(
        (item) => !(item.id === action.payload.id && item.ringSize === action.payload.ringSize) // 👈 include ringSize
      );
      state.total = calculateTotal(state.items);
    },

    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number; ringSize?: number }>) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id && item.ringSize === action.payload.ringSize // 👈 include ringSize
      );
      if (item) {
        let quantity = action.payload.quantity;
        if (typeof item.stock === 'number') {
          const others = cartQuantityOf(state.items, item.id) - item.quantity;
          quantity = Math.min(quantity, Math.max(item.stock - others, 0));
        }
        item.quantity = quantity;
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i !== item);
        }
        state.total = calculateTotal(state.items);
      }
    },
    // Update price of a specific cart item (used when refreshing prices from server)
    updateItemPrice: (
      state,
      action: PayloadAction<{ id: string; ringSize?: number; price: number; originalPrice?: number }>
    ) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id && item.ringSize === action.payload.ringSize
      );

      if (item) {
        item.price = action.payload.price;
        if (typeof action.payload.originalPrice === 'number') {
          item.originalPrice = action.payload.originalPrice;
        }
        state.total = calculateTotal(state.items);
      }
    },
    updateRingSize: (
      state,
      action: PayloadAction<{ id: string; oldRingSize?: number; newRingSize: number }>
    ) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id && item.ringSize === action.payload.oldRingSize
      );

      if (item) {
        item.ringSize = action.payload.newRingSize;
      }
    },
    // Latest stock from the server (cart page refresh). 0 = sold out / removed.
    updateItemStock: (state, action: PayloadAction<{ id: string; stock: number }>) => {
      state.items.forEach((i) => {
        if (i.id === action.payload.id) i.stock = action.payload.stock
      })
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

/** Total units of a product in the cart (across ring sizes). */
export function cartQuantityOf(items: CartItem[], id: string): number {
  return items.filter((i) => i.id === id).reduce((n, i) => n + i.quantity, 0)
}

/** True when an item can't be bought as it is (sold out or more than stock). */
export function isCartItemUnavailable(items: CartItem[], item: CartItem): boolean {
  if (typeof item.stock !== 'number') return false
  return item.stock <= 0 || cartQuantityOf(items, item.id) > item.stock
}

function calculateTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  updateItemStock,
  updateRingSize,
  updateItemPrice,
} = cartSlice.actions;
export default cartSlice.reducer;
