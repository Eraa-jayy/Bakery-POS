import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialOrders = [
  {
    id: "1024",
    userId: "admin",
    cashierName: "Admin User",
    items: [
      { id: "3", name: "Croissant", price: 3.25, quantity: 2 },
      { id: "1", name: "Sourdough Bread", price: 5.50, quantity: 1 }
    ],
    subtotal: 12.00,
    tax: 1.20,
    total: 13.20,
    paymentMethod: "CASH",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
  },
  {
    id: "1025",
    userId: "cashier",
    cashierName: "John Cashier",
    items: [
      { id: "2", name: "Chocolate Cake", price: 25.00, quantity: 1 }
    ],
    subtotal: 25.00,
    tax: 2.50,
    total: 27.50,
    paymentMethod: "CARD",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 1.5 * 3600 * 1000).toISOString(), // 1.5 hours ago
  },
  {
    id: "1026",
    userId: "cashier",
    cashierName: "John Cashier",
    items: [
      { id: "4", name: "Iced Latte", price: 4.50, quantity: 1 },
      { id: "5", name: "Blueberry Muffin", price: 3.75, quantity: 2 }
    ],
    subtotal: 12.00,
    tax: 1.20,
    total: 13.20,
    paymentMethod: "CASH",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(), // 25 mins ago
  }
];

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: initialOrders,
      
      addOrder: (orderData) => {
        const newOrder = {
          ...orderData,
          id: String(1000 + get().orders.length + 27),
          createdAt: new Date().toISOString(),
          status: "COMPLETED"
        };
        set({ orders: [newOrder, ...get().orders] });
        return newOrder;
      },
      
      updateOrderStatus: (id, status) => {
        set({
          orders: get().orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        });
      },
      
      clearOrders: () => set({ orders: [] })
    }),
    {
      name: 'bakery-orders-storage',
    }
  )
);
