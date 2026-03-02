import React from "react";
import { useCart } from "../context/CarContext";

// Kiểu dữ liệu cho item trong giỏ
type CartItemProps = {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

const CartItem: React.FC<CartItemProps> = ({ id, name, price, quantity, image }) => {
  const { updateQuantity, removeItem } = useCart();

  const handleIncrease = () => {
    updateQuantity(id, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      updateQuantity(id, quantity - 1);
    }
  };

  const handleRemove = () => {
    removeItem(id);
  };

  return (
    <div className="flex items-center justify-between border-b py-3">
      {/* Image (nếu có) */}
      {image && (
        <img
          src={image}
          alt={name}
          className="w-16 h-16 object-cover rounded mr-4"
        />
      )}

      {/* Name + Price */}
      <div className="flex-1">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-600">{price.toLocaleString()} VND</p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleDecrease}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          −
        </button>
        <span>{quantity}</span>
        <button
          onClick={handleIncrease}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          +
        </button>
      </div>

      {/* Subtotal */}
      <div className="w-24 text-right font-bold text-blue-600">
        {(price * quantity).toLocaleString()} VND
      </div>

      {/* Remove button */}
      <button
        onClick={handleRemove}
        className="ml-4 text-red-500 hover:text-red-700"
      >
        ❌
      </button>
    </div>
  );
};

export default CartItem;