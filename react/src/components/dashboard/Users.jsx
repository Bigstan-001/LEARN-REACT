import React, { useState } from "react";

const USERS_DATA = [
  {
    id: "USR-8941",
    name: "Chinedu Okafor",
    email: "chinedu.o@quantdesk.io",
    tier: "VIP Institutional",
    kycStatus: "Verified",
    balance: "$142,850.00",
    volume30d: "$1,240,500",
    status: "Active",
    joined: "Oct 14, 2026",
  },
  {
    id: "USR-8942",
    name: "Amara Nwosu",
    email: "amara.nwosu@defivault.co",
    tier: "Pro Trader",
    kycStatus: "Verified",
    balance: "$67,839.60",
    volume30d: "$412,300",
    status: "Active",
    joined: "Nov 02, 2026",
  },
  {
    id: "USR-8943",
    name: "Tunde Adeyemi",
    email: "t.adeyemi@lagosalpha.ng",
    tier: "Standard",
    kycStatus: "Pending",
    balance: "$4,120.00",
    volume30d: "$18,900",
    status: "Review",
    joined: "Nov 28, 2026",
  },
  {
    id: "USR-8944",
    name: "Zainab Bello",
    email: "zbello@nordicchain.org",
    tier: "Pro Trader",
    kycStatus: "Verified",
    balance: "$89,410.25",
    volume30d: "$695,000",
    status: "Active",
    joined: "Sep 19, 2026",
  },
  {
    id: "USR-8945",
    name: "Marcus Vance",
    email: "mvance@blockbridge.net",
    tier: "Standard",
    kycStatus: "Rejected",
    balance: "$0.00",
    volume30d: "$0",
    status: "Suspended",
    joined: "Dec 01, 2026",
  },
];

const FILTERS = ["All", "Verified", "Pending", "VIP Institutional"];

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredUsers = USERS_DATA.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "VIP Institutional")
      return matchesSearch && user.tier === "VIP Institutional";
    return matchesSearch && user.kycStatus === activeFilter;
  });

  const getKycBadge = (status) => {
    switch (status) {
      case "Verified":
        return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
      case "Pending":
        return "border-amber-500/30 bg-amber-500/10 text-amber-400";
      default:
        return "border-rose-500/30 bg-rose-500/10 text-rose-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] p-6 text-white selection:bg-emerald-400 selection:text-slate-950 lg:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Top Header Card (Matches your Trading Dashboard Hero) */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800/90 bg-[#0D1322] p-8 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              User Directory & Compliance
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              User Management
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Monitor trader accounts, KYC verification tiers, and 30-day spot
              liquidity volume.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
              + Invite User
            </button>
            <button className="rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500">
              Export CSV
            </button>
          </div>
        </div>

        {/* 4 KPI Summary Cards (Matches your Dashboard KPI Grid) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              TOTAL REGISTERED USERS
            </p>
            <p className="mt-3 text-3xl font-extrabold text-white">14,280</p>
            <p className="mt-2 text-xs font-semibold text-emerald-400">
              +318 new accounts this week
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              KYC VERIFIED RATE
            </p>
            <p className="mt-3 text-3xl font-extrabold text-white">92.4%</p>
            <p className="mt-2 text-xs text-slate-400">
              13,194 fully verified traders
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              PENDING KYC REVIEWS
            </p>
            <p className="mt-3 text-3xl font-extrabold text-amber-400">47</p>
            <p className="mt-2 text-xs text-slate-400">
              Avg. approval time: 14 mins
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              ACTIVE VIP ACCOUNTS
            </p>
            <p className="mt-3 text-3xl font-extrabold text-emerald-400">186</p>
            <p className="mt-2 text-xs text-slate-400">
              68% of total exchange volume
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar + User Table */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1322] p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-center">
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                    activeFilter === filter
                      ? "bg-emerald-400 text-slate-950"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-emerald-500/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, email, or UID..."
              className="w-full rounded-xl border border-slate-800 bg-[#070B14] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none md:w-72"
            />
          </div>

          {/* Responsive Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800/80 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <th className="pb-4 pr-4">Trader / UID</th>
                  <th className="pb-4 px-4">Account Tier</th>
                  <th className="pb-4 px-4">KYC Status</th>
                  <th className="pb-4 px-4">Net Balance</th>
                  <th className="pb-4 px-4">30D Volume</th>
                  <th className="pb-4 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-slate-900/50"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-bold text-emerald-400">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-bold text-white">
                            {user.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            {user.email} •{" "}
                            <span className="text-slate-500">{user.id}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="text-xs font-semibold text-slate-200">
                        {user.tier}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getKycBadge(
                          user.kycStatus,
                        )}`}
                      >
                        {user.kycStatus}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-bold text-white">
                      {user.balance}
                    </td>

                    <td className="py-4 px-4 text-slate-300">
                      {user.volume30d}
                    </td>

                    <td className="py-4 pl-4 text-right">
                      <button className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-10 text-center text-sm text-slate-500"
                    >
                      No matching traders found for "{searchTerm}".
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Users;
