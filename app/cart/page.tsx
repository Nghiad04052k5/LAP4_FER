"use client"
import React from "react"
import { useCart } from "../../context/CarContext"

type CartItem = {
    id: string | number
    name: string
    price: number
    quantity: number
    image?: string
  }
  

const CartPage: React.FC = () => {
  const { cart } = useCart()

  // 👉 Tính tổng giá
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.quantity} x {item.price.toLocaleString()} VND
                </p>
              </div>
              <p className="text-blue-600 font-bold">
                {(item.price * item.quantity).toLocaleString()} VND
              </p>
            </div>
          ))}

          <div className="text-right font-bold text-lg mt-4">
            Total: {totalPrice.toLocaleString()} VND
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage