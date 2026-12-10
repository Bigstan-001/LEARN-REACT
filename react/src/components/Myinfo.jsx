import React from "react";

const Myinfo = () => {
  const markets = [
    {
      name: "Bitcoin",
      symbol: "BTC",
      price: "$94,250.00",
      change: "+3.42%",
      positive: true,
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      price: "$3,410.50",
      change: "+1.85%",
      positive: true,
    },
    {
      name: "Solana",
      symbol: "SOL",
      price: "$215.80",
      change: "+6.14%",
      positive: true,
    },
    {
      name: "Ripple",
      symbol: "XRP",
      price: "$1.42",
      change: "-0.92%",
      positive: false,
    },
  ];

  const features = [
    {
      title: "Zero-Latency Execution",
      description:
        "Institutional-grade matching engine capable of processing 1.4 million orders per second without slippage.",
    },
    {
      title: "Multi-Layer Cold Storage",
      description:
        "98% of user digital assets are held in air-gapped, multi-signature cold wallets with 24/7 real-time auditing.",
    },
    {
      title: "Deep Global Liquidity",
      description:
        "Access tight spreads and deep order books across 150+ spot and perpetual futures pairs.",
    },
  ];

  return (
    <div className="bg-[#070b14] text-white min-h-screen font-sans selection:bg-emerald-500 selection:text-black">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center lg:text-left lg:flex lg:items-center lg:justify-between gap-12">
        <div className="lg:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            V2.0 EXCHANGE LIVE • 0% MAKER FEES
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Trade Digital Assets with{" "}
            <span className="text-emerald-400">Institutional Speed.</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0">
            Buy, sell, and stake top cryptocurrencies on BIGSTAN-XCHANGE. Built
            for serious traders with bank-grade security and instant settlement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
            <button className="px-8 py-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition shadow-lg shadow-emerald-500/20 cursor-pointer">
              Start Trading Now
            </button>
            <button className="px-8 py-4 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-white font-semibold transition cursor-pointer">
              Explore Markets
            </button>
          </div>
        </div>

        {/* HERO LIVE MARKET CARD */}
        <div className="lg:w-5/12 mt-12 lg:mt-0 bg-[#0d1322] border border-slate-800/80 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <span className="text-sm font-semibold text-gray-300">
              Live Market Overview
            </span>
            <span className="text-xs text-emerald-400 font-medium">
              24h Change
            </span>
          </div>

          <div className="divide-y divide-slate-800/60">
            {markets.map((coin) => (
              <div
                key={coin.symbol}
                className="py-4 flex items-center justify-between hover:bg-slate-800/30 px-2 rounded-lg transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
                    {coin.symbol}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">{coin.name}</p>
                    <p className="text-xs text-gray-500">{coin.symbol}/USDT</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono font-semibold text-sm">
                    {coin.price}
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      coin.positive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {coin.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-slate-800/80 bg-[#0a0f1c]">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl font-extrabold text-white">$4.2B+</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
              24h Trading Volume
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-emerald-400">150+</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
              Listed Assets
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-white">&lt; 5ms</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
              Order Latency
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-emerald-400">99.99%</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
              Platform Uptime
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Built for Next-Gen Crypto Trading
          </h2>
          <p className="text-gray-400">
            Everything you need to analyze, execute, and secure your digital
            portfolio in one unified platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#0d1322] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-8 transition duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold mb-6">
                0{index + 1}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-emerald-950/60 via-[#0d1322] to-[#0d1322] border border-emerald-500/20 rounded-3xl p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to launch your portfolio?
            </h2>
            <p className="text-gray-400 max-w-lg">
              Create your free BIGSTAN-XCHANGE account in under two minutes and
              start trading with instant deposits.
            </p>
          </div>
          <button className="px-8 py-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold whitespace-nowrap transition cursor-pointer">
            Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
};
export default Myinfo;
