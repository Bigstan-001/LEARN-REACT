import React, { useState } from "react";
import { PRODUCTS, CATEGORIES } from "../data/product.js";
const Trade = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#070B14] text-white selection:bg-emerald-400 selection:text-slate-950">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#0B1221] to-[#070B14] px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Pay Directly With USDT, BTC, or ETH
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
            GEAR UP FOR THE{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              DECENTRALIZED FUTURE
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-400 sm:text-lg">
            Self-custody hardware, zero-fee trading passes, and limited-edition
            Web3 streetwear—engineered for the{" "}
            <span className="font-semibold text-white">BIGSTANXCHANGE</span>{" "}
            ecosystem.
          </p>

          {/* Filter Pills & Cart Status */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                    : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-emerald-500/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}

            {cartCount > 0 && (
              <div className="ml-2 rounded-lg border border-emerald-400/40 bg-emerald-950/50 px-4 py-2.5 text-sm font-bold text-emerald-300">
                Cart: {cartCount} {cartCount === 1 ? "Item" : "Items"}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10"
            >
              <div>
                {/* Top Badge & Visual Placeholder */}
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold tracking-wider text-emerald-400">
                    {product.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {product.category}
                  </span>
                </div>

                {/* Product Showcase Box */}
                <div className="my-6 flex h-40 items-center justify-center rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900 to-[#070B14] text-6xl transition-transform duration-300 group-hover:scale-105">
                  {product.icon}
                </div>

                {/* Title & Tagline */}
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {product.tagline}
                </p>

                {/* Bullet Specs */}
                <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-emerald-400">◈</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & CTA */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-extrabold text-emerald-400">
                    {product.price}
                  </span>
                  <span className="text-xs text-slate-500">
                    {product.usdEquivalent}
                  </span>
                </div>

                <button
                  onClick={() => setCartCount((prev) => prev + 1)}
                  className="mt-4 w-full rounded-lg bg-emerald-400 py-2.5 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-300 active:scale-[0.98]"
                >
                  Buy with Crypto
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Trust Strip */}
      <section className="border-t border-slate-800/80 bg-[#0A0F1C] px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 text-center sm:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-emerald-400">
              INSTANT ON-CHAIN CHECKOUT
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Zero middlemen. Connect wallet or pay via BigStan Balance.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-400">
              VERIFIED AUTHENTICITY
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Every hardware unit ships tamper-sealed directly from our vault.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-400">
              GLOBAL EXPRESS SHIPPING
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Discreet, insured worldwide delivery with live tracking.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trade;
