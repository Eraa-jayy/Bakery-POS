import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.inventoryLog.deleteMany();
  await prisma.cakePreorder.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@bakery.com',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });

  // Create Cashier User
  const cashierPassword = await bcrypt.hash('cashier123', 10);
  const cashier = await prisma.user.create({
    data: {
      name: 'John Cashier',
      email: 'cashier@bakery.com',
      password: cashierPassword,
      role: 'CASHIER',
      status: 'ACTIVE',
    },
  });

  // Create Categories
  const bakery = await prisma.category.create({ data: { name: 'Bakery Items' } });
  const riceCurry = await prisma.category.create({ data: { name: 'Rice & Curry' } });
  const kottuNoodles = await prisma.category.create({ data: { name: 'Kottu & Noodles' } });
  const fastFood = await prisma.category.create({ data: { name: 'Fast Food' } });
  const breakfast = await prisma.category.create({ data: { name: 'Breakfast' } });
  const desserts = await prisma.category.create({ data: { name: 'Desserts' } });
  const beverages = await prisma.category.create({ data: { name: 'Beverages' } });
  const seafoodMain = await prisma.category.create({ data: { name: 'Seafood / Main Dishes' } });

  // Create Products
  const productsData = [
    // Bakery Items
    { name: 'Vegetable Patties', price: 155, categoryId: bakery.id, stockQuantity: 50, image: '🥐', description: 'Crispy pastry filled with a spiced vegetable mix.' },
    { name: 'Fish Patties', price: 170, categoryId: bakery.id, stockQuantity: 50, image: '🥐', description: 'Crispy pastry filled with seasoned minced fish.' },
    { name: 'Chicken Patties', price: 185, categoryId: bakery.id, stockQuantity: 50, image: '🥐', description: 'Crispy pastry filled with delicious chicken curry filling.' },
    { name: 'Sausage Bun', price: 205, categoryId: bakery.id, stockQuantity: 40, image: '🌭', description: 'Soft baked roll with a savory sausage inside.' },
    { name: 'Fish Bun', price: 215, categoryId: bakery.id, stockQuantity: 40, image: '🐟', description: 'Soft bun stuffed with a spicy fish mixture.' },
    { name: 'Egg Bun', price: 150, categoryId: bakery.id, stockQuantity: 40, image: '🥚', description: 'Baked bun with hard-boiled egg and spice mix.' },
    { name: 'Vegetable Bun', price: 125, categoryId: bakery.id, stockQuantity: 40, image: '🥬', description: 'Soft bread stuffed with mildly spiced vegetables.' },
    { name: 'Cream Bun', price: 150, categoryId: bakery.id, stockQuantity: 40, image: '🥯', description: 'Sweet soft bun filled with luscious sweet vanilla cream.' },
    { name: 'Jam Bun', price: 130, categoryId: bakery.id, stockQuantity: 40, image: '🍓', description: 'Traditional sweet bun filled with mixed fruit jam.' },
    { name: 'Sandwich', price: 350, categoryId: bakery.id, stockQuantity: 30, image: '🥪', description: 'Classic club sandwich with fresh layers of meat and greens.' },
    { name: 'Pizza Slice', price: 450, categoryId: bakery.id, stockQuantity: 20, image: '🍕', description: 'Freshly baked pizza slice topped with cheese and savory toppings.' },
    { name: 'Roll', price: 170, categoryId: bakery.id, stockQuantity: 40, image: '🌯', description: 'Crispy fried roll with delicious spiced filling.' },
    { name: 'Cutlet', price: 130, categoryId: bakery.id, stockQuantity: 60, image: '🧆', description: 'Crispy breaded cutlet with seasoned filling.' },
    { name: 'Donut', price: 225, categoryId: bakery.id, stockQuantity: 25, image: '🍩', description: 'Glazed ring donut with sprinkles.' },
    { name: 'Muffin', price: 275, categoryId: bakery.id, stockQuantity: 25, image: '🧁', description: 'Soft, moist muffin baked fresh daily.' },
    { name: 'Cake Slice', price: 425, categoryId: bakery.id, stockQuantity: 15, image: '🍰', description: 'Rich and moist cake slice of the day.' },

    // Rice & Curry
    { name: 'Vegetable Rice & Curry', price: 850, categoryId: riceCurry.id, stockQuantity: 30, image: '🍛', description: 'Traditional Sri Lankan rice served with delicious vegetable curries.' },
    { name: 'Chicken Rice & Curry', price: 1200, categoryId: riceCurry.id, stockQuantity: 30, image: '🍛', description: 'Steaming rice served with spicy chicken curry and assorted vegetable sides.' },
    { name: 'Fish Rice & Curry', price: 1300, categoryId: riceCurry.id, stockQuantity: 20, image: '🍛', description: 'Steaming rice served with traditional fish curry and vegetable sides.' },
    { name: 'Egg Rice & Curry', price: 950, categoryId: riceCurry.id, stockQuantity: 25, image: '🍛', description: 'Rice and curry served with boiled or fried egg in rich gravy.' },
    { name: 'Fried Rice', price: 1350, categoryId: riceCurry.id, stockQuantity: 35, image: '🍚', description: 'Flavorful wok-tossed fried rice with egg, vegetables, and chicken pieces.' },

    // Kottu & Noodles
    { name: 'Vegetable Kottu', price: 950, categoryId: kottuNoodles.id, stockQuantity: 30, image: '🍲', description: 'Chopped flatbread stir-fried with vegetables and authentic spices.' },
    { name: 'Egg Kottu', price: 1100, categoryId: kottuNoodles.id, stockQuantity: 30, image: '🍲', description: 'Traditional kottu flatbread chopped and tossed with eggs and fresh veggies.' },
    { name: 'Chicken Kottu', price: 1300, categoryId: kottuNoodles.id, stockQuantity: 40, image: '🍲', description: 'Sri Lanka\'s favorite street food: chopped flatbread with tender chicken and gravy.' },
    { name: 'Cheese Chicken Kottu', price: 1850, categoryId: kottuNoodles.id, stockQuantity: 20, image: '🍲', description: 'Indulgent chicken kottu mixed with creamy melted cheese.' },
    { name: 'Seafood Kottu', price: 2000, categoryId: kottuNoodles.id, stockQuantity: 15, image: '🍲', description: 'Tempting kottu flatbread loaded with mixed seafood and rich gravy.' },
    { name: 'Chicken Noodles', price: 1200, categoryId: kottuNoodles.id, stockQuantity: 25, image: '🍜', description: 'Wok-tossed noodles with chicken strips and crisp garden vegetables.' },
    { name: 'Seafood Noodles', price: 1500, categoryId: kottuNoodles.id, stockQuantity: 20, image: '🍜', description: 'Delicious wok-fried noodles tossed with fresh prawns, cuttlefish, and veggies.' },

    // Fast Food
    { name: 'Chicken Burger', price: 375, categoryId: fastFood.id, stockQuantity: 35, image: '🍔', description: 'Juicy chicken patty in a toasted sesame bun with lettuce and mayo.' },
    { name: 'Cheese Burger', price: 450, categoryId: fastFood.id, stockQuantity: 30, image: '🍔', description: 'Classic burger with a beef or chicken patty and melted cheese slice.' },
    { name: 'Hot Dog', price: 240, categoryId: fastFood.id, stockQuantity: 40, image: '🌭', description: 'Warm hot dog sausage nestled in a soft bun with ketchup and mustard.' },
    { name: 'French Fries', price: 500, categoryId: fastFood.id, stockQuantity: 50, image: '🍟', description: 'Golden, crispy potato fries seasoned lightly with salt.' },
    { name: 'Fried Chicken', price: 375, categoryId: fastFood.id, stockQuantity: 40, image: '🍗', description: 'Crispy, golden-brown deep fried chicken piece.' },
    { name: 'Shawarma', price: 700, categoryId: fastFood.id, stockQuantity: 25, image: '🌯', description: 'Tender grilled meat wrapped in soft flatbread with garlic sauce.' },

    // Breakfast
    { name: 'Plain Hoppers', price: 115, categoryId: breakfast.id, stockQuantity: 100, image: '🍳', description: 'Traditional crispy-edged rice flour bowl crepes.' },
    { name: 'Egg Hoppers', price: 225, categoryId: breakfast.id, stockQuantity: 50, image: '🍳', description: 'Crispy hopper crepe with a soft-cooked egg in the center.' },
    { name: 'String Hoppers (set)', price: 950, categoryId: breakfast.id, stockQuantity: 30, image: '🥞', description: 'Steamed rice flour noodles served in a set with dhal and sambol.' },
    { name: 'Kiri Bath', price: 185, categoryId: breakfast.id, stockQuantity: 40, image: '🍚', description: 'Creamy traditional milk rice cooked with thick coconut milk.' },
    { name: 'Pol Roti', price: 115, categoryId: breakfast.id, stockQuantity: 60, image: '🫓', description: 'Rustic flatbread made with fresh grated coconut and wheat flour.' },
    { name: 'Pittu', price: 300, categoryId: breakfast.id, stockQuantity: 30, image: '🥞', description: 'Steamed cylinders of ground rice layered with grated coconut.' },

    // Desserts
    { name: 'Watalappan', price: 300, categoryId: desserts.id, stockQuantity: 40, image: '🍮', description: 'Rich, spiced coconut custard sweetened with dark jaggery.' },
    { name: 'Jelly Cup', price: 225, categoryId: desserts.id, stockQuantity: 40, image: '🍮', description: 'Sweet and refreshing chilled fruit gelatin dessert.' },
    { name: 'Ice Cream', price: 400, categoryId: desserts.id, stockQuantity: 50, image: '🍨', description: 'Delicious scoops of vanilla, chocolate, or strawberry ice cream.' },
    { name: 'Chocolate Cake Slice', price: 500, categoryId: desserts.id, stockQuantity: 20, image: '🍫', description: 'Decadent slice of chocolate cake topped with rich ganache.' },
    { name: 'Fruit Salad', price: 375, categoryId: desserts.id, stockQuantity: 30, image: '🍧', description: 'Chilled mixture of freshly cut tropical seasonal fruits.' },

    // Beverages
    { name: 'Plain Tea', price: 115, categoryId: beverages.id, stockQuantity: 150, image: '☕', description: 'Freshly brewed hot Ceylon black tea.' },
    { name: 'Milk Tea', price: 160, categoryId: beverages.id, stockQuantity: 120, image: '☕', description: 'Warm, sweet Ceylon tea brewed with creamy milk.' },
    { name: 'Coffee', price: 225, categoryId: beverages.id, stockQuantity: 100, image: '☕', description: 'Hot, aromatic cup of fresh black or white coffee.' },
    { name: 'Fresh Juice', price: 425, categoryId: beverages.id, stockQuantity: 80, image: '🥤', description: 'Chilled juice freshly squeezed from tropical fruits.' },
    { name: 'Milkshake', price: 600, categoryId: beverages.id, stockQuantity: 60, image: '🥤', description: 'Creamy, rich milkshake blended with sweet ice cream.' },
    { name: 'Faluda', price: 700, categoryId: beverages.id, stockQuantity: 50, image: '🥤', description: 'Classic rose-syrup sweet milk drink with basil seeds and ice cream.' },

    // Seafood / Main Dishes
    { name: 'Devilled Chicken', price: 1350, categoryId: seafoodMain.id, stockQuantity: 20, image: '🍗', description: 'Spicy, sweet and sour devilled chicken tossed with onions and peppers.' },
    { name: 'Devilled Fish', price: 1500, categoryId: seafoodMain.id, stockQuantity: 15, image: '🐟', description: 'Tender fish chunks wok-fried with fiery spices, capsicums, and onions.' },
    { name: 'Fried Fish', price: 1150, categoryId: seafoodMain.id, stockQuantity: 15, image: '🐟', description: 'Crisp, golden shallow fried fish marinated with local spices.' },
    { name: 'Seafood Platter', price: 3250, categoryId: seafoodMain.id, stockQuantity: 10, image: '🍤', description: 'Premium platter featuring grilled and fried prawns, cuttlefish, and fish.' }
  ];

  for (const product of productsData) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
