import { c as createLucideIcon, u as useListings, L as ListingStatus, j as jsxRuntimeExports, a as Link, B as Button, S as ShieldCheck, b as LoadingSpinner, d as ShoppingBag } from "./index-ClEAPcpS.js";
import { G as GameAccountCard } from "./GameAccountCard-kHs7YZLX.js";
import { m as motion } from "./proxy-DcCFdRHq.js";
import { Z as Zap } from "./zap-Ct3sLca7.js";
import { L as Lock } from "./lock-FX4OvXGr.js";
import { S as Star } from "./star-N-Sj8Eok.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const TRUST_BADGES = [
  {
    icon: ShieldCheck,
    title: "Escrow Protection",
    desc: "Your payment is held in escrow until you confirm account delivery",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    glow: "hover:border-accent/50 hover:shadow-[0_0_18px_rgba(0,217,255,0.15)]"
  },
  {
    icon: CircleCheckBig,
    title: "Verified Sellers",
    desc: "Every seller is manually reviewed and approved before listing",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/25",
    glow: "hover:border-yellow-400/50 hover:shadow-[0_0_18px_rgba(250,204,21,0.15)]"
  },
  {
    icon: Tag,
    title: "Competitive Prices",
    desc: "Best-value gaming accounts with fair market pricing guaranteed",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    glow: "hover:border-accent/50 hover:shadow-[0_0_18px_rgba(0,217,255,0.15)]"
  }
];
const HOW_IT_WORKS = [
  {
    step: "01",
    icon: ShoppingBag,
    title: "Browse Listings",
    desc: "Explore thousands of verified gaming accounts across BGMI, Valorant, Free Fire, and more. Filter by rank, price, and game."
  },
  {
    step: "02",
    icon: Lock,
    title: "Secure Checkout",
    desc: "Complete your purchase with our escrow-protected checkout. Your funds are held securely until delivery is confirmed."
  },
  {
    step: "03",
    icon: Star,
    title: "Confirm & Rate",
    desc: "Receive your account, verify everything is as described, confirm delivery, and leave a review for your seller."
  }
];
const STATS = [
  { value: "500+", label: "Gaming Accounts" },
  { value: "10,000+", label: "Happy Buyers" },
  { value: "99%", label: "Satisfaction Rate" }
];
function Home() {
  const { data: listings, isLoading } = useListings({
    status: ListingStatus.active
  });
  const featured = (listings == null ? void 0 : listings.slice(0, 6)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-card border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-primary/5 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-[600px] h-[600px] bg-accent/4 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex-1 space-y-6 min-w-0",
            initial: { opacity: 0, x: -40 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest animate-pulse-glow", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3" }),
                " India's #1 Gaming Marketplace"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-6xl font-display font-black leading-[1.05] text-foreground tracking-tight", children: [
                "BUY & SELL",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-glow-accent", children: "GAMING" }),
                " ",
                "ACCOUNTS"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground max-w-md leading-relaxed", children: "Secure Escrow Protection  |  Verified Sellers  |  Competitive Prices" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", "data-ocid": "hero-browse-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "btn-accent text-sm px-8 h-11", children: "Browse Accounts →" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/seller/dashboard", "data-ocid": "hero-sell-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "h-11 text-sm border-border hover:border-accent/40 transition-smooth",
                    children: "Sell Your Account"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-8 pt-2", children: STATS.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-black text-accent leading-tight", children: value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: label })
              ] }, label)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "flex-1 flex justify-center items-center",
            initial: { opacity: 0, x: 40 },
            animate: { opacity: 1, x: 0 },
            transition: {
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1]
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-64 h-64 md:w-80 md:h-80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-accent/10 blur-3xl" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/hero-controller-transparent.dim_512x512.png",
                  alt: "Neon gaming controller",
                  className: "w-full h-full object-contain animate-float drop-shadow-[0_0_40px_rgba(0,217,255,0.45)] relative z-10",
                  onError: (e) => {
                    e.currentTarget.style.display = "none";
                  }
                }
              )
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: TRUST_BADGES.map(
      ({ icon: Icon, title, desc, color, bg, glow }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: "easeOut"
          },
          className: `rounded-2xl border p-6 flex items-start gap-4 transition-smooth cursor-default ${bg} ${glow}`,
          "data-ocid": "trust-badge",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-card border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${color} animate-pulse-glow` }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: `text-sm font-display font-black uppercase tracking-wide mb-1 ${color}`,
                  children: title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: desc })
            ] })
          ]
        },
        title
      )
    ) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-16 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-black uppercase tracking-wide text-foreground", children: "Featured Deals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Top picks from verified sellers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "border-accent/30 text-accent hover:bg-accent/10 text-xs transition-smooth",
            "data-ocid": "home-view-all",
            children: "View All →"
          }
        ) })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Loading accounts..." }) }) : featured.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: featured.map((listing, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: {
            delay: i * 0.07,
            duration: 0.45,
            ease: "easeOut"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(GameAccountCard, { listing, sellerVerified: true })
        },
        listing.id.toString()
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20 bg-card border border-border rounded-2xl",
          "data-ocid": "home-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🎮" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl mb-2", children: "No listings yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Be the first to sell a gaming account on India's premier marketplace" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/seller/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "btn-accent text-sm",
                "data-ocid": "empty-sell-cta",
                children: "Create Listing"
              }
            ) })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-12",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-black uppercase tracking-wide text-foreground", children: "How It Works" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Three simple steps to a secure transaction" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-10 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" }),
        HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.14, duration: 0.5, ease: "easeOut" },
            className: "flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-background border border-border hover:border-accent/30 transition-smooth",
            "data-ocid": `how-step-${i}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center glow-cyan-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-black flex items-center justify-center", children: i + 1 })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] font-mono text-accent/60 tracking-widest mb-1", children: [
                  "STEP ",
                  step
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-display font-black uppercase tracking-wide text-foreground mb-2", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: desc })
              ] })
            ]
          },
          step
        ))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-accent/8 border-b border-accent/15 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16", children: [
      { value: "500+", label: "Gaming Accounts Listed" },
      { value: "10,000+", label: "Buyers Trust Us" },
      { value: "99%", label: "Satisfaction Rate" }
    ].map(({ value, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex flex-col items-center",
        initial: { opacity: 0, scale: 0.85 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { delay: i * 0.1, duration: 0.4 },
        "data-ocid": `stat-${i}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-black text-accent text-glow-accent", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider mt-0.5", children: label })
        ]
      },
      label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "max-w-xl mx-auto space-y-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl font-display font-black uppercase tracking-tight text-foreground", children: [
            "READY TO",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-glow-accent", children: "PLAY?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Join thousands of Indian gamers buying and selling accounts safely on Gaming Zone India." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "btn-accent px-10 h-11 text-sm",
                "data-ocid": "final-browse-cta",
                children: "Browse Accounts"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "h-11 text-sm border-border hover:border-accent/40 transition-smooth",
                "data-ocid": "final-register-cta",
                children: "Login / Register"
              }
            ) })
          ] })
        ]
      }
    ) }) })
  ] });
}
export {
  Home as default
};
