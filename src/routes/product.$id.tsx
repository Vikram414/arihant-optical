import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star, Shield, Truck, RotateCcw, Sparkles } from "lucide-react";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { ProductCard } from "@/components/site/ProductCard";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name} — Arihant Optical` },
      { name: "description", content: loaderData?.product.description },
    ],
  }),
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto text-center py-32">
      <h1 className="font-serif text-4xl">Frame not found</h1>
      <Link to="/shop" className="mt-6 inline-block text-gold underline">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, toggleWish, wishlist } = useCart();
  const wished = wishlist.includes(product.id);
  const [activeImg, setActiveImg] = useState(0);
  const gallery = [product.image, product.image, product.image];
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <nav className="text-xs text-muted-foreground mb-8">
        <Link to="/" className="hover:text-coffee">Home</Link> / <Link to="/shop" className="hover:text-coffee">Shop</Link> / <span className="text-coffee">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <motion.div
            key={activeImg}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-3xl overflow-hidden gradient-cream shadow-soft group"
          >
            <img src={gallery[activeImg]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </motion.div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {gallery.map((g, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`aspect-square rounded-2xl overflow-hidden border-2 transition ${activeImg === i ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={g} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-bronze">{product.brand} · {product.shape}</div>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl text-foreground">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-gold text-gold" /> {product.rating}
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-serif text-coffee">₹{product.price.toLocaleString()}</span>
            <span className="text-lg line-through text-muted-foreground">₹{product.mrp.toLocaleString()}</span>
            <span className="text-xs gradient-gold text-white px-3 py-1 rounded-full">SAVE ₹{(product.mrp - product.price).toLocaleString()}</span>
          </div>

          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8 glass rounded-2xl p-5 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="text-sm text-coffee">
              <strong className="font-medium">Virtual Try-On</strong> available. Upload a selfie to preview.
            </div>
            <button className="ml-auto text-xs gradient-gold text-white px-4 py-2 rounded-full">Try On</button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => add(product)} className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 gradient-gold text-white rounded-full py-4 font-medium shadow-soft hover:shadow-luxe transition">
              <ShoppingBag className="w-4 h-4" /> Add to Bag
            </button>
            <Link to="/checkout" className="flex-1 min-w-[200px] inline-flex items-center justify-center bg-coffee text-white rounded-full py-4 font-medium hover:opacity-90 transition">
              Buy Now
            </Link>
            <button onClick={() => toggleWish(product.id)} className="w-14 h-14 rounded-full glass flex items-center justify-center hover:scale-105 transition">
              <Heart className={`w-5 h-5 ${wished ? "fill-gold text-gold" : "text-coffee"}`} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 text-xs">
            {[
              { Icon: Truck, t: "Free Shipping" },
              { Icon: RotateCcw, t: "14-Day Returns" },
              { Icon: Shield, t: "2-Year Warranty" },
            ].map(({ Icon, t }) => (
              <div key={t} className="glass rounded-2xl p-4 flex items-center gap-2 text-coffee">
                <Icon className="w-4 h-4 text-gold" /> {t}
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h3 className="font-serif text-xl text-coffee mb-4">Specifications</h3>
            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              {[
                ["Brand", product.brand],
                ["Shape", product.shape],
                ["Frame Material", "Italian Acetate"],
                ["Lens", "Polarized UV400"],
                ["Origin", "Cadore, Italy"],
                ["Warranty", "2 Years"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-border/60 pb-2">
                  <dt className="text-muted-foreground">{k}</dt><dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mt-24">
        <h2 className="font-serif text-3xl text-foreground mb-8">You may also love</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
