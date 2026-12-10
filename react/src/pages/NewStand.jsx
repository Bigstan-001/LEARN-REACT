import React, { useState } from "react";
import { FEATURED_STORY } from "../data/product.js";
import { ARTICLES, TOPICS } from "../data/product.js";

const Newstand = () => {
  const [selectedTopic, setSelectedTopic] = useState("All");

  const filteredArticles =
    selectedTopic === "All"
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === selectedTopic);

  return (
    <div className="min-h-screen bg-[#070B14] text-white selection:bg-emerald-400 selection:text-slate-950">
      {/* Live Market Pulse Bar */}
      <div className="border-b border-slate-800/80 bg-[#0A0F1C] px-6 py-2.5 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-semibold text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>LIVE TERMINAL FEED</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <span>
              BTC/USDT <strong className="text-white">$98,420</strong>{" "}
              <span className="text-emerald-400">+2.4%</span>
            </span>
            <span>
              ETH/USDT <strong className="text-white">$3,890</strong>{" "}
              <span className="text-emerald-400">+3.1%</span>
            </span>
            <span>
              SOL/USDT <strong className="text-white">$242.50</strong>{" "}
              <span className="text-emerald-400">+5.8%</span>
            </span>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <section className="border-b border-slate-800/80 bg-gradient-to-b from-[#0B1221] to-[#070B14] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
              BIGSTAN INTELLIGENCE & RESEARCH
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
              THE{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                NEWSTAND
              </span>
            </h1>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Signal over noise. Real-time market intelligence, deep-dive
              protocol research, and institutional briefings curated for{" "}
              <span className="font-semibold text-white">BIGSTAN-XCHANGE</span>{" "}
              traders.
            </p>
          </div>

          {/* Featured Cover Story Card */}
          <div className="mt-12 rounded-2xl border border-slate-800 bg-[#0D1322] p-8 transition-all hover:border-emerald-400/50 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-wider">
                  <span className="rounded bg-emerald-400 px-2.5 py-1 text-slate-950">
                    {FEATURED_STORY.tag}
                  </span>
                  <span className="text-emerald-400">
                    {FEATURED_STORY.category}
                  </span>
                  <span className="text-slate-500">
                    • {FEATURED_STORY.date}
                  </span>
                  <span className="text-slate-500">
                    • {FEATURED_STORY.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  {FEATURED_STORY.title}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {FEATURED_STORY.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="text-emerald-400">◈</span>
                    <span>By {FEATURED_STORY.author}</span>
                  </div>
                  <button className="rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
                    Read Full Briefing →
                  </button>
                </div>
              </div>

              {/* Right Visual Accent Box */}
              <div className="flex h-full min-h-[200px] flex-col justify-between rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/40 via-[#090F1D] to-[#070B14] p-6 lg:col-span-4">
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  KEY METRIC HIGHLIGHT
                </div>
                <div className="my-4">
                  <div className="text-4xl font-extrabold text-white">
                    $4.2T+
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Annualized on-chain stablecoin settlement volume outpacing
                    legacy card networks.
                  </p>
                </div>
                <div className="text-[11px] font-medium text-emerald-400/80">
                  Source: BigStan On-Chain Analytics
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Editorial Grid */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        {/* Topic Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-800/80">
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedTopic === topic
                    ? "bg-emerald-400 text-slate-950"
                    : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-emerald-500/50 hover:text-white"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            Showing {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "report" : "reports"}
          </span>
        </div>

        {/* News Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold tracking-wider">
                  <span className="text-emerald-400 uppercase">
                    {article.category}
                  </span>
                  <span className="rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-slate-300">
                    {article.sentiment}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-white transition-colors group-hover:text-emerald-400">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-500">
                <span>
                  {article.date} • {article.readTime}
                </span>
                <button className="font-bold text-emerald-400 transition group-hover:translate-x-1">
                  Read →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Newstand;
