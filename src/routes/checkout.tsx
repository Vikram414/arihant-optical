import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, CreditCard, Smartphone, Wallet } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Arihant Optical" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [step, setStep] = useState<"address" | "pay" | "done">("address");
  const [method, setMethod] = useState<"card" | "upi" | "wallet">("upi");
  const subtotal = total();
  const grand = subtotal + (subtotal > 5000 ? 0 : 199) + Math.round(subtotal * 0.18);

  if (step === "done") {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.7 }}>
          <CheckCircle2 className="w-20 h-20 mx-auto text-gold" />
        </motion.div>
        <h1 className="mt-6 font-serif text-4xl">Order confirmed</h1>
        <p className="mt-3 text-muted-foreground">Order #ARH-{Math.floor(Math.random() * 99999)} · A confirmation has been sent to your email.</p>
        <Link to="/" className="mt-8 inline-block gradient-gold text-white rounded-full px-7 py-3.5 text-sm font-medium">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">Secure Checkout</div>
        <h1 className="mt-3 font-serif text-5xl">Almost yours</h1>
      </div>

      <div className="flex justify-center gap-2 mb-10 text-xs">
        {["address", "pay"].map((s, i) => (
          <div key={s} className={`flex items-center gap-2 px-4 py-2 rounded-full ${step === s ? "gradient-gold text-white" : "glass text-coffee"}`}>
            <span>{i + 1}.</span> {s === "address" ? "Address" : "Payment"}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <AnimatePresence mode="wait">
          {step === "address" && (
            <motion.form
              key="address"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              onSubmit={(e) => { e.preventDefault(); setStep("pay"); }}
              className="glass rounded-3xl p-8 space-y-4"
            >
              <h2 className="font-serif text-2xl text-coffee mb-2">Shipping address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name" />
                <Field label="Mobile" type="tel" />
                <Field label="Email" type="email" className="sm:col-span-2" />
                <Field label="Address line 1" className="sm:col-span-2" />
                <Field label="City" />
                <Field label="Pincode" />
                <Field label="State" />
                <Field label="GSTIN (optional)" />
              </div>
              <button className="mt-4 gradient-gold text-white rounded-full px-7 py-3.5 text-sm font-medium">Continue to payment</button>
            </motion.form>
          )}

          {step === "pay" && (
            <motion.div
              key="pay"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass rounded-3xl p-8"
            >
              <h2 className="font-serif text-2xl text-coffee mb-6">Payment method</h2>
              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                {[
                  { id: "upi" as const, Icon: Smartphone, label: "UPI" },
                  { id: "card" as const, Icon: CreditCard, label: "Card" },
                  { id: "wallet" as const, Icon: Wallet, label: "Wallet" },
                ].map(({ id, Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => setMethod(id)}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition ${method === id ? "border-gold bg-white/70" : "border-transparent bg-white/40"}`}
                  >
                    <Icon className="w-5 h-5 text-coffee" />
                    <span className="text-sm">{label}</span>
                  </button>
                ))}
              </div>
              {method === "upi" && <Field label="UPI ID (e.g. name@bank)" />}
              {method === "card" && (
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Card number" className="col-span-2" />
                  <Field label="Expiry" />
                  <Field label="CVV" />
                </div>
              )}
              {method === "wallet" && <div className="text-sm text-muted-foreground">Paytm · PhonePe · Amazon Pay</div>}
              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-6 h-6 rounded-full bg-coffee text-white flex items-center justify-center text-[10px]">R</div>
                Secured by Razorpay (demo)
              </div>
              <button onClick={() => { clear(); setStep("done"); }} className="mt-6 w-full gradient-gold text-white rounded-full py-4 font-medium">Pay ₹{grand.toLocaleString()}</button>
            </motion.div>
          )}
        </AnimatePresence>

        <aside className="glass rounded-3xl p-7 h-fit">
          <h3 className="font-serif text-xl text-coffee mb-4">Your order</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((i) => (
              <div key={i.product.id} className="flex gap-3 items-center">
                <img src={i.product.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{i.product.name}</div>
                  <div className="text-xs text-muted-foreground">Qty {i.qty}</div>
                </div>
                <div className="text-sm">₹{(i.product.price * i.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-border flex justify-between font-serif text-lg text-coffee">
            <span>Total</span><span>₹{grand.toLocaleString()}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, type = "text", className = "" }: { label: string; type?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs uppercase tracking-wider text-bronze">{label}</span>
      <input type={type} required className="mt-1.5 w-full bg-white/60 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
    </label>
  );
}
