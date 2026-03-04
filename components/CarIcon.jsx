"use client";
import React from "react";
import { useCart } from "../context/CarContext";

export default function CartIcon() {
  const { cart } = useCart();

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="relative inline-block">
      <span className="text-2xl" style={{ fontSize: "500%" }}>🛒</span>

      {totalQuantity > 0 && (
        <span
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5"
        >
          {totalQuantity}
        </span>
      )}
    </div>
  );
}