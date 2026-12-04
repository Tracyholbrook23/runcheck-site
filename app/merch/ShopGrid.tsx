"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";

export type ShopItem = {
  id: string;
  name: string;
  color: string;
  swatch: string;
  category: "Shorts" | "Hats" | "Tees" | "Hoodies";
  isNew?: boolean;
  youth?: boolean;
  price: string;
  compareAt?: string;
  url: string;
  image: string;
  hoverImage?: string;
  note: string;
};

const FILTERS = ["All", "New", "Shorts", "Hoodies", "Hats", "Tees", "Youth", "On sale"] as const;
type Filter = (typeof FILTERS)[number];
type Sort = "featured" | "low" | "high";

const num = (p: string) => parseFloat(p.replace(/[^0-9.]/g, ""));

export function ShopGrid({ items, saleOn, allUrl }: { items: ShopItem[]; saleOn: boolean; allUrl: string }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const barRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  // Track when the controls bar is pinned so its backdrop can fill the space behind the nav
  useEffect(() => {
    const check = () => {
      const bar = barRef.current;
      if (!bar) return;
      const pinTop = parseFloat(getComputedStyle(bar).top) || 0;
      setStuck(bar.getBoundingClientRect().top <= pinTop + 1);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (filter === "Youth" && !it.youth) return false;
      if (filter === "On sale" && !(saleOn && it.compareAt)) return false;
      if (filter === "New" && !it.isNew) return false;
      if ((filter === "Shorts" || filter === "Hats" || filter === "Tees" || filter === "Hoodies") && it.category !== filter) return false;
      if (!q) return true;
      const hay = `${it.name} ${it.color} ${it.category} ${it.youth ? "youth kids" : "adult"} ${it.category === "Hats" ? "snapback cap hat beanie" : ""} ${it.category === "Hoodies" ? "hoodie sweatshirt" : ""} ${it.isNew ? "new" : ""} ${it.category === "Tees" ? "shirt t-shirt" : ""}`.toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
    if (sort === "low") return [...list].sort((a, b) => num(a.price) - num(b.price));
    if (sort === "high") return [...list].sort((a, b) => num(b.price) - num(a.price));
    return list;
  }, [items, query, filter, sort, saleOn]);

  const visibleFilters = FILTERS.filter((f) => f !== "On sale" || saleOn);

  return (
    <section id="shop" className="merch-shop relative w-full scroll-mt-20" style={{ background: "#F4F1EA", color: "#15130F" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 px-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#D9480F" }}>
              {saleOn ? "Black Friday · prices already marked down" : "The full lineup"}
            </p>
            <h2 className="merch-shop-title">Shop all</h2>
          </div>
          <p className="text-sm" style={{ color: "#5f5950" }}>
            {items.length} products · secure checkout on our Fourthwall store
          </p>
        </div>

        {/* Controls: sticky so search and filters stay in reach while browsing */}
        <div ref={barRef} className={`merch-shop-bar${stuck ? " is-stuck" : ""} sticky top-16 sm:top-20 z-30 -mx-4 sm:mx-0 px-4 sm:px-0 py-3 mb-6`}>
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
            <label className="relative flex-1 lg:flex-none lg:w-72">
              <span className="sr-only">Search products</span>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#8a8378" }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shorts, hats, tees, colors"
                className="w-full rounded-full pl-11 pr-10 py-3 outline-none"
                style={{ background: "#fff", border: "1px solid rgba(21,19,15,.14)", color: "#15130F", fontSize: 16 }}
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full" style={{ color: "#5f5950" }}>
                  <X className="w-4 h-4" />
                </button>
              )}
            </label>
            <div className="flex min-w-0 items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-1">
              {visibleFilters.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className="shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors"
                    style={active ? { background: "#15130F", color: "#F4F1EA", border: "1px solid #15130F" } : { background: "#fff", color: "#15130F", border: "1px solid rgba(21,19,15,.14)" }}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
            <label className="flex items-center gap-2 text-sm shrink-0" style={{ color: "#5f5950" }}>
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full px-4 py-2.5 font-semibold outline-none"
                style={{ background: "#fff", border: "1px solid rgba(21,19,15,.14)", color: "#15130F", fontSize: 16 }}
              >
                <option value="featured">Featured</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
              </select>
            </label>
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold">Nothing matches that yet.</p>
            <button type="button" onClick={() => { setQuery(""); setFilter("All"); }} className="mt-4 rounded-full px-6 py-3 text-sm font-bold" style={{ background: "#15130F", color: "#F4F1EA" }}>
              Show everything
            </button>
          </div>
        ) : (
          <motion.ul layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-12">
            <AnimatePresence mode="popLayout">
              {shown.map((it, i) => (
                <motion.li
                  key={it.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 8) * 0.03 }}
                >
                  <ProductCard item={it} saleOn={saleOn} eager={i < 4} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}

        <div className="mt-14 flex justify-center">
          <a href={allUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold" style={{ background: "#15130F", color: "#F4F1EA" }}>
            Open the full store <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ item, saleOn, eager }: { item: ShopItem; saleOn: boolean; eager: boolean }) {
  const onSale = saleOn && item.compareAt;
  const off = onSale ? Math.round((1 - num(item.price) / num(item.compareAt!)) * 100) : 0;
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="merch-card-stage relative aspect-[4/5] w-full overflow-hidden rounded-2xl" style={{ background: "#fff", border: "1px solid rgba(21,19,15,.08)" }}>
        <Image
          src={item.image}
          alt={`${item.name} in ${item.color}`}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
          loading={eager ? "eager" : "lazy"}
          className={`object-contain p-4 sm:p-6 transition-all duration-500 ease-out group-hover:scale-[1.04] ${item.hoverImage ? "group-hover:opacity-0" : ""}`}
        />
        {item.hoverImage && (
          <Image
            src={item.hoverImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
            className="object-contain p-4 sm:p-6 opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
          />
        )}
        {!onSale && item.isNew && (
          <span className="absolute left-3 top-3 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: "#15130F" }}>
            New
          </span>
        )}
        {onSale && (
          <span className="absolute left-3 top-3 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: "#D9480F" }}>
            {off}% off
          </span>
        )}
        <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0" style={{ background: "#15130F", color: "#F4F1EA" }}>
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
      <div className="mt-3 px-0.5">
        <p className="text-[15px] sm:text-base font-semibold leading-snug" style={{ color: "#15130F" }}>{item.name}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm" style={{ color: "#5f5950" }}>
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: item.swatch, boxShadow: "inset 0 0 0 1px rgba(21,19,15,.2)" }} />
          {item.color} · {item.note}
        </p>
        <p className="mt-1.5 flex items-baseline gap-2">
          <span className="text-base font-bold" style={{ color: "#15130F" }}>{onSale || !item.compareAt ? item.price : item.compareAt}</span>
          {onSale && <span className="text-sm line-through" style={{ color: "#8a8378" }}>{item.compareAt}</span>}
        </p>
      </div>
    </a>
  );
}

export default ShopGrid;
