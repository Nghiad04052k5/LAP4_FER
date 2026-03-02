import "./globals.css";
import { CartProvider } from "../context/CarContext";
import AuthProvider from "./providers/AuthProvider";

export const metadata = {
  title: "Shoe Store",
  description: "A simple shoe store built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}