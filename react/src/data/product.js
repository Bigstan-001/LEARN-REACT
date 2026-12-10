export const footerLinks = {
  Platform: ["Markets", "Spot Exchange", "Futures", "Staking", "Launchpad"],
  Developers: [
    "API Documentation",
    "SDKs & Tools",
    "Node Status",
    "Bug Bounty",
    "Audits",
  ],
  Company: ["About Us", "Careers", "Security", "Blog", "Press Kit"],
  Legal: [
    "Terms of Service",
    "Privacy Policy",
    "Cookie Policy",
    "AML / KYC Policy",
  ],
};

export const COINS = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 94250.0,
    change: "+3.42%",
    positive: true,
    holdings: 0.45,
    chartPoints:
      "0,110 40,95 80,105 120,75 160,82 200,55 240,60 280,35 320,42 360,20 400,15",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3410.5,
    change: "+1.85%",
    positive: true,
    holdings: 4.2,
    chartPoints:
      "0,100 40,108 80,90 120,85 160,92 200,70 240,65 280,50 320,48 360,35 400,28",
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 215.8,
    change: "+6.14%",
    positive: true,
    holdings: 35.0,
    chartPoints:
      "0,120 40,115 80,95 120,100 160,72 200,60 240,45 280,50 320,25 360,18 400,10",
  },
  {
    symbol: "XRP",
    name: "Ripple",
    price: 1.42,
    change: "-0.92%",
    positive: false,
    holdings: 2500,
    chartPoints:
      "0,30 40,42 80,38 120,55 160,50 200,72 240,68 280,85 320,80 360,95 400,105",
  },
];

export const RECENT_TXS = [
  {
    id: "TX-9041",
    type: "Buy",
    asset: "BTC",
    amount: "0.12 BTC",
    value: "$11,310.00",
    status: "Completed",
    time: "14 mins ago",
  },
  {
    id: "TX-9040",
    type: "Stake",
    asset: "SOL",
    amount: "20.00 SOL",
    value: "$4,316.00",
    status: "Active (7.4% APY)",
    time: "2 hours ago",
  },
  {
    id: "TX-9039",
    type: "Sell",
    asset: "ETH",
    amount: "1.50 ETH",
    value: "$5,115.75",
    status: "Completed",
    time: "Yesterday",
  },
  {
    id: "TX-9038",
    type: "Deposit",
    asset: "USDT",
    amount: "15,000.00 USDT",
    value: "$15,000.00",
    status: "Completed",
    time: "2 days ago",
  },
];

export const FEATURED_STORY = {
  id: "feat-1",
  category: "INSTITUTIONAL ALPHA",
  readTime: "6 MIN READ",
  date: "DEC 3, 2026",
  title:
    "The Liquidity Shift: How Zero-Latency L2 Settlement Is Reshaping Global FX & Crypto Desks",
  summary:
    "With cross-border stablecoin settlement hitting record quarterly highs, institutional market makers are abandoning legacy T+2 rails for sub-second on-chain execution.",
  author: "BigStan Research Desk",
  tag: "TRENDING",
};

export const ARTICLES = [
  {
    id: 1,
    category: "Market Analysis",
    readTime: "4 min read",
    date: "2 hours ago",
    title:
      "BTC & ETH Liquidity Depth Reaches Multi-Year Peak Ahead of Q1 Institutional Rebalancing",
    excerpt:
      "Order book resilience across major spot pairs suggests deep spot accumulation rather than leveraged froth.",
    sentiment: "BULLISH",
  },
  {
    id: 2,
    category: "DeFi & Protocols",
    readTime: "5 min read",
    date: "5 hours ago",
    title:
      "Next-Gen Restaking Vaults: Balancing Yield Optimization Against Smart Contract Risk",
    excerpt:
      "A quantitative breakdown of liquid restaking yields, validator slashing conditions, and risk-adjusted returns.",
    sentiment: "NEUTRAL",
  },
  {
    id: 3,
    category: "Security",
    readTime: "3 min read",
    date: "1 day ago",
    title:
      "Hardware-Enforced Signing: Why Multi-Party Computation (MPC) Is Becoming Standard for Treasuries",
    excerpt:
      "How distributed key shards eliminate single points of failure without sacrificing execution speed.",
    sentiment: "INSIGHT",
  },
  {
    id: 4,
    category: "Regulation",
    readTime: "4 min read",
    date: "1 day ago",
    title:
      "Global Stablecoin Frameworks Enter Harmonization Phase Across Major Financial Hubs",
    excerpt:
      "Clearer reserve audit standards and instant redemption mandates are unlocking corporate treasury adoption.",
    sentiment: "BULLISH",
  },
  {
    id: 5,
    category: "Ecosystem",
    readTime: "3 min read",
    date: "2 days ago",
    title:
      "BIGSTAN-XCHANGE Q4 Upgrade: Sub-Millisecond Matching Engine & Expanded API Websockets",
    excerpt:
      "Explore our latest infrastructure milestone delivering 40% lower tail latency for algorithmic traders.",
    sentiment: "UPDATE",
  },
  {
    id: 6,
    category: "Macro",
    readTime: "6 min read",
    date: "3 days ago",
    title:
      "Tokenized Real-World Assets Cross New Milestone as Sovereign Debt Moves On-Chain",
    excerpt:
      "24/7 collateral mobility is turning tokenized T-bills into the foundational yield layer of crypto markets.",
    sentiment: "BULLISH",
  },
];

