export const metadata = {
  title: "Contact | Ragsdale Design",
};

"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(event.target);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("Message sent! We’ll reply soon.");
      event.target.reset();
    } catch (error) {
      setStatus(error.message || "Failed to send message.");
    }
  };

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
            <form className="form" onSubmit={handleSubmit}>
              <input name="name" placeholder="Full Name" required />
              <input name="email" type="email" placeholder="Email" required />
              <input name="phone" placeholder="Phone" />
              <textarea name="message" placeholder="How can we help?" required />
              <button className="button primary" type="submit">
                Send Message
              </button>
              {status && <p>{status}</p>}
            </form>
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
