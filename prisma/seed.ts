import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.user.upsert({
    where: { email: 'test.user@example.com' },
    update: {},
    create: {
      email: 'test.user@example.com',
      password: 'Password123!',
    },
  })

  // Create products
  const products = []
  for (let i = 1; i <= 20; i++) {
    products.push({
      name: `Product ${i}`,
      description: `Description for Product ${i}`,
      price: i * 10.99,
      stock: 100,
      image: `https://via.placeholder.com/300?text=Product+${i}`,
    })
  }

  for (const product of products) {
    await prisma.product.create({
      data: product
    })
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
