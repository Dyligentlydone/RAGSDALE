import Link from "next/link";
import Image from "next/image";
import products from "../data/products.json";

export default function Home() {
  const featured = products.slice(0, 6);

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="tag">Your Local Print & Design Center</span>
            <h1>Premium print, design, and signage—crafted by hand.</h1>
            <p>
              From business cards to banners and wide-format signage, we deliver
              refined quality with local care. Tell us what you need and we’ll
              bring it to life.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link className="button primary" href="/quote">
                Request a Quote
              </Link>
              <Link className="button secondary" href="/products">
                Browse Products
              </Link>
            </div>
          </div>
          <div className="card">
            <Image
              src="/products/banners.png"
              alt="Print samples"
              width={520}
              height={520}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Ragsdale Design</h2>
          <p className="section-subtitle">
            We believe pristine quality matters. Every job is reviewed, refined,
            and finished by hand—right here in Michigan.
          </p>
          <div className="feature-list">
            <div className="feature">
              <h3>Refined by Hand</h3>
              <p>Every order is inspected for color, detail, and finish.</p>
            </div>
            <div className="feature">
              <h3>Locally Rooted</h3>
              <p>Designed and produced by people who care about your brand.</p>
            </div>
            <div className="feature">
              <h3>Thoughtful Creation</h3>
              <p>From file to finish, we guide you to the best result.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--muted)" }}>
        <div className="container">
          <h2 className="section-title">Popular Products</h2>
          <p className="section-subtitle">
            Explore our most requested print items. Need something custom?
            Submit a quote request and we’ll take care of it.
          </p>
          <div className="grid">
            {featured.map((product) => (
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
                  Click to learn more and request a quote.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container hero-grid">
          <div>
            <h2 className="section-title">Ready to print?</h2>
            <p className="section-subtitle">
              Share your specs, upload your files, and we’ll send a detailed
              quote fast. Large files are supported with secure upload links.
            </p>
            <Link className="button primary" href="/quote">
              Start a Quote Request
            </Link>
          </div>
          <div className="notice">
            <strong>Fast turnaround.</strong> Most quotes are delivered within 1
            business day. Rush options available.
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--muted)" }}>
        <div className="container">
          <h2 className="section-title">Visit Us</h2>
          <p className="section-subtitle">
            Stop by or give us a call. We’re happy to help with any print
            project.
          </p>
          <iframe
            className="map-embed"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5814.638216654143!2d-85.5560469!3d43.1315639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8818ff0773a8a4f1%3A0x9fe415223f80dc7b!2s509%20Wolverine%20St%2C%20Rockford%2C%20MI%2049341!5e0!3m2!1sen!2sus!4v1699163450000!5m2!1sen!2sus"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
