import React from "react";
import {
  ShieldCheck,
  Zap,
  Globe,
  Lock,
  ArrowRightCircle,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router";
import { stats, pillars } from "../data/product.js";

const About = () => {
  return (
    <div className="min-h-screen bg-[#0b111e] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            About BIGSTAN XCHANGE
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Precision Infrastructure for the{" "}
            <span className="text-emerald-400">Digital Asset Economy</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            BIGSTAN XCHANGE was engineered to bridge institutional reliability
            with everyday accessibility—giving traders, stakers, and builders a
            fast, transparent home to manage digital assets without compromise.
          </p>
        </div>
      </section>

      {/* Key Metrics Bar */}
      <section className="border-b border-slate-800/80 bg-[#0e1627]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 sm:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-emerald-400 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Story */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Built for Speed, Grounded in Trust
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              Crypto markets never sleep, and neither should the infrastructure
              powering them. Too many exchanges force users to choose between
              intuitive design and professional-grade execution.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              At <strong className="text-white">BIGSTAN XCHANGE</strong>, we
              eliminated that trade-off. From instant spot swaps and high-yield
              staking to developer-ready APIs, every component is purpose-built
              for clarity, speed, and self-sovereign control.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#11192c] p-8">
            <h3 className="text-lg font-semibold text-white">
              What Sets Us Apart
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              {[
                "100% cold-wallet custody architecture for user deposits",
                "Transparent fee tiers with zero hidden spread markups",
                "Real-time node health monitoring and public audit trails",
                "24/7 dedicated support and developer SDK documentation",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-t border-slate-800/80 bg-[#0e1627]/60 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Our Core Pillars
            </h2>
            <p className="mt-2 text-slate-400">
              The engineering and security standards behind every transaction.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-800 bg-[#11192c] p-6 transition hover:border-emerald-500/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-center lg:px-8">
        <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-[#11192c] to-[#0b111e] p-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Start Trading?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Access live markets, stake digital assets, and track your portfolio
            from one unified dashboard.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              to="/dashboard"
            >
              Launch Dashboard
              <ArrowRightCircle className="h-4 w-4" />
            </Link>
            <Link
              to="/trade"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-600 hover:bg-slate-800"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
