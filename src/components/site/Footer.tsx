import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 bg-cream/60 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-2xl font-serif text-coffee">Arihant Optical</h3>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Luxury eyewear crafted for elegance, comfort, and clarity. Trusted since 1987.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="#"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-gold transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-gold transition"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-gold transition"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-bronze mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li>
              <Link to="/shop">Eyeglasses</Link>
            </li>
            <li>
              <Link to="/shop">Sunglasses</Link>
            </li>
            <li>
              <Link to="/shop">Computer Glasses</Link>
            </li>
            <li>
              <Link to="/shop">Contact Lenses</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-bronze mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-foreground/75">
            <li className="flex gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-gold" /> Address: 4168/1, Navi Peth, Pandharpur
              - 413304 (Opposite Old Urban Bank, Bus Stop)
            </li>
            <li className="flex gap-2">
              <Phone className="w-4 h-4 mt-0.5 text-gold" /> +91 8432225377
            </li>
            <li className="flex gap-2">
              <Mail className="w-4 h-4 mt-0.5 text-gold" /> hello@arihantoptical.com
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-bronze mb-4">Newsletter</h4>
          <p className="text-sm text-muted-foreground mb-3">Quiet drops. First access.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/70 backdrop-blur border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
            <button className="gradient-gold text-white px-4 rounded-full text-sm font-medium hover:opacity-90 transition">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Arihant Optical. All rights reserved.
      </div>
    </footer>
  );
}
