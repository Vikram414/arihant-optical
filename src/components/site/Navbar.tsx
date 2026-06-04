import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { motion } from "framer-motion";

export function Navbar() {
  const count = useCart((s) => s.items.reduce((a, i) => a + i.qty, 0));
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 inset-x-4 z-50 max-w-7xl mx-auto"
    >
      <nav className="glass rounded-2xl px-6 py-3 flex items-center justify-between shadow-soft">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-serif font-semibold tracking-tight text-coffee">Arihant</span>
          <span className="text-xs uppercase tracking-[0.3em] text-bronze mt-1">Optical</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link to="/shop" className="hover:text-coffee transition">Shop</Link>
          <Link to="/shop" search={{ category: "Sunglasses" } as never} className="hover:text-coffee transition">Sunglasses</Link>
          <Link to="/shop" search={{ category: "Eyeglasses" } as never} className="hover:text-coffee transition">Eyeglasses</Link>
          <Link to="/book" className="hover:text-coffee transition">Eye Test</Link>
          <Link to="/about" className="hover:text-coffee transition">About</Link>
        </div>
        <div className="flex items-center gap-3 text-foreground/80">
          <button className="p-2 hover:text-coffee transition hidden sm:block" aria-label="Search"><Search className="w-5 h-5" /></button>
          <Link to="/account" className="p-2 hover:text-coffee transition hidden sm:block"><User className="w-5 h-5" /></Link>
          <Link to="/wishlist" className="p-2 hover:text-coffee transition"><Heart className="w-5 h-5" /></Link>
          <Link to="/cart" className="p-2 hover:text-coffee transition relative">
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">{count}</span>
            )}
          </Link>
          <button className="p-2 md:hidden" aria-label="Menu"><Menu className="w-5 h-5" /></button>
        </div>
      </nav>
    </motion.header>
  );
}
