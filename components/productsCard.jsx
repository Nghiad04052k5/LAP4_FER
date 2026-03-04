"use client";

import { useState } from "react";
import { useCart } from "../context/CarContext";

export default function ProductCard({
  id,
  name,
  image,
  description,
  price,
  showCartActions = false,
}) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    // ✅ Truyền quantity đúng cách
    addToCart(
      { id, name, image, price },
      quantity
    );

    // (tuỳ chọn) reset về 1 sau khi thêm
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={image}
        alt={name}
        className="w-full max-w-[94%] mx-auto"
      />

      <h2 className="text-lg font-bold mt-3">{name}</h2>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
      <p className="text-blue-600 font-semibold mt-2">
        {price.toLocaleString()} VND
      </p>

      {showCartActions && (
        <div className="mt-4 flex flex-col items-center space-y-3">
          
          {/* Quantity */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() =>
                setQuantity((q) => Math.max(1, q - 1))
              }
              className="px-3 py-2 bg-gray-200 rounded"
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-2 bg-gray-200 rounded"
            >
              +
            </button>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
          >
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}