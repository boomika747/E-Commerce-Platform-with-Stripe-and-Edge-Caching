'use client'

export default function AddToCartButton({ product }: { product: any }) {
  const addToCart = async () => {
    await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      })
    })
    window.dispatchEvent(new Event('cart-updated'))
  }

  return (
    <button data-testid="add-to-cart-button" onClick={addToCart} className="bg-blue-500 text-white px-4 py-2 rounded">
      Add to Cart
    </button>
  )
}
