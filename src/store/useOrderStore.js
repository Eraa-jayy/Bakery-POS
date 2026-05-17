import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialOrders = [
  {
    id: "1024",
    userId: "admin",
    cashierName: "Admin User",
    items: [
      { id: "3", name: "Chicken Patties", price: 185.00, quantity: 2 },
      { id: "1", name: "Vegetable Patties", price: 155.00, quantity: 1 }
    ],
    subtotal: 525.00,
    tax: 52.50,
    total: 577.50,
    paymentMethod: "CASH",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
  },
  {
    id: "1025",
    userId: "cashier",
    cashierName: "John Cashier",
    items: [
      { id: "2", name: "Fish Patties", price: 170.00, quantity: 1 }
    ],
    subtotal: 170.00,
    tax: 17.00,
    total: 187.00,
    paymentMethod: "CARD",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 1.5 * 3600 * 1000).toISOString(), // 1.5 hours ago
  },
  {
    id: "1026",
    userId: "cashier",
    cashierName: "John Cashier",
    items: [
      { id: "4", name: "Sausage Bun", price: 205.00, quantity: 1 },
      { id: "5", name: "Fish Bun", price: 215.00, quantity: 2 }
    ],
    subtotal: 635.00,
    tax: 63.50,
    total: 698.50,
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
      name: 'bakery-orders-storage-v4',
    }
  )
);
