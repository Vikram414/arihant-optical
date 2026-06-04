import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Bag — Arihant Optical" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, total } = useCart();
  const subtotal = total();
  const shipping = subtotal > 5000 ? 0 : 199;
  const gst = Math.round(subtotal * 0.18);
  const grand = subtotal + shipping + gst;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <ShoppingBag className="w-12 h-12 mx-auto text-gold" />
        <h1 className="mt-6 font-serif text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-muted-foreground">Discover frames that feel made for you.</p>
        <Link to="/shop" className="mt-8 inline-block gradient-gold text-white rounded-full px-7 py-3.5 text-sm font-medium">Explore the collection</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">Shopping Bag</div>
        <h1 className="mt-3 font-serif text-5xl">Your selection</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((i) => (
              <motion.div
                key={i.product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass rounded-3xl p-5 flex gap-5 items-center"
              >
                <img src={i.product.image} alt={i.product.name} className="w-24 h-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-bronze">{i.product.brand}</div>
                  <h3 className="font-serif text-lg text-coffee">{i.product.name}</h3>
                  <div className="mt-1 text-sm text-muted-foreground">₹{i.product.price.toLocaleString()}</div>
                </div>
                <div className="flex items-center glass rounded-full">
                  <button onClick={() => setQty(i.product.id, i.qty - 1)} className="w-9 h-9 flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                  <span className="w-8 text-center text-sm">{i.qty}</span>
                  <button onClick={() => setQty(i.product.id, i.qty + 1)} className="w-9 h-9 flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
                </div>
                <button onClick={() => remove(i.product.id)} className="w-9 h-9 rounded-full hover:bg-white/50 flex items-center justify-center"><X className="w-4 h-4 text-coffee" /></button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <aside className="glass rounded-3xl p-7 h-fit sticky top-28">
          <h2 className="font-serif text-2xl text-coffee mb-6">Order summary</h2>
          <div className="space-y-3 text-sm">
            <Row label="Subtotal" value={`₹${subtotal.toLocaleString()}`} />
            <Row label="GST (18%)" value={`₹${gst.toLocaleString()}`} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : `₹${shipping}`} />
          </div>
          <div className="mt-5 pt-5 border-t border-border flex justify-between font-serif text-xl text-coffee">
            <span>Total</span><span>₹{grand.toLocaleString()}</span>
          </div>
          <div className="mt-5 flex gap-2">
            <input placeholder="Coupon code" className="flex-1 bg-white/60 border border-border rounded-full px-4 py-2 text-sm focus:outline-none" />
            <button className="px-4 py-2 text-sm bg-coffee text-white rounded-full">Apply</button>
          </div>
          <Link to="/checkout" className="mt-6 block text-center gradient-gold text-white rounded-full py-4 font-medium shadow-soft hover:shadow-luxe transition">
            Proceed to Checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-bronze">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="text-foreground">{value}</span></div>;
}
