import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Truck, Eye } from "lucide-react";
import heroImg from "@/assets/hero-model.jpg";
import catEye from "@/assets/category-eyeglasses.jpg";
import catSun from "@/assets/category-sunglasses.jpg";
import catComp from "@/assets/category-computer.jpg";
import { products, brands } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arihant Optical — Luxury Vision for Modern Lifestyle" },
      { name: "description", content: "Discover premium eyewear from RayBan, Oakley, Vogue & more. Hand-crafted frames, polarized lenses, book an eye test online." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative max-w-7xl mx-auto px-6 pt-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-bronze">
              <Sparkles className="w-3.5 h-3.5" /> New Atelier Collection · SS26
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-foreground">
              Luxury Vision for <span className="text-gradient-gold italic">Modern</span> Lifestyle.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Premium eyewear crafted for elegance, comfort, and clarity. Hand-finished in Italian acetate and titanium, delivered to your door.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop" className="group inline-flex items-center gap-2 gradient-gold text-white rounded-full px-7 py-3.5 text-sm font-medium shadow-soft hover:shadow-luxe transition">
                Shop Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>
              <Link to="/book" className="inline-flex items-center gap-2 glass rounded-full px-7 py-3.5 text-sm font-medium text-coffee hover:bg-white/80 transition">
                <Eye className="w-4 h-4" /> Book Eye Test
              </Link>
            </div>
            <div className="mt-12 flex gap-8 text-xs text-muted-foreground">
              <div><div className="text-2xl font-serif text-coffee">37+</div>Years of craft</div>
              <div><div className="text-2xl font-serif text-coffee">120K</div>Happy clients</div>
              <div><div className="text-2xl font-serif text-coffee">4.9★</div>Customer rating</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-luxe">
              <img src={heroImg} alt="Model wearing luxury eyewear" width={1080} height={1350} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee/20 via-transparent to-transparent" />
            </div>
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-soft hidden md:block"
            >
              <div className="text-xs uppercase tracking-wider text-bronze">Bestseller</div>
              <div className="font-serif text-coffee mt-1">Aurum Aviator</div>
              <div className="text-xs text-muted-foreground mt-1">₹8,499 · 4.8★</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-16 glass rounded-2xl p-4 shadow-soft hidden md:block"
            >
              <div className="flex items-center gap-2 text-xs text-coffee"><ShieldCheck className="w-4 h-4 text-gold" /> 2-Year Warranty</div>
              <div className="flex items-center gap-2 text-xs text-coffee mt-1.5"><Truck className="w-4 h-4 text-gold" /> Free India Shipping</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader eyebrow="Collections" title="Curated for every gaze" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { name: "Eyeglasses", img: catEye, count: 240 },
            { name: "Sunglasses", img: catSun, count: 180 },
            { name: "Computer Glasses", img: catComp, count: 64 },
          ].map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link to="/shop" className="group block relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft">
                <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/70 via-coffee/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-xs uppercase tracking-[0.3em] opacity-80">{c.count} styles</div>
                  <h3 className="font-serif text-3xl mt-2">{c.name}</h3>
                  <div className="mt-3 inline-flex items-center gap-2 text-sm opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 duration-500">
                    Explore <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeader eyebrow="Featured" title="This season's favourites" />
          <Link to="/shop" className="text-sm font-medium text-coffee hover:text-gold inline-flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* BRANDS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="glass rounded-3xl px-10 py-12">
          <div className="text-center mb-8 text-xs uppercase tracking-[0.3em] text-bronze">Houses we curate</div>
          <div className="flex flex-wrap items-center justify-around gap-10 opacity-70">
            {brands.map((b) => (
              <motion.span
                key={b}
                whileHover={{ scale: 1.08 }}
                className="font-serif text-2xl md:text-3xl text-coffee tracking-wide"
              >
                {b}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* EYE TEST CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative rounded-[2.5rem] overflow-hidden gradient-cream p-12 md:p-20 shadow-soft">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-bronze">Complimentary</span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground leading-tight">
                Book a private<br />eye consultation.
              </h2>
              <p className="mt-5 text-muted-foreground max-w-md">
                30-minute appointment with our certified optometrists. In-store or at-home, complimentary with any purchase.
              </p>
              <Link to="/book" className="mt-8 inline-flex items-center gap-2 gradient-gold text-white rounded-full px-7 py-3.5 text-sm font-medium shadow-soft">
                Reserve a slot <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { t: "Digital Refraction", d: "Precision lens fitting" },
                { t: "Retinal Imaging", d: "Health screening" },
                { t: "Frame Styling", d: "Personal stylist" },
                { t: "At-Home Service", d: "On request" },
              ].map((f) => (
                <div key={f.t} className="glass rounded-2xl p-5">
                  <div className="font-serif text-coffee">{f.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader eyebrow="In their words" title="Loved by discerning clients" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { n: "Ananya Mehta", r: "The Aurum Aviators feel like jewellery. Worth every rupee.", role: "Creative Director" },
            { n: "Rohan Iyer", r: "From booking to delivery, an experience that rivals Apple's.", role: "Architect" },
            { n: "Priya Nair", r: "My computer glasses changed how I work. Beautifully made.", role: "Founder, Studio Nair" },
          ].map((t, i) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-3xl p-8 shadow-soft"
            >
              <div className="text-gold text-lg">★★★★★</div>
              <p className="mt-4 font-serif text-xl text-foreground leading-relaxed">"{t.r}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-white font-serif">{t.n[0]}</div>
                <div>
                  <div className="text-sm font-medium text-coffee">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.3em] text-bronze">{eyebrow}</div>
      <h2 className="mt-3 font-serif text-4xl md:text-5xl text-foreground">{title}</h2>
    </div>
  );
}
