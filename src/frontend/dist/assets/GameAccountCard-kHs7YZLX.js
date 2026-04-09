import { c as createLucideIcon, j as jsxRuntimeExports, n as Badge, m as cn, S as ShieldCheck, a as Link, B as Button } from "./index-ClEAPcpS.js";
import { L as Lock } from "./lock-FX4OvXGr.js";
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
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode);
const GAME_COLORS = {
  BGMI: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
  Valorant: "from-red-500/20 to-red-600/10 border-red-500/30",
  "Free Fire": "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
  "Free Fire Max": "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
  "PUBG Mobile": "from-blue-500/20 to-blue-600/10 border-blue-500/30",
  "COD Mobile": "from-green-500/20 to-green-600/10 border-green-500/30"
};
const RANK_COLORS = {
  Conqueror: "text-yellow-400",
  Ace: "text-orange-400",
  Platinum: "text-cyan-400",
  Radiant: "text-red-400",
  Grandmaster: "text-amber-400",
  Master: "text-purple-400",
  Diamond: "text-blue-400",
  Gold: "text-yellow-500"
};
const gameColor = (title) => GAME_COLORS[title] ?? "from-accent/10 to-accent/5 border-accent/20";
const rankColor = (rank) => {
  const key = Object.keys(RANK_COLORS).find(
    (r) => rank.toLowerCase().includes(r.toLowerCase())
  );
  return key ? RANK_COLORS[key] : "text-foreground";
};
function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}
function GameAccountCard({
  listing,
  sellerVerified,
  className
}) {
  const imageUrl = listing.imageUrls[0] ?? "/assets/images/placeholder.svg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "card-elevated group relative flex flex-col overflow-hidden bg-card rounded-xl border border-border hover:border-accent/40 transition-smooth",
        className
      ),
      "data-ocid": "listing-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "relative h-28 bg-gradient-to-br overflow-hidden",
              gameColor(listing.gameTitle)
            ),
            children: [
              listing.imageUrls[0] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: imageUrl,
                  alt: listing.gameTitle,
                  className: "w-full h-full object-cover opacity-70"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-black tracking-widest opacity-30 select-none", children: listing.gameTitle.slice(0, 4).toUpperCase() }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "bg-black/60 border-white/20 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm px-2 py-0.5",
                  children: listing.gameTitle
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-smooth opacity-0 group-hover:opacity-100",
                  "aria-label": "Add to wishlist",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5 text-white" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col p-4 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-sm font-display font-black uppercase tracking-wide",
                  rankColor(listing.rank)
                ),
                children: listing.rank
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "• Tier: ",
              listing.tier
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: listing.description || `Level account with ${listing.rank} rank` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 mt-1", children: [
            sellerVerified && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] font-semibold text-yellow-400", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-yellow-400" }),
              "VERIFIED SELLER"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] font-semibold text-accent", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }),
              "ESCROW PROTECTION"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-3 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground block", children: "INR" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-display font-black text-foreground", children: formatPrice(listing.price) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings/$id", params: { id: listing.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "btn-accent text-xs px-4 h-8",
                "data-ocid": "listing-card-view-btn",
                children: "VIEW DETAILS"
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
export {
  GameAccountCard as G
};
