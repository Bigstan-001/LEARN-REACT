import { NavLink } from "react-router";
import React from "react";

const DashboardHeader = () => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4 sticky z-100 top-0">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            Exchange Hub
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live Markets
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          Track your portfolio and execute instant trades with zero noise.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="/"
          className="whitespace-nowrap text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 text-green-700"
        >
          Back to site
        </a>

        <button
          type="button"
          className="whitespace-nowrap rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          + Quick Trade
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
