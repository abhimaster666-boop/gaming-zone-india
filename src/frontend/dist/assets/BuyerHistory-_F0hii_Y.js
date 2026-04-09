import { c as createLucideIcon, s as useInternetIdentity, V as useBuyerOrders, z as useNavigate, r as reactExports, j as jsxRuntimeExports, b as LoadingSpinner, O as OrderStatus, d as ShoppingBag, a as Link, B as Button, q as useListing, W as useCreateReview, K as ue } from "./index-ClEAPcpS.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-WE3tunRj.js";
import { S as Skeleton } from "./skeleton-1TF2DzIB.js";
import { T as Textarea } from "./textarea-uI3VEfvV.js";
import { a as StatusBadge } from "./Badge-C1WDB7ps.js";
import { S as StarRating } from "./StarRating-Dr4SWInR.js";
import { m as motion } from "./proxy-DcCFdRHq.js";
import { T as TriangleAlert } from "./triangle-alert-eJqdeyt5.js";
import { M as MessageSquare } from "./message-square-OzU_0B4X.js";
import "./star-N-Sj8Eok.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function getOrderStatusVariant(status) {
  switch (status) {
    case OrderStatus.confirmed:
    case OrderStatus.released:
      return "success";
    case OrderStatus.disputed:
      return "danger";
    case OrderStatus.escrowed:
      return "warning";
    case OrderStatus.refunded:
      return "info";
    default:
      return "default";
  }
}
function getOrderStatusLabel(status) {
  switch (status) {
    case OrderStatus.escrowed:
      return "In Escrow";
    case OrderStatus.confirmed:
      return "Confirmed";
    case OrderStatus.disputed:
      return "Disputed";
    case OrderStatus.refunded:
      return "Refunded";
    case OrderStatus.released:
      return "Released";
    default:
      return status;
  }
}
function ReviewModal({
  orderId,
  listingTitle,
  open,
  onClose
}) {
  const { mutateAsync: createReview, isPending } = useCreateReview();
  const [rating, setRating] = reactExports.useState(5);
  const [comment, setComment] = reactExports.useState("");
  const handleSubmit = async () => {
    if (!comment.trim()) {
      ue.error("Please write a comment before submitting.");
      return;
    }
    try {
      await createReview({
        orderId,
        comment: comment.trim(),
        rating: BigInt(rating)
      });
      ue.success("Review submitted! Thank you for your feedback.");
      setComment("");
      setRating(5);
      onClose();
    } catch {
      ue.error("Failed to submit review. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-md",
      "data-ocid": "review-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-black text-lg", children: "Leave a Review" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: listingTitle }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2", children: "Your Rating" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StarRating,
              {
                rating,
                interactive: true,
                onChange: setRating,
                size: "lg",
                "data-ocid": "review-star-rating"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2", children: "Your Comment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                placeholder: "Describe your experience with this seller...",
                value: comment,
                onChange: (e) => setComment(e.target.value),
                rows: 4,
                className: "resize-none bg-background border-input",
                "data-ocid": "review-comment-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "btn-accent flex-1",
                onClick: handleSubmit,
                disabled: isPending || !comment.trim(),
                "data-ocid": "review-submit-btn",
                children: isPending ? "Submitting..." : "Submit Review"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "border-border",
                onClick: onClose,
                "data-ocid": "review-cancel-btn",
                children: "Cancel"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function OrderCard({ order, index }) {
  const [reviewOpen, setReviewOpen] = reactExports.useState(false);
  const { data: listing } = useListing(order.listingId);
  const listingTitle = listing ? `${listing.gameTitle} — ${listing.tier} ${listing.rank}` : `Listing #${order.listingId.toString()}`;
  const gameTitle = (listing == null ? void 0 : listing.gameTitle) ?? "Gaming Account";
  const isEscrowed = order.status === OrderStatus.escrowed;
  const isConfirmed = order.status === OrderStatus.confirmed || order.status === OrderStatus.released;
  const isDisputed = order.status === OrderStatus.disputed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: index * 0.07 },
        className: "bg-card border border-border rounded-xl p-5 hover:border-accent/30 transition-colors",
        "data-ocid": "buyer-order-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
                  "#",
                  order.id.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    label: getOrderStatusLabel(order.status),
                    variant: getOrderStatusVariant(order.status)
                  }
                ),
                isDisputed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-destructive", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                  "Under Review"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-base leading-tight truncate",
                  title: listingTitle,
                  children: listingTitle
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: gameTitle }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
                  formatDate(order.createdAt)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-sm text-foreground", children: formatPrice(order.price) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2", children: [
              isEscrowed && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/checkout/$orderId",
                  params: { orderId: order.id.toString() },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      className: "btn-accent text-xs h-8 gap-1.5",
                      "data-ocid": "buyer-view-checkout",
                      children: [
                        "View Checkout",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                      ]
                    }
                  )
                }
              ),
              isConfirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  className: "border-accent/40 text-accent hover:bg-accent/10 text-xs h-8 gap-1.5",
                  onClick: () => setReviewOpen(true),
                  "data-ocid": "buyer-review-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3 h-3" }),
                    "Leave Review"
                  ]
                }
              )
            ] })
          ] }),
          isDisputed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 pt-3 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "A dispute has been raised for this order. Our team is reviewing it. You'll be notified when it's resolved." }) })
        ]
      }
    ),
    isConfirmed && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ReviewModal,
      {
        orderId: order.id,
        listingTitle,
        open: reviewOpen,
        onClose: () => setReviewOpen(false)
      }
    )
  ] });
}
function OrdersSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-56" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-28 rounded-lg" })
  ] }) }, i)) });
}
function BuyerHistory() {
  const { identity } = useInternetIdentity();
  const { data: orders, isLoading } = useBuyerOrders();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!identity) {
      navigate({ to: "/auth" });
    }
  }, [identity, navigate]);
  if (!identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Redirecting to login..." }) });
  }
  const statusCounts = {
    escrowed: (orders == null ? void 0 : orders.filter((o) => o.status === OrderStatus.escrowed).length) ?? 0,
    confirmed: (orders == null ? void 0 : orders.filter(
      (o) => o.status === OrderStatus.confirmed || o.status === OrderStatus.released
    ).length) ?? 0,
    disputed: (orders == null ? void 0 : orders.filter((o) => o.status === OrderStatus.disputed).length) ?? 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-black uppercase tracking-wide", children: "My Purchases" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground ml-12", children: [
        (orders == null ? void 0 : orders.length) ?? 0,
        " total orders"
      ] }),
      orders && orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-4 ml-12 flex-wrap", children: [
        statusCounts.escrowed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full", children: [
          statusCounts.escrowed,
          " in escrow"
        ] }),
        statusCounts.confirmed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full", children: [
          statusCounts.confirmed,
          " confirmed"
        ] }),
        statusCounts.disputed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold px-2.5 py-1 rounded-full", children: [
          statusCounts.disputed,
          " disputed"
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersSkeleton, {}) : orders && orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: orders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order, index: i }, order.id.toString())) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.35 },
        className: "text-center py-20 bg-card border border-border rounded-xl",
        "data-ocid": "buyer-orders-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-8 h-8 text-muted-foreground/40" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mb-1", children: "No purchases yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs mx-auto", children: "Discover verified gaming accounts across BGMI, Valorant, Free Fire and more." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              className: "btn-accent gap-2",
              "data-ocid": "buyer-empty-cta",
              children: [
                "Explore Market",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ]
      }
    )
  ] }) });
}
export {
  BuyerHistory as default
};
