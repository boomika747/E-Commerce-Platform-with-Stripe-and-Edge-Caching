import { PrismaClient } from '@prisma/client'
import { notFound } from 'next/navigation'
import AddToCartButton from './AddToCartButton'

const prisma = new PrismaClient()

export const revalidate = 60

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id }
  })

  if (!product) notFound()

  return (
    <main className="p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.image,
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "USD"
            }
          })
        }}
      />
      <h1 className="text-3xl font-bold" data-testid="product-title">{product.name}</h1>
      <img src={product.image} alt={product.name} className="w-96 h-96 object-cover my-4" />
      <p className="text-xl font-bold" data-testid="product-price">${product.price.toFixed(2)}</p>
      <p className="my-4">{product.description}</p>
      <AddToCartButton product={product} />
    </main>
  )
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany()
  return products.map(product => ({
    id: product.id
  }))
}