export const TOPICS = [
  "All",
  "Market Analysis",
  "DeFi & Protocols",
  "Security",
  "Regulation",
  "Macro",
];

export const PRODUCTS = [
  {
    id: 1,
    category: "Hardware",
    badge: "BESTSELLER",
    name: "BigStan Vault X1 Cold Wallet",
    tagline: "Air-gapped military-grade security for your private keys.",
    price: "149 USDT",
    usdEquivalent: "$149.00",
    features: [
      "EAL6+ Secure Element",
      "Bluetooth & QR Signing",
      "Multi-Chain Support",
    ],
    icon: "🔐",
  },
  {
    id: 2,
    category: "VIP Passes",
    badge: "ZERO FEES",
    name: "Alpha Trader Genesis Pass",
    tagline: "Unlock zero maker fees and institutional API rate limits.",
    price: "499 USDT",
    usdEquivalent: "$499.00 / yr",
    features: [
      "0% Maker Fees on Spot",
      "Priority Launchpad Access",
      "Private Alpha Discord",
    ],
    icon: "⚡",
  },
  {
    id: 3,
    category: "Apparel",
    badge: "LIMITED DROP",
    name: "Zero-Latency Heavyweight Hoodie",
    tagline: "480gsm organic cotton with reflective emerald circuitry.",
    price: "85 USDT",
    usdEquivalent: "$85.00",
    features: [
      "NFC Tag Authenticity",
      "Oversized Boxy Fit",
      "Embroidered Chest Crest",
    ],
    icon: "🧥",
  },
  {
    id: 4,
    category: "Hardware",
    badge: "ESSENTIAL",
    name: "Titanium Seed Phrase Plate",
    tagline: "Fireproof, waterproof, and corrosion-resistant backup steel.",
    price: "59 USDT",
    usdEquivalent: "$59.00",
    features: [
      "Withstands 1400°C",
      "24-Word Punch Kit Included",
      "Tamper-Evident Seals",
    ],
    icon: "🛡️",
  },
];

export const CATEGORIES = ["All", "Hardware", "VIP Passes", "Apparel"];

export const stats = [
  { label: "24h Trading Volume", value: "$1.4B+" },
  { label: "Execution Latency", value: "< 5ms" },
  { label: "Supported Assets", value: "180+" },
  { label: "System Uptime", value: "99.99%" },
];

export const pillars = [
  {
    icon: "ShieldCheck",
    title: "Institutional-Grade Security",
    description:
      "Multi-signature cold storage, real-time threat monitoring, and 1:1 verifiable proof of reserves keep user funds protected around the clock.",
  },
  {
    icon: "Zap",
    title: "Zero-Latency Matching Engine",
    description:
      "Built on a high-throughput order matching architecture capable of processing millions of transactions per second without slippage spikes.",
  },
  {
    icon: "Globe",
    title: "Borderless Liquidity",
    description:
      "Deep order books across spot, futures, and staking pools ensure tight spreads whether you are executing a $50 trade or an institutional block.",
  },
  {
    icon: "Lock",
    title: "Transparent & Compliant",
    description:
      "Strict AML/KYC standards, independent third-party smart contract audits, and clear risk disclosures at every layer of the platform.",
  },
];
