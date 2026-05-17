import { NextResponse } from 'next/server'

let cart: any[] = []

export async function GET() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return NextResponse.json({ items: cart, total })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { productId, name, price, quantity } = body
  
  const existingItem = cart.find(item => item.productId === productId)
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ productId, name, price, quantity })
  }

  return NextResponse.json({ success: true })
}
