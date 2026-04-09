import { r as reactExports, j as jsxRuntimeExports, o as Primitive, m as cn, p as useParams, q as useListing, s as useInternetIdentity, t as useRouter, v as useUserProfile, w as useSellerRatingSummary, x as useSellerReviews, a as Link, B as Button, y as SellerStatus, S as ShieldCheck, U as User } from "./index-ClEAPcpS.js";
import { S as Skeleton } from "./skeleton-1TF2DzIB.js";
import { C as Clock, S as SellerBadge, a as StatusBadge } from "./Badge-C1WDB7ps.js";
import { S as StarRating } from "./StarRating-Dr4SWInR.js";
import { u as useStore } from "./useStore-BJfsvfJW.js";
import { A as ArrowLeft, S as Shield } from "./shield-C0t-7x0H.js";
import { m as motion } from "./proxy-DcCFdRHq.js";
import { L as Lock } from "./lock-FX4OvXGr.js";
import { M as MessageSquare } from "./message-square-OzU_0B4X.js";
import { S as Star } from "./star-N-Sj8Eok.js";
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}
function timeAgo(ts) {
  const diff = Date.now() - Number(ts) / 1e6;
  const days = Math.floor(diff / 864e5);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}
const GAME_GRADIENTS = {
  BGMI: "from-orange-900/60 via-orange-800/30 to-background",
  Valorant: "from-red-900/60 via-red-800/30 to-background",
  "Free Fire": "from-yellow-900/60 via-yellow-800/30 to-background",
  "Free Fire Max": "from-yellow-900/60 via-yellow-800/30 to-background",
  "PUBG Mobile": "from-blue-900/60 via-blue-800/30 to-background",
  "COD Mobile": "from-green-900/60 via-green-800/30 to-background"
};
function ImageGallery({
  urls,
  gameTitle
}) {
  const gradient = GAME_GRADIENTS[gameTitle] ?? "from-accent/20 via-accent/10 to-background";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br ${gradient} aspect-video flex items-center justify-center`,
      children: [
        urls[0] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: urls[0],
            alt: gameTitle,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 opacity-30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-7xl font-display font-black tracking-widest select-none", children: gameTitle.slice(0, 4).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "No Preview" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-accent/80", children: gameTitle }) })
      ]
    }
  );
}
function ListingDetail() {
  const { id } = useParams({ from: "/layout/listings/$id" });
  const { data: listing, isLoading } = useListing(BigInt(id));
  const { identity, login } = useInternetIdentity();
  const setPendingListing = useStore((s) => s.setPendingListing);
  const router = useRouter();
  const sellerId = listing == null ? void 0 : listing.sellerId;
  const { data: sellerProfile } = useUserProfile(sellerId);
  const { data: ratingSummary } = useSellerRatingSummary(sellerId);
  const { data: reviews } = useSellerReviews(sellerId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32 mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" })
        ] })
      ] })
    ] });
  }
  if (!listing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 flex flex-col items-center justify-center py-24 text-center",
        "data-ocid": "listing-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4 select-none", children: "😢" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl mb-2", children: "Listing Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "This account may have been sold or removed." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", className: "btn-accent", children: "← Back to Market" }) })
        ]
      }
    );
  }
  const handleBuy = () => {
    if (!identity) {
      login();
      return;
    }
    setPendingListing(listing);
    router.navigate({
      to: "/checkout/$orderId",
      params: { orderId: listing.id.toString() }
    });
  };
  const isVerified = (sellerProfile == null ? void 0 : sellerProfile.sellerStatus) === SellerStatus.verified;
  const avgRating = (ratingSummary == null ? void 0 : ratingSummary.averageRating) ?? 0;
  const totalReviews = Number((ratingSummary == null ? void 0 : ratingSummary.totalReviews) ?? 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/listings",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors",
        "data-ocid": "listing-back-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to Market"
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35 },
          className: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ImageGallery,
                {
                  urls: listing.imageUrls,
                  gameTitle: listing.gameTitle
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
                {
                  icon: Shield,
                  label: "Escrow Protected",
                  color: "text-accent"
                },
                {
                  icon: ShieldCheck,
                  label: "Verified Platform",
                  color: "text-yellow-400"
                },
                {
                  icon: Clock,
                  label: "14-Day Dispute",
                  color: "text-green-400"
                }
              ].map(({ icon: Icon, label, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center gap-1.5 p-3 bg-card border border-border rounded-xl text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-muted-foreground leading-tight", children: label })
                  ]
                },
                label
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-accent mb-1.5", children: listing.gameTitle }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-display font-black text-foreground leading-tight", children: listing.rank }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                  "Tier: ",
                  listing.tier
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: listing.description || "Premium gaming account available for purchase." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SellerBadge,
                  {
                    status: isVerified ? SellerStatus.verified : SellerStatus.unverified
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { label: "Escrow Protected", variant: "info" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { label: "14-Day Dispute", variant: "success" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-secondary/40 border border-border rounded-xl p-4 flex items-center gap-3",
                  "data-ocid": "seller-info",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-primary-foreground/70" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground truncate", children: (sellerProfile == null ? void 0 : sellerProfile.displayName) ?? (sellerProfile == null ? void 0 : sellerProfile.username) ?? "Seller" }),
                        isVerified && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SellerBadge,
                          {
                            status: SellerStatus.verified,
                            className: "text-[10px] py-0.5 px-2"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: avgRating, size: "sm" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                          avgRating.toFixed(1),
                          " (",
                          totalReviews,
                          " review",
                          totalReviews !== 1 ? "s" : "",
                          ")"
                        ] })
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 border-accent/20 glow-cyan-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-baseline gap-2 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-display font-black text-foreground", children: formatPrice(listing.price) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 text-accent" }),
                  "Payment held in escrow — released only after you confirm"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    className: "btn-accent w-full h-12 text-base font-bold",
                    onClick: handleBuy,
                    "data-ocid": "listing-buy-btn",
                    children: identity ? "Buy Now — Escrow Protected" : "Login to Buy"
                  }
                ),
                !identity && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground mt-2", children: "You need to log in with Internet Identity to purchase" })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-8" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4 },
          "data-ocid": "seller-reviews",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-5 h-5 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold uppercase tracking-wide", children: "Seller Reviews" })
              ] }),
              totalReviews > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-yellow-400 fill-yellow-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold", children: avgRating.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "(",
                  totalReviews,
                  ")"
                ] })
              ] })
            ] }),
            !reviews ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 mb-1.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" })
                ]
              },
              i
            )) }) : reviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-12 text-center bg-card/50 border border-border rounded-2xl",
                "data-ocid": "reviews-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-8 h-8 text-muted-foreground/30 mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No reviews yet for this seller" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: reviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: -12 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.07, duration: 0.3 },
                className: "bg-card border border-border rounded-xl p-4",
                "data-ocid": "review-item",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary-foreground/60" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StarRating,
                          {
                            rating: Number(review.rating),
                            size: "sm"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground", children: [
                          Number(review.rating),
                          "/5"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: timeAgo(review.createdAt) })
                    ] }),
                    review.comment && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed break-words", children: review.comment })
                  ] })
                ] })
              },
              review.id.toString()
            )) })
          ]
        }
      )
    ] })
  ] });
}
export {
  ListingDetail as default
};
