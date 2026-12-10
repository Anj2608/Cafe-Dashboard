import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      tableNumber: null,
      items: [],

      setTable: (tableNumber) =>
        set((state) => {
          // Scanning a different table starts a new draft order.
          if (state.tableNumber !== tableNumber) {
            return { tableNumber, items: [] };
          }

          return state;
        }),

      addItem: (menuItem) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.menuId === menuItem._id
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.menuId === menuItem._id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                menuId: menuItem._id,
                name: menuItem.name,
                price: Number(menuItem.price),
                currency: menuItem.currency,
                quantity: 1,
              },
            ],
          };
        }),

      decreaseItem: (menuId) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.menuId === menuId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "coffee-shop-cart",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        tableNumber: state.tableNumber,
        items: state.items,
      }),
    }
  )
);