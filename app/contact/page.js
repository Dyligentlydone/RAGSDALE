export const metadata = {
  title: "Contact | Ragsdale Design",
};

export default function ContactPage() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">Contact Us</h1>
        <p className="section-subtitle">
          Have a question or need help with a print project? Reach out and we’ll
          respond quickly.
        </p>
        <div className="grid" style={{ alignItems: "start" }}>
          <div className="card">
            <h3>Ragsdale Design</h3>
            <p>509 Wolverine St, Rockford, MI 49341</p>
            <p>info@ragsdaledesign.com</p>
          </div>
          <div className="card">
            <iframe
              className="map-embed"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5814.638216654143!2d-85.5560469!3d43.1315639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8818ff0773a8a4f1%3A0x9fe415223f80dc7b!2s509%20Wolverine%20St%2C%20Rockford%2C%20MI%2049341!5e0!3m2!1sen!2sus!4v1699163450000!5m2!1sen!2sus"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
