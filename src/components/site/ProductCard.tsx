import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-store";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add, toggleWish, wishlist } = useCart();
  const wished = wishlist.includes(product.id);
  const off = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
      className="group relative"
    >
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="relative aspect-square rounded-3xl overflow-hidden gradient-cream shadow-soft">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <button
            onClick={(e) => { e.preventDefault(); toggleWish(product.id); }}
            className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition"
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${wished ? "fill-gold text-gold" : "text-coffee"}`} />
          </button>
          {off > 0 && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider gradient-gold text-white">
              {off}% off
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); add(product); }}
            className="absolute bottom-4 left-4 right-4 glass-dark text-white rounded-full py-3 text-sm font-medium flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500"
          >
            <ShoppingBag className="w-4 h-4" /> Add to bag
          </button>
        </div>
        <div className="mt-4 px-1">
          <div className="flex items-center justify-between text-xs text-bronze uppercase tracking-wider">
            <span>{product.brand}</span>
            <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-gold text-gold" /> {product.rating}</span>
          </div>
          <h3 className="mt-1 text-lg font-serif text-foreground">{product.name}</h3>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-base font-semibold text-coffee">₹{product.price.toLocaleString()}</span>
            <span className="text-xs line-through text-muted-foreground">₹{product.mrp.toLocaleString()}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
