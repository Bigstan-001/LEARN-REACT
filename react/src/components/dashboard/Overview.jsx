import React from "react";
import { useState } from "react";
import { RECENT_TXS, COINS } from "../../data/product.js";

const Overview = () => {
  const [selectedCoin, setSelectedCoin] = useState(COINS[0]);
  const [timeframe, setTimeframe] = useState("24H");
  const [orderSide, setOrderSide] = useState("buy");
  const [orderType, setOrderType] = useState("market");
  const [amount, setAmount] = useState("0.1");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderNotice, setOrderNotice] = useState("");

  const totalPortfolioValue = COINS.reduce(
    (sum, coin) => sum + coin.price * coin.holdings,
    0,
  );

  const estimatedTotal = (
    parseFloat(amount || 0) * selectedCoin.price
  ).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setOrderNotice(
      `${orderSide.toUpperCase()} order placed: ${amount} ${selectedCoin.symbol} ($${estimatedTotal})`,
    );
    setTimeout(() => setOrderNotice(""), 4000);
  };

  const filteredCoins = COINS.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="bg-[#070b14] text-white min-h-screen font-sans pb-5">
      <div className="max-w-7xl mx-auto px-6 pt-8 space-y-8">
        {/* TOP HEADER & QUICK ACTIONS */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Trading Dashboard
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Real-time portfolio analytics, spot execution, and asset
              allocation.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition cursor-pointer">
              + Deposit Funds
            </button>
            <button className="px-4 py-2.5 rounded-lg bg-[#0d1322] hover:bg-slate-800 border border-slate-800 text-gray-200 font-semibold text-sm transition cursor-pointer">
              Withdraw
            </button>
          </div>
        </div>

        {/* KPI SUMMARY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Net Portfolio Value
            </p>
            <p className="text-2xl font-extrabold font-mono mt-2">
              $
              {totalPortfolioValue.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <span className="inline-block mt-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              +4.82% ($3,140.20)
            </span>
          </div>

          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Available USDT
            </p>
            <p className="text-2xl font-extrabold font-mono mt-2">$18,450.00</p>
            <span className="inline-block mt-2 text-xs text-gray-400">
              Ready for instant spot trade
            </span>
          </div>

          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              24h Realized P&L
            </p>
            <p className="text-2xl font-extrabold font-mono text-emerald-400 mt-2">
              +$1,284.50
            </p>
            <span className="inline-block mt-2 text-xs text-gray-400">
              12 trades executed today
            </span>
          </div>

          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Staked Rewards
            </p>
            <p className="text-2xl font-extrabold font-mono mt-2">$642.18</p>
            <span className="inline-block mt-2 text-xs font-medium text-emerald-400">
              Avg. 6.8% APY active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#0d1322] border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
                  {selectedCoin.symbol}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold">{selectedCoin.name}</h2>
                    <span className="text-xs text-gray-500">
                      {selectedCoin.symbol}/USDT
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xl font-mono font-bold">
                      $
                      {selectedCoin.price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        selectedCoin.positive
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {selectedCoin.change}
                    </span>
                  </div>
                </div>
              </div>

              {/* TIMEFRAME PILLS */}
              <div className="flex items-center bg-[#070b14] p-1 rounded-lg border border-slate-800">
                {["1H", "24H", "7D", "1M", "1Y"].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      timeframe === tf
                        ? "bg-emerald-500 text-slate-950"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="my-6 relative h-52 w-full">
              <svg
                viewBox="0 0 400 130"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={selectedCoin.positive ? "#10b981" : "#f43f5e"}
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor={selectedCoin.positive ? "#10b981" : "#f43f5e"}
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                {/* Horizontal grid lines */}
                <line
                  x1="0"
                  y1="25"
                  x2="400"
                  y2="25"
                  stroke="#1e293b"
                  strokeDasharray="4"
                />
                <line
                  x1="0"
                  y1="65"
                  x2="400"
                  y2="65"
                  stroke="#1e293b"
                  strokeDasharray="4"
                />
                <line
                  x1="0"
                  y1="105"
                  x2="400"
                  y2="105"
                  stroke="#1e293b"
                  strokeDasharray="4"
                />

                {/* Area fill */}
                <polygon
                  fill="url(#chartGrad)"
                  points={`0,130 ${selectedCoin.chartPoints} 400,130`}
                />

                {/* Trend line */}
                <polyline
                  fill="none"
                  stroke={selectedCoin.positive ? "#10b981" : "#f43f5e"}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={selectedCoin.chartPoints}
                />
              </svg>
            </div>

            {/* QUICK ASSET SWITCHER BAR */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
              {COINS.map((coin) => (
                <button
                  key={coin.symbol}
                  onClick={() => setSelectedCoin(coin)}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    selectedCoin.symbol === coin.symbol
                      ? "bg-emerald-500/10 border-emerald-500/50"
                      : "bg-[#070b14] border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{coin.symbol}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        coin.positive ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {coin.change}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-gray-300 mt-1">
                    ${coin.price.toLocaleString("en-US")}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: QUICK TRADE PANEL */}
          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-2 gap-2 bg-[#070b14] p-1 rounded-xl border border-slate-800 mb-6">
                <button
                  type="button"
                  onClick={() => setOrderSide("buy")}
                  className={`py-2.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                    orderSide === "buy"
                      ? "bg-emerald-500 text-slate-950"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Buy {selectedCoin.symbol}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderSide("sell")}
                  className={`py-2.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                    orderSide === "sell"
                      ? "bg-rose-500 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Sell {selectedCoin.symbol}
                </button>
              </div>

              <div className="flex gap-4 text-xs font-semibold border-b border-slate-800 pb-3 mb-5">
                {["market", "limit"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`uppercase tracking-wider cursor-pointer ${
                      orderType === type
                        ? "text-emerald-400"
                        : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {type} Order
                  </button>
                ))}
              </div>

              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">
                    Price (USDT)
                  </label>
                  <input
                    type="text"
                    readOnly={orderType === "market"}
                    value={
                      orderType === "market"
                        ? `Market (~$${selectedCoin.price.toLocaleString("en-US")})`
                        : selectedCoin.price
                    }
                    className="w-full bg-[#070b14] border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm font-mono text-gray-300 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Amount ({selectedCoin.symbol})</span>
                    <span>
                      Bal: {selectedCoin.holdings} {selectedCoin.symbol}
                    </span>
                  </div>
                  <input
                    type="number"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-[#070b14] border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="bg-[#070b14] border border-slate-800/80 rounded-xl p-3.5 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Maker Fee (0%)</span>
                    <span className="text-emerald-400">$0.00</span>
                  </div>
                  <div className="flex justify-between font-semibold text-sm pt-1 border-t border-slate-800">
                    <span>Estimated Total</span>
                    <span className="font-mono">${estimatedTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition cursor-pointer ${
                    orderSide === "buy"
                      ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      : "bg-rose-500 hover:bg-rose-400 text-white"
                  }`}
                >
                  {orderSide === "buy"
                    ? `Buy ${selectedCoin.symbol} Instantly`
                    : `Sell ${selectedCoin.symbol} Instantly`}
                </button>
              </form>
            </div>

            {orderNotice && (
              <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center font-medium">
                ✓ {orderNotice}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM SECTION: HOLDINGS TABLE + RECENT ACTIVITY */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* HOLDINGS TABLE */}
          <div className="lg:col-span-2 bg-[#0d1322] border border-slate-800/90 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-bold">Your Assets</h2>
              <input
                type="text"
                placeholder="Filter coins..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#070b14] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-gray-400">
                    <th className="pb-3">Asset</th>
                    <th className="pb-3">Price</th>
                    <th className="pb-3">Holdings</th>
                    <th className="pb-3">Value</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-sm">
                  {filteredCoins.map((coin) => {
                    const value = coin.price * coin.holdings;
                    return (
                      <tr
                        key={coin.symbol}
                        className="hover:bg-slate-800/20 transition"
                      >
                        <td className="py-4 font-semibold">
                          {coin.name}{" "}
                          <span className="text-xs text-gray-500 font-normal">
                            {coin.symbol}
                          </span>
                        </td>
                        <td className="py-4 font-mono">
                          $
                          {coin.price.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                        <td className="py-4 font-mono text-gray-300">
                          {coin.holdings} {coin.symbol}
                        </td>
                        <td className="py-4 font-mono font-semibold">
                          $
                          {value.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => setSelectedCoin(coin)}
                            className="px-3 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold transition cursor-pointer"
                          >
                            Trade
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-6">
            <h2 className="text-lg font-bold mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {RECENT_TXS.map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-xl bg-[#0b101b] border border-white/5 space-y-2"
                >
                  {/* Top Row: Badge on left, Dollar Value on right */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded ${
                        tx.type === "Sell"
                          ? "bg-rose-500/10 text-rose-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {tx.type}
                    </span>
                    <span className="text-sm font-mono font-semibold">
                      {tx.value}
                    </span>
                  </div>

                  {/* Bottom Row: Coin Amount + Time on left, Status on right */}
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-gray-200">
                        {tx.amount}
                      </p>
                      <p className="text-[11px] text-gray-500">{tx.time}</p>
                    </div>
                    <p className="text-[11px] text-emerald-400 shrink-0">
                      {tx.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Overview;
