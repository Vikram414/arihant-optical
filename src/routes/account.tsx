import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, Package, MapPin, LogOut } from "lucide-react";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — Arihant Optical" }] }),
  component: AccountPage,
});

function AccountPage() {
  const [authed, setAuthed] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");

  if (!authed) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <div className="glass rounded-3xl p-8">
          <div className="text-center mb-8">
            <div className="text-xs uppercase tracking-[0.3em] text-bronze">Members</div>
            <h1 className="mt-3 font-serif text-4xl">{mode === "login" ? "Welcome back" : "Create account"}</h1>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setAuthed(true); }} className="space-y-4">
            {mode === "register" && <Input label="Full name" />}
            <Input label="Email" type="email" />
            <Input label="Password" type="password" />
            <button className="w-full gradient-gold text-white rounded-full py-3.5 text-sm font-medium">{mode === "login" ? "Sign in" : "Create account"}</button>
          </form>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? "New here?" : "Already a member?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-gold underline">
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-[260px_1fr] gap-8">
        <aside className="glass rounded-3xl p-6 h-fit">
          <div className="flex items-center gap-3 pb-5 border-b border-border">
            <div className="w-12 h-12 rounded-full gradient-gold text-white flex items-center justify-center font-serif">A</div>
            <div>
              <div className="font-serif text-lg text-coffee">Aarav Shah</div>
              <div className="text-xs text-muted-foreground">Gold Member</div>
            </div>
          </div>
          <nav className="mt-5 space-y-1 text-sm">
            {[
              { Icon: User, l: "Profile" },
              { Icon: Package, l: "Orders" },
              { Icon: MapPin, l: "Addresses" },
            ].map(({ Icon, l }) => (
              <button key={l} className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/60 text-foreground/80">
                <Icon className="w-4 h-4 text-bronze" /> {l}
              </button>
            ))}
            <button onClick={() => setAuthed(false)} className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/60 text-foreground/80">
              <LogOut className="w-4 h-4 text-bronze" /> Sign out
            </button>
          </nav>
        </aside>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-7">
            <h2 className="font-serif text-2xl text-coffee mb-5">Recent orders</h2>
            <div className="space-y-3">
              {[
                { id: "ARH-48201", date: "12 May 2026", total: "₹10,499", status: "Delivered" },
                { id: "ARH-47983", date: "02 Apr 2026", total: "₹6,299", status: "Delivered" },
              ].map((o) => (
                <div key={o.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-border/60">
                  <div>
                    <div className="font-medium text-coffee">{o.id}</div>
                    <div className="text-xs text-muted-foreground">{o.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{o.total}</div>
                    <div className="text-xs text-gold">{o.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-bronze">{label}</span>
      <input type={type} required className="mt-1.5 w-full bg-white/60 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
    </label>
  );
}
