import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products, brands, shapes, categories } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { SlidersHorizontal, Search } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Arihant Optical" },
      { name: "description", content: "Browse our luxury collection of eyeglasses, sunglasses and computer glasses." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [shape, setShape] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let r = products.filter((p) =>
      (!q || p.name.toLowerCase().includes(q.toLowerCase())) &&
      (!cat || p.category === cat) &&
      (!brand || p.brand === brand) &&
      (!shape || p.shape === shape) &&
      p.price <= maxPrice
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [q, cat, brand, shape, maxPrice, sort]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">The Collection</div>
        <h1 className="mt-3 font-serif text-5xl md:text-6xl text-foreground">Shop Eyewear</h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Curated frames from the world's most coveted houses.</p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-10">
        {/* Filters */}
        <aside className="glass rounded-3xl p-6 h-fit sticky top-28">
          <div className="flex items-center gap-2 mb-6 text-coffee">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-serif text-lg">Refine</span>
          </div>
          <div className="relative mb-6">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search frames" className="w-full bg-white/60 border border-border rounded-full pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
          </div>
          <FilterGroup label="Category" options={categories} value={cat} onChange={setCat} />
          <FilterGroup label="Brand" options={brands} value={brand} onChange={setBrand} />
          <FilterGroup label="Shape" options={shapes} value={shape} onChange={setShape} />
          <div className="mb-6">
            <div className="text-xs uppercase tracking-wider text-bronze mb-3">Max Price · ₹{maxPrice.toLocaleString()}</div>
            <input type="range" min={1000} max={20000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-gold" />
          </div>
          <button onClick={() => { setCat(null); setBrand(null); setShape(null); setMaxPrice(20000); setQ(""); }} className="text-xs text-bronze underline">Reset all</button>
        </aside>

        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="text-sm text-muted-foreground">{filtered.length} products</div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-white/60 border border-border rounded-full px-4 py-2 text-sm focus:outline-none">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          {filtered.length === 0 && <div className="text-center py-20 text-muted-foreground">No frames match your filters.</div>}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string | null; onChange: (v: string | null) => void }) {
  return (
    <div className="mb-6">
      <div className="text-xs uppercase tracking-wider text-bronze mb-3">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(value === o ? null : o)}
            className={`text-xs px-3 py-1.5 rounded-full border transition ${value === o ? "gradient-gold text-white border-transparent" : "bg-white/50 border-border text-foreground/75 hover:border-gold"}`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
