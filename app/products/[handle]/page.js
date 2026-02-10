import Link from "next/link";
import Image from "next/image";
import products from "../../../data/products.json";

export async function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export default function ProductDetail({ params }) {
  const product = products.find((item) => item.handle === params.handle);

  if (!product) {
    return (
      <main className="section">
        <div className="container">
          <h1 className="section-title">Product not found</h1>
          <Link href="/products">Back to products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="container" style={{ display: "grid", gap: 32 }}>
        <Link href="/products">← Back to all products</Link>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <div className="card">
            {product.localImage && (
              <Image
                src={product.localImage}
                alt={product.title}
                width={520}
                height={520}
                style={{ width: "100%", height: "auto" }}
              />
            )}
          </div>
          <div>
            <h1 className="section-title" style={{ marginBottom: 16 }}>
              {product.title}
            </h1>
            <div
              style={{ color: "#555", lineHeight: 1.6, marginBottom: 24 }}
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
            <Link className="button primary" href="/quote">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
