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
  const bread = await prisma.category.create({ data: { name: 'Bread' } });
  const cakes = await prisma.category.create({ data: { name: 'Cakes' } });
  const pastries = await prisma.category.create({ data: { name: 'Pastries' } });
  const drinks = await prisma.category.create({ data: { name: 'Drinks' } });

  // Create Products
  const productsData = [
    { name: 'Sourdough Bread', price: 5.50, categoryId: bread.id, stockQuantity: 50 },
    { name: 'Baguette', price: 2.50, categoryId: bread.id, stockQuantity: 40 },
    { name: 'Chocolate Cake', price: 25.00, categoryId: cakes.id, stockQuantity: 10 },
    { name: 'Red Velvet Cake', price: 28.00, categoryId: cakes.id, stockQuantity: 8 },
    { name: 'Croissant', price: 3.25, categoryId: pastries.id, stockQuantity: 60 },
    { name: 'Fruit Tart', price: 4.95, categoryId: pastries.id, stockQuantity: 25 },
    { name: 'Iced Latte', price: 4.50, categoryId: drinks.id, stockQuantity: 100 },
    { name: 'Americano', price: 3.50, categoryId: drinks.id, stockQuantity: 100 },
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
