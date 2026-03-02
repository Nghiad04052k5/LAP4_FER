import React from "react";
import Link from "next/link";
import CartIcon from "./CarIcon";

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-purple-600 text-white shadow-md">
      {/* Logo */}
      <div className="text-2xl font-bold">
        Shoe Store
      </div>

      {/* Login / Register */}
      <nav className="flex items-center space-x-6">
        <Link href="/login" className="hover:underline">
          Login
        </Link>
        <Link href="/register" className="hover:underline">
          Regis
        </Link>
        <Link href="/cart">
           shopping cart
        </Link>
      </nav>
    </header>
  );
};

export default Header;