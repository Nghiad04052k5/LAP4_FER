"use client"
import React from "react"
import { useCart } from "../../context/CarContext"

const CartPage = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart()

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div style={{ padding: "40px" }}>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "25px",
        }}
      >
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #ccc",
                paddingBottom: "15px",
                marginBottom: "20px",
              }}
            >
              <p style={{ fontWeight: "600", fontSize: "16px" }}>
                {item.name}
              </p>

              <p style={{ margin: "5px 0" }}>
                Giá: {item.price.toLocaleString()} VND
              </p>

              {/* Số lượng */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  margin: "10px 0",
                }}
              >
                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
              </div>

              {/* Thành tiền */}
              <p style={{ fontWeight: "bold" }}>
                Thành tiền:{" "}
                {(item.price * item.quantity).toLocaleString()} VND
              </p>

              {/* Xóa */}
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  marginTop: "8px",
                  color: "red",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div
            style={{
              textAlign: "right",
              fontSize: "18px",
              fontWeight: "bold",
              marginTop: "20px",
            }}
          >
            Total: {totalPrice.toLocaleString()} VND
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage