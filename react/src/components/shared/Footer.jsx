import React from "react";
import { useState } from "react";
import { footerLinks } from "../../data/product.js";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Section: Brand, Newsletter & Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800/80">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-bold text-xl">
                ◈
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                BIGSTAN<span className="text-emerald-400">XCHANGE</span>
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              Trade, stake, and manage digital assets with institutional-grade
              security and zero-latency execution.
            </p>

            {/* Newsletter Form */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
                Get market insights & alpha
              </h4>
              {subscribed ? (
                <p className="text-sm text-emerald-400 font-medium">
                  ✓ Subscribed! Check your inbox for market updates.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-3.5 py-2 text-sm bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* Live Network Status Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-slate-300 font-medium">
                All Systems Operational
              </span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                        className="text-sm hover:text-emerald-400 transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Crypto Risk Disclaimer */}
        <div className="py-6 border-b border-slate-800/80">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong className="text-slate-400">Risk Warning:</strong> Digital
            asset prices are subject to high market risk and price volatility.
            The value of your investment may go down or up, and you may not get
            back the amount invested. You are solely responsible for your
            investment decisions. This platform does not provide financial or
            investment advice.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BIGSTANXCHANGE. All rights reserved.
          </p>

          {/* Social Links (Using clean text/SVG placeholders - swap with Lucide/React-Icons if installed) */}
          <div className="flex items-center space-x-6 text-sm font-medium">
            <a
              href="#https://x.com/stanleyndu75944?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              X / Twitter
            </a>
            <a
              href="#discord"
              className="hover:text-white transition"
              aria-label="Discord"
            >
              Discord
            </a>
            <a
              href="#telegram"
              className="hover:text-white transition"
              aria-label="Telegram"
            >
              Telegram
            </a>
            <a
              href="https://github.com/Bigstan-001"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
