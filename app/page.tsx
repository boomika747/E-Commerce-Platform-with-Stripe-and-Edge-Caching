import Link from 'next/link'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function ProductsPage() {
  const products = await prisma.product.findMany()

  return (
    <main className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(product => (
        <div key={product.id} className="border p-4 rounded" data-testid={`product-card-${product.id}`}>
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-2" />
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-gray-600">${product.price.toFixed(2)}</p>
          <Link href={`/products/${product.id}`} className="mt-2 block text-blue-500">
            View Details
          </Link>
        </div>
      ))}
    </main>
  )
}
