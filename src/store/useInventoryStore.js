import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useProductStore } from './useProductStore';

const initialLogs = [
  {
    id: "log_1",
    productId: "1",
    productName: "Vegetable Patties",
    quantity: 50,
    type: "RESTOCK",
    notes: "Initial baking batch",
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
  },
  {
    id: "log_2",
    productId: "3",
    productName: "Chicken Patties",
    quantity: -2,
    type: "SALE",
    notes: "POS Order #1024",
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
  {
    id: "log_3",
    productId: "1",
    productName: "Vegetable Patties",
    quantity: -1,
    type: "SALE",
    notes: "POS Order #1024",
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
  {
    id: "log_4",
    productId: "2",
    productName: "Fish Patties",
    quantity: -1,
    type: "SALE",
    notes: "POS Order #1025",
    createdAt: new Date(Date.now() - 1.5 * 3600 * 1000).toISOString(),
  },
  {
    id: "log_5",
    productId: "8",
    productName: "Cream Bun",
    quantity: -2,
    type: "WASTE",
    notes: "Discarded display model after closing time",
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  }
];

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      logs: initialLogs,
      
      addLog: (productId, productName, quantity, type, notes) => {
        const newLog = {
          id: `log_${Date.now()}`,
          productId,
          productName,
          quantity: Number(quantity),
          type,
          notes: notes || "",
          createdAt: new Date().toISOString(),
        };
        
        // Update product stock in useProductStore
        const products = useProductStore.getState().products;
        const targetProduct = products.find(p => p.id === productId);
        if (targetProduct) {
          const currentStock = targetProduct.stockQuantity || 0;
          const newStock = Math.max(0, currentStock + Number(quantity));
          useProductStore.getState().updateProduct(productId, { stockQuantity: newStock });
        }
        
        set({ logs: [newLog, ...get().logs] });
      },
      
      clearLogs: () => set({ logs: [] })
    }),
    {
      name: 'bakery-inventory-storage-v4',
    }
  )
);
