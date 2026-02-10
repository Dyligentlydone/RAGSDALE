import Link from "next/link";
import Image from "next/image";
import products from "../../data/products.json";

export const metadata = {
  title: "Products | Ragsdale Design",
};

export default function ProductsPage() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">Products</h1>
        <p className="section-subtitle">
          Explore our most requested print products. Need something custom?
          Request a quote and we’ll build it.
        </p>
        <div className="grid">
          {products.map((product) => (
            <Link
              key={product.handle}
              href={`/products/${product.handle}`}
              className="card"
            >
              {product.localImage && (
                <Image
                  src={product.localImage}
                  alt={product.title}
                  width={320}
                  height={320}
                  style={{ width: "100%", height: "auto" }}
                />
              )}
              <h3 style={{ marginTop: 16 }}>{product.title}</h3>
              <p style={{ color: "#666", marginTop: 8 }}>
                View details & request a quote
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
