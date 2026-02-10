import { Geist } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ragsdale Design | Local Print & Design Center",
  description:
    "Ragsdale Design delivers premium print, signage, and design services with handcrafted quality and local care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geistSans.variable}>
        <header className="nav">
          <div className="container nav-inner">
            <Link href="/" className="nav-logo">
              <Image src="/logo.png" alt="Ragsdale Design" width={140} height={110} />
            </Link>
            <nav className="nav-links">
              <Link href="/products">Products</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <Link className="nav-cta" href="/quote">
              Request a Quote
            </Link>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container footer-grid">
            <div>
              <h3>Ragsdale Design</h3>
              <p>Local print & design center serving businesses across the mitten.</p>
            </div>
            <div>
              <h4>Contact</h4>
              <p>info@ragsdaledesign.com</p>
              <p>509 Wolverine St, Rockford, MI 49341</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <p><Link href="/products">Products</Link></p>
              <p><Link href="/quote">Request a Quote</Link></p>
              <p><Link href="/contact">Contact Us</Link></p>
            </div>
          </div>
          <div className="container" style={{ marginTop: 24 }}>
            <p>© 2026 RAGSDALE</p>
            <p>
              By: <a href="https://www.dyligent.solutions/">&#123;Dyligent&#125;</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
