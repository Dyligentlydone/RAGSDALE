"use client";

import { useState } from "react";
import products from "../../data/products.json";

export default function QuotePage() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("Submitting...");

    const formData = new FormData(event.target);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("Request sent! We’ll reply shortly.");
      event.target.reset();
    } catch (error) {
      setStatus(error.message || "Failed to send request.");
    }
  };

  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <h1 className="section-title">Request a Quote</h1>
        <p className="section-subtitle">
          Share your project details and upload your files. We’ll respond by
          email with pricing and next steps.
        </p>
        <form className="form" onSubmit={handleSubmit}>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
            <input name="name" placeholder="Full Name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="phone" placeholder="Phone" />
            <input name="company" placeholder="Company" />
          </div>
          <select name="product" defaultValue="" required>
            <option value="" disabled>
              Select a product
            </option>
            {products.map((product) => (
              <option key={product.handle} value={product.title}>
                {product.title}
              </option>
            ))}
            <option value="Custom">Custom / Not Listed</option>
          </select>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
            <input name="quantity" placeholder="Quantity" />
            <input name="size" placeholder="Size / Dimensions" />
            <input name="deadline" placeholder="Desired Deadline" />
            <input name="finish" placeholder="Finish / Paper" />
          </div>
          <textarea name="message" placeholder="Tell us about your project" />
          <input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.zip,.ai,.psd" />
          <div className="notice">
            Uploads are stored securely and shared via a download link. If you
            have very large files, mention it in the notes and we’ll follow up
            with a custom upload link.
          </div>
          <button className="button primary" type="submit">
            Send Request
          </button>
          {status && <p>{status}</p>}
        </form>
      </div>
    </main>
  );
}
