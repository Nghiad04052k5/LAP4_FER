"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const router = useRouter();

  // Lấy session + bảo vệ route
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push("/login");
      } else {
        setUser(data.session.user);
      }
    });

    // Lấy cart từ localStorage
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!user) return;

    const { error } = await supabase.from("orders").insert([
      {
        user_id: user.id,
        total: total,
        items: cartItems,
        status: "pending",
      },
    ]);

    if (error) {
      alert("Order failed: " + error.message);
    } else {
      alert("Order placed successfully!");
      localStorage.removeItem("cart");
      router.push("/orders");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="mb-4">
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - {item.quantity} x ${item.price}
              </li>
            ))}
          </ul>

          <p className="font-bold mb-4">Total: ${total}</p>

          <button
            onClick={handleCheckout}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}