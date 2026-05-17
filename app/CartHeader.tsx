'use client'
import { useEffect, useState } from 'react'

export default function CartHeader() {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    const handleCartUpdate = () => {
      fetch('/api/cart').then(res => res.json()).then(data => {
        setCount(data.items.reduce((sum: number, i: any) => sum + i.quantity, 0))
      })
    }
    handleCartUpdate()
    window.addEventListener('cart-updated', handleCartUpdate)
    return () => window.removeEventListener('cart-updated', handleCartUpdate)
  }, [])

  return (
    <header className="p-4 border-b flex justify-between">
      <h1 className="text-xl font-bold">Store</h1>
      <div>Cart <span data-testid="cart-item-count">{count}</span></div>
    </header>
  )
}
