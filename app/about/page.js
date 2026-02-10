export const metadata = {
  title: "About | Ragsdale Design",
};

export default function AboutPage() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">About Ragsdale Design</h1>
        <p className="section-subtitle">
          We’re a locally rooted print and design shop focused on premium quality
          and thoughtful service. Every project is refined by hand so your brand
          looks its best.
        </p>
        <div className="grid">
          <div className="card">
            <h3>Craftsmanship First</h3>
            <p>
              We inspect every order for color accuracy, finishing, and clarity
              before it leaves our shop.
            </p>
          </div>
          <div className="card">
            <h3>Custom Design Support</h3>
            <p>
              Need help? We’ll guide layout, paper selection, and finishing so
              your final piece looks polished and professional.
            </p>
          </div>
          <div className="card">
            <h3>Local & Responsive</h3>
            <p>
              You’re never just an order number. We work with you directly to
              deliver on timelines and expectations.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
