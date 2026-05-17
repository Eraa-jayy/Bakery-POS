import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialProducts = [
  { id: "1", name: "Sourdough Bread", price: 5.50, category: "Bread", image: "🍞", stockQuantity: 50, isAvailable: true, description: "Classic artisanal sourdough bread with a crispy crust." },
  { id: "2", name: "Chocolate Cake", price: 25.00, category: "Cakes", image: "🎂", stockQuantity: 10, isAvailable: true, description: "Rich triple-chocolate cake layered with fudge frosting." },
  { id: "3", name: "Croissant", price: 3.25, category: "Pastries", image: "🥐", stockQuantity: 60, isAvailable: true, description: "Flaky, buttery French croissant baked fresh daily." },
  { id: "4", name: "Iced Latte", price: 4.50, category: "Drinks", image: "☕", stockQuantity: 100, isAvailable: true, description: "Chilled espresso with cold milk over ice." },
  { id: "5", name: "Blueberry Muffin", price: 3.75, category: "Snacks", image: "🧁", stockQuantity: 30, isAvailable: true, description: "Soft, moist muffin bursting with fresh blueberries." },
  { id: "6", name: "Baguette", price: 2.50, category: "Bread", image: "🥖", stockQuantity: 40, isAvailable: true, description: "Traditional crusty French baguette." },
  { id: "7", name: "Fruit Tart", price: 4.95, category: "Pastries", image: "🥧", stockQuantity: 25, isAvailable: true, description: "Sweet pastry shell filled with custard and fresh glazed fruits." },
  { id: "8", name: "Apple Pie", price: 18.00, category: "Cakes", image: "🍎", stockQuantity: 8, isAvailable: true, description: "Warm, spiced apple filling in a flaky golden crust." },
];

export const useProductStore = create(
  persist(
    (set, get) => ({
      products: initialProducts,
      categories: ["All", "Bread", "Cakes", "Pastries", "Drinks", "Snacks"],
      
      addProduct: (product) => {
        const newProduct = {
          ...product,
          id: String(Date.now()),
          price: Number(product.price),
          stockQuantity: Number(product.stockQuantity || 0),
          isAvailable: product.isAvailable !== false,
        };
        set({ products: [...get().products, newProduct] });
      },
      
      updateProduct: (id, updatedFields) => {
        set({
          products: get().products.map((p) =>
            p.id === id ? { ...p, ...updatedFields, price: Number(updatedFields.price ?? p.price), stockQuantity: Number(updatedFields.stockQuantity ?? p.stockQuantity) } : p
          ),
        });
      },
      
      deleteProduct: (id) => {
        set({
          products: get().products.filter((p) => p.id !== id),
        });
      },
      
      toggleAvailability: (id) => {
        set({
          products: get().products.map((p) =>
            p.id === id ? { ...p, isAvailable: !p.isAvailable } : p
          ),
        });
      },
    }),
    {
      name: 'bakery-products-storage',
    }
  )
);
