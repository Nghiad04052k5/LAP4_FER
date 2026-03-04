"use client";
import React from "react";
import Link from "next/link";
import CartIcon from "./CarIcon";

const Header = () => {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-purple-600 text-white shadow-md">
      
      {/* Logo */}
      <div className="text-2xl font-bold">
        Shoe Store
      </div>

      {/* Navigation */}
      <nav className="flex items-center space-x-6">
        <Link href="/login" className="hover:underline">
          Login
        </Link>

        <Link href="/register" className="hover:underline">
          Register
        </Link>

        <Link href="/cart" className="hover:underline">
          Shopping Cart
        </Link>

        {/* Cart Icon */}
        <CartIcon />
      </nav>
    </header>
  );
};

export default Header;