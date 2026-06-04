import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/book")({
  head: () => ({ meta: [{ title: "Book Eye Test — Arihant Optical" }] }),
  component: BookPage,
});

const slots = ["10:00 AM", "11:30 AM", "1:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"];

function BookPage() {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
          <CheckCircle2 className="w-20 h-20 mx-auto text-gold" />
        </motion.div>
        <h1 className="mt-6 font-serif text-4xl">Appointment booked</h1>
        <p className="mt-3 text-muted-foreground">{date} · {slot} · We'll send a reminder via SMS.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">Complimentary</div>
        <h1 className="mt-3 font-serif text-5xl">Book your eye test</h1>
        <p className="mt-3 text-muted-foreground">A 30-minute private consultation with our optometrists.</p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (slot && date) setDone(true); }} className="glass rounded-3xl p-8 space-y-8">
        <div>
          <div className="flex items-center gap-2 text-coffee mb-3"><Calendar className="w-4 h-4" /><span className="text-sm font-medium">Select date</span></div>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]} required className="w-full bg-white/60 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div>
          <div className="flex items-center gap-2 text-coffee mb-3"><Clock className="w-4 h-4" /><span className="text-sm font-medium">Select time</span></div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {slots.map((s) => (
              <button type="button" key={s} onClick={() => setSlot(s)} className={`py-3 rounded-2xl text-sm transition ${slot === s ? "gradient-gold text-white" : "bg-white/60 border border-border hover:border-gold"}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full name" /><Input label="Mobile" type="tel" /><Input label="Email" type="email" className="sm:col-span-2" />
        </div>
        <button className="w-full gradient-gold text-white rounded-full py-4 font-medium shadow-soft">Confirm appointment</button>
      </form>
    </div>
  );
}

function Input({ label, type = "text", className = "" }: { label: string; type?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs uppercase tracking-wider text-bronze">{label}</span>
      <input type={type} required className="mt-1.5 w-full bg-white/60 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
    </label>
  );
}
