import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Arihant Optical" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const wishlist = useCart((s) => s.wishlist);
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">Saved for later</div>
        <h1 className="mt-3 font-serif text-5xl">Your wishlist</h1>
      </div>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-12 h-12 mx-auto text-gold" />
          <p className="mt-4 text-muted-foreground">No favourites yet.</p>
          <Link to="/shop" className="mt-6 inline-block gradient-gold text-white rounded-full px-7 py-3.5 text-sm">Explore the collection</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
