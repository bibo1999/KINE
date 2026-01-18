import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      isCartOpen: false,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const index = state.cartItems.findIndex(
            (item) =>
              item.id === product.id &&
              item.selectedVariant?.sku === product.selectedVariant?.sku
          );

          if (index > -1) {
            const newItems = [...state.cartItems];
            newItems[index].quantity += quantity;
            return { cartItems: newItems, isCartOpen: true };
          } else {
            return { 
              cartItems: [...state.cartItems, { ...product, quantity }], 
              isCartOpen: true 
            };
          }
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== productId),
        }));
      },

      updateQuantity: (productId, newQuantity) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.max(1, newQuantity) }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ cartItems: [] });
      },

      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen }));
      },

      getTotalItems: () => {
        return get().cartItems.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalValue: () => {
        return get().cartItems.reduce((sum, item) => {
          const price = item.price || 0;
          return sum + price * item.quantity;
        }, 0);
      },
    }),
    {
      name: 'kine-cart-storage', // unique name for localStorage key
      partialState: (state) => ({ 
        cartItems: state.cartItems // only persist cartItems, not isCartOpen
      }),
    }
  )
);

export default useCartStore;