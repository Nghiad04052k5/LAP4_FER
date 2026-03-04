import Link from "next/link";
import ProductCard from "../components/productsCard";
import { products } from "../data/products";
import CartIcon from "../components/CarIcon";

export default function HomePage() {
  return (
    <div className="p-6">

      <div className="flex justify-between items-center">
        <h1
          className="text-9xl font-extrabold text-blue-600"
          style={{
            marginLeft: "41px",
            fontSize: "45px",
            marginTop: "6px",
          }}
        >
          Shoe Store
        </h1>

        <div
          className="flex items-center gap-4 mt-16"
          style={{
            marginRight: "20px",
            marginTop: "-18px",
          }}
        >
          <div style={{ marginLeft: "900px" }}>
            <Link href="/cart">
              <CartIcon />
            </Link>
          </div>

          <Link
            href="/login"
            style={{
              color: "white",
              border: "2px solid black",
              backgroundColor: "black",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "18px",
              textDecoration: "none",
              display: "inline-block",
              marginRight: "16px",
            }}
          >
            Login
          </Link>

          <Link
            href="/register"
            style={{
              color: "white",
              border: "2px solid black",
              backgroundColor: "black",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "18px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Register
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="col-span-4 p-3"
            style={{ marginLeft: "5px", borderRadius: "3%" }}
          >
            <ProductCard
              id={product.id}
              name={product.name}
              image={product.image}
              description={product.description}
              price={product.price}
              showCartActions={true}
            />
          </div>
        ))}
      </div>

    </div>
  );
}