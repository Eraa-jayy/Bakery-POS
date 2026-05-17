import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialProducts = [
  // Bakery Items
  { id: "1", name: "Vegetable Patties", price: 155.00, category: "Bakery Items", image: "🥐", stockQuantity: 50, isAvailable: true, description: "Crispy pastry filled with a spiced vegetable mix." },
  { id: "2", name: "Fish Patties", price: 170.00, category: "Bakery Items", image: "🥐", stockQuantity: 50, isAvailable: true, description: "Crispy pastry filled with seasoned minced fish." },
  { id: "3", name: "Chicken Patties", price: 185.00, category: "Bakery Items", image: "🥐", stockQuantity: 50, isAvailable: true, description: "Crispy pastry filled with delicious chicken curry filling." },
  { id: "4", name: "Sausage Bun", price: 205.00, category: "Bakery Items", image: "🌭", stockQuantity: 40, isAvailable: true, description: "Soft baked roll with a savory sausage inside." },
  { id: "5", name: "Fish Bun", price: 215.00, category: "Bakery Items", image: "🐟", stockQuantity: 40, isAvailable: true, description: "Soft bun stuffed with a spicy fish mixture." },
  { id: "6", name: "Egg Bun", price: 150.00, category: "Bakery Items", image: "🥚", stockQuantity: 40, isAvailable: true, description: "Baked bun with hard-boiled egg and spice mix." },
  { id: "7", name: "Vegetable Bun", price: 125.00, category: "Bakery Items", image: "🥬", stockQuantity: 40, isAvailable: true, description: "Soft bread stuffed with mildly spiced vegetables." },
  { id: "8", name: "Cream Bun", price: 150.00, category: "Bakery Items", image: "🥯", stockQuantity: 40, isAvailable: true, description: "Sweet soft bun filled with luscious sweet vanilla cream." },
  { id: "9", name: "Jam Bun", price: 130.00, category: "Bakery Items", image: "🍓", stockQuantity: 40, isAvailable: true, description: "Traditional sweet bun filled with mixed fruit jam." },
  { id: "10", name: "Sandwich", price: 350.00, category: "Bakery Items", image: "🥪", stockQuantity: 30, isAvailable: true, description: "Classic club sandwich with fresh layers of meat and greens." },
  { id: "11", name: "Pizza Slice", price: 450.00, category: "Bakery Items", image: "🍕", stockQuantity: 20, isAvailable: true, description: "Freshly baked pizza slice topped with cheese and savory toppings." },
  { id: "12", name: "Roll", price: 170.00, category: "Bakery Items", image: "🌯", stockQuantity: 40, isAvailable: true, description: "Crispy fried roll with delicious spiced filling." },
  { id: "13", name: "Cutlet", price: 130.00, category: "Bakery Items", image: "🧆", stockQuantity: 60, isAvailable: true, description: "Crispy breaded cutlet with seasoned filling." },
  { id: "14", name: "Donut", price: 225.00, category: "Bakery Items", image: "🍩", stockQuantity: 25, isAvailable: true, description: "Glazed ring donut with sprinkles." },
  { id: "15", name: "Muffin", price: 275.00, category: "Bakery Items", image: "🧁", stockQuantity: 25, isAvailable: true, description: "Soft, moist muffin baked fresh daily." },
  { id: "16", name: "Cake Slice", price: 425.00, category: "Bakery Items", image: "🍰", stockQuantity: 15, isAvailable: true, description: "Rich and moist cake slice of the day." },

  // Rice & Curry
  { id: "17", name: "Vegetable Rice & Curry", price: 850.00, category: "Rice & Curry", image: "🍛", stockQuantity: 30, isAvailable: true, description: "Traditional Sri Lankan rice served with delicious vegetable curries." },
  { id: "18", name: "Chicken Rice & Curry", price: 1200.00, category: "Rice & Curry", image: "🍛", stockQuantity: 30, isAvailable: true, description: "Steaming rice served with spicy chicken curry and assorted vegetable sides." },
  { id: "19", name: "Fish Rice & Curry", price: 1300.00, category: "Rice & Curry", image: "🍛", stockQuantity: 20, isAvailable: true, description: "Steaming rice served with traditional fish curry and vegetable sides." },
  { id: "20", name: "Egg Rice & Curry", price: 950.00, category: "Rice & Curry", image: "🍛", stockQuantity: 25, isAvailable: true, description: "Rice and curry served with boiled or fried egg in rich gravy." },
  { id: "21", name: "Fried Rice", price: 1350.00, category: "Rice & Curry", image: "🍚", stockQuantity: 35, isAvailable: true, description: "Flavorful wok-tossed fried rice with egg, vegetables, and chicken pieces." },

  // Kottu & Noodles
  { id: "22", name: "Vegetable Kottu", price: 950.00, category: "Kottu & Noodles", image: "🍲", stockQuantity: 30, isAvailable: true, description: "Chopped flatbread stir-fried with vegetables and authentic spices." },
  { id: "23", name: "Egg Kottu", price: 1100.00, category: "Kottu & Noodles", image: "🍲", stockQuantity: 30, isAvailable: true, description: "Traditional kottu flatbread chopped and tossed with eggs and fresh veggies." },
  { id: "24", name: "Chicken Kottu", price: 1300.00, category: "Kottu & Noodles", image: "🍲", stockQuantity: 40, isAvailable: true, description: "Sri Lanka's favorite street food: chopped flatbread with tender chicken and gravy." },
  { id: "25", name: "Cheese Chicken Kottu", price: 1850.00, category: "Kottu & Noodles", image: "🍲", stockQuantity: 20, isAvailable: true, description: "Indulgent chicken kottu mixed with creamy melted cheese." },
  { id: "26", name: "Seafood Kottu", price: 2000.00, category: "Kottu & Noodles", image: "🍲", stockQuantity: 15, isAvailable: true, description: "Tempting kottu flatbread loaded with mixed seafood and rich gravy." },
  { id: "27", name: "Chicken Noodles", price: 1200.00, category: "Kottu & Noodles", image: "🍜", stockQuantity: 25, isAvailable: true, description: "Wok-tossed noodles with chicken strips and crisp garden vegetables." },
  { id: "28", name: "Seafood Noodles", price: 1500.00, category: "Kottu & Noodles", image: "🍜", stockQuantity: 20, isAvailable: true, description: "Delicious wok-fried noodles tossed with fresh prawns, cuttlefish, and veggies." },

  // Fast Food
  { id: "29", name: "Chicken Burger", price: 375.00, category: "Fast Food", image: "🍔", stockQuantity: 35, isAvailable: true, description: "Juicy chicken patty in a toasted sesame bun with lettuce and mayo." },
  { id: "30", name: "Cheese Burger", price: 450.00, category: "Fast Food", image: "🍔", stockQuantity: 30, isAvailable: true, description: "Classic burger with a beef or chicken patty and melted cheese slice." },
  { id: "31", name: "Hot Dog", price: 240.00, category: "Fast Food", image: "🌭", stockQuantity: 40, isAvailable: true, description: "Warm hot dog sausage nestled in a soft bun with ketchup and mustard." },
  { id: "32", name: "French Fries", price: 500.00, category: "Fast Food", image: "🍟", stockQuantity: 50, isAvailable: true, description: "Golden, crispy potato fries seasoned lightly with salt." },
  { id: "33", name: "Fried Chicken", price: 375.00, category: "Fast Food", image: "🍗", stockQuantity: 40, isAvailable: true, description: "Crispy, golden-brown deep fried chicken piece." },
  { id: "34", name: "Shawarma", price: 700.00, category: "Fast Food", image: "🌯", stockQuantity: 25, isAvailable: true, description: "Tender grilled meat wrapped in soft flatbread with garlic sauce." },

  // Breakfast
  { id: "35", name: "Plain Hoppers", price: 115.00, category: "Breakfast", image: "🍳", stockQuantity: 100, isAvailable: true, description: "Traditional crispy-edged rice flour bowl crepes." },
  { id: "36", name: "Egg Hoppers", price: 225.00, category: "Breakfast", image: "🍳", stockQuantity: 50, isAvailable: true, description: "Crispy hopper crepe with a soft-cooked egg in the center." },
  { id: "37", name: "String Hoppers (set)", price: 950.00, category: "Breakfast", image: "🥞", stockQuantity: 30, isAvailable: true, description: "Steamed rice flour noodles served in a set with dhal and sambol." },
  { id: "38", name: "Kiri Bath", price: 185.00, category: "Breakfast", image: "🍚", stockQuantity: 40, isAvailable: true, description: "Creamy traditional milk rice cooked with thick coconut milk." },
  { id: "39", name: "Pol Roti", price: 115.00, category: "Breakfast", image: "🫓", stockQuantity: 60, isAvailable: true, description: "Rustic flatbread made with fresh grated coconut and wheat flour." },
  { id: "40", name: "Pittu", price: 300.00, category: "Breakfast", image: "🥞", stockQuantity: 30, isAvailable: true, description: "Steamed cylinders of ground rice layered with grated coconut." },

  // Desserts
  { id: "41", name: "Watalappan", price: 300.00, category: "Desserts", image: "🍮", stockQuantity: 40, isAvailable: true, description: "Rich, spiced coconut custard sweetened with dark jaggery." },
  { id: "42", name: "Jelly Cup", price: 225.00, category: "Desserts", image: "🍮", stockQuantity: 40, isAvailable: true, description: "Sweet and refreshing chilled fruit gelatin dessert." },
  { id: "43", name: "Ice Cream", price: 400.00, category: "Desserts", image: "🍨", stockQuantity: 50, isAvailable: true, description: "Delicious scoops of vanilla, chocolate, or strawberry ice cream." },
  { id: "44", name: "Chocolate Cake Slice", price: 500.00, category: "Desserts", image: "🍫", stockQuantity: 20, isAvailable: true, description: "Decadent slice of chocolate cake topped with rich ganache." },
  { id: "45", name: "Fruit Salad", price: 375.00, category: "Desserts", image: "🍧", stockQuantity: 30, isAvailable: true, description: "Chilled mixture of freshly cut tropical seasonal fruits." },

  // Beverages
  { id: "46", name: "Plain Tea", price: 115.00, category: "Beverages", image: "☕", stockQuantity: 150, isAvailable: true, description: "Freshly brewed hot Ceylon black tea." },
  { id: "47", name: "Milk Tea", price: 160.00, category: "Beverages", image: "☕", stockQuantity: 120, isAvailable: true, description: "Warm, sweet Ceylon tea brewed with creamy milk." },
  { id: "48", name: "Coffee", price: 225.00, category: "Beverages", image: "☕", stockQuantity: 100, isAvailable: true, description: "Hot, aromatic cup of fresh black or white coffee." },
  { id: "49", name: "Fresh Juice", price: 425.00, category: "Beverages", image: "🥤", stockQuantity: 80, isAvailable: true, description: "Chilled juice freshly squeezed from tropical fruits." },
  { id: "50", name: "Milkshake", price: 600.00, category: "Beverages", image: "🥤", stockQuantity: 60, isAvailable: true, description: "Creamy, rich milkshake blended with sweet ice cream." },
  { id: "51", name: "Faluda", price: 700.00, category: "Beverages", image: "🥤", stockQuantity: 50, isAvailable: true, description: "Classic rose-syrup sweet milk drink with basil seeds and ice cream." },

  // Seafood / Main Dishes
  { id: "52", name: "Devilled Chicken", price: 1350.00, category: "Seafood / Main Dishes", image: "🍗", stockQuantity: 20, isAvailable: true, description: "Spicy, sweet and sour devilled chicken tossed with onions and peppers." },
  { id: "53", name: "Devilled Fish", price: 1500.00, category: "Seafood / Main Dishes", image: "🐟", stockQuantity: 15, isAvailable: true, description: "Tender fish chunks wok-fried with fiery spices, capsicums, and onions." },
  { id: "54", name: "Fried Fish", price: 1150.00, category: "Seafood / Main Dishes", image: "🐟", stockQuantity: 15, isAvailable: true, description: "Crisp, golden shallow fried fish marinated with local spices." },
  { id: "55", name: "Seafood Platter", price: 3250.00, category: "Seafood / Main Dishes", image: "🍤", stockQuantity: 10, isAvailable: true, description: "Premium platter featuring grilled and fried prawns, cuttlefish, and fish." }
];

export const useProductStore = create(
  persist(
    (set, get) => ({
      products: initialProducts,
      categories: ["All", "Bakery Items", "Rice & Curry", "Kottu & Noodles", "Fast Food", "Breakfast", "Desserts", "Beverages", "Seafood / Main Dishes"],
      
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
      name: 'bakery-products-storage-v4',
    }
  )
);
