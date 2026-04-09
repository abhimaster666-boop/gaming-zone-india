import { r as reactExports, j as jsxRuntimeExports, p as useParams, t as useRouter, s as useInternetIdentity, D as useBackend, Q as useQueryClient, N as useQuery, q as useListing, ab as usePurchaseListing, ac as useConfirmDelivery, a as Link, B as Button, b as LoadingSpinner, K as ue, a4 as X, S as ShieldCheck, O as OrderStatus } from "./index-ClEAPcpS.js";
import { T as Textarea } from "./textarea-uI3VEfvV.js";
import { a as StatusBadge, C as Clock } from "./Badge-C1WDB7ps.js";
import { u as useStore } from "./useStore-BJfsvfJW.js";
import { L as Lock } from "./lock-FX4OvXGr.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-DcCFdRHq.js";
import { A as ArrowLeft, S as Shield } from "./shield-C0t-7x0H.js";
import { T as TriangleAlert } from "./triangle-alert-eJqdeyt5.js";
import { C as CircleCheck } from "./circle-check-C3DqEv2L.js";
import { M as MessageSquare } from "./message-square-OzU_0B4X.js";
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}
function formatDate(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function orderStatusVariant(status) {
  switch (status) {
    case OrderStatus.escrowed:
      return "info";
    case OrderStatus.confirmed:
      return "success";
    case OrderStatus.disputed:
      return "warning";
    case OrderStatus.refunded:
      return "danger";
    case OrderStatus.released:
      return "success";
    default:
      return "default";
  }
}
function orderStatusLabel(status) {
  switch (status) {
    case OrderStatus.escrowed:
      return "Payment in Escrow";
    case OrderStatus.confirmed:
      return "Delivery Confirmed";
    case OrderStatus.disputed:
      return "Under Dispute";
    case OrderStatus.refunded:
      return "Refunded";
    case OrderStatus.released:
      return "Payment Released";
    default:
      return String(status);
  }
}
function DisputeModal({ onClose, onSubmit, isLoading }) {
  const [reason, setReason] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm m-0 w-full h-full max-w-none max-h-none border-0 bg-transparent",
      "aria-labelledby": "dispute-modal-title",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.95 },
          transition: { duration: 0.18 },
          className: "w-full max-w-md bg-card border border-destructive/30 rounded-2xl p-6 shadow-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-destructive/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-destructive" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      id: "dispute-modal-title",
                      className: "font-display font-bold text-foreground text-base",
                      children: "Raise a Dispute"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Describe the issue clearly" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Close dispute modal",
                  className: "w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-destructive/5 border border-destructive/20 rounded-xl p-3 mb-4 text-xs text-muted-foreground leading-relaxed", children: [
              "Your payment is currently held safely in escrow. Once a dispute is raised, our team will review it within",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "3–5 business days" }),
              ". You have a",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "14-day window" }),
              " ",
              "from purchase to raise a dispute."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "dispute-reason",
                  className: "text-sm font-medium text-foreground",
                  children: "Reason for dispute"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "dispute-reason",
                  placeholder: "e.g. The seller has not transferred the account credentials after 48 hours…",
                  value: reason,
                  onChange: (e) => setReason(e.target.value),
                  rows: 4,
                  className: "resize-none bg-background border-border focus:border-accent text-sm",
                  "data-ocid": "dispute-reason-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                reason.trim().length,
                "/500 characters"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: onClose,
                  disabled: isLoading,
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold",
                  onClick: () => onSubmit(reason.trim()),
                  disabled: isLoading || reason.trim().length < 10,
                  "data-ocid": "dispute-submit-btn",
                  children: isLoading ? "Submitting…" : "Submit Dispute"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function EscrowBadge() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/10 border border-accent/25 text-accent text-xs font-semibold", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5" }),
    "Escrow Protected"
  ] });
}
function OrderSummary({
  listing,
  isPurchasing,
  onConfirmPurchase
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-accent mb-1", children: "Order Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-black text-foreground", children: "Confirm Your Purchase" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Review the details before proceeding to secure checkout" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
          listing.imageUrls[0] && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-video relative overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: listing.imageUrls[0],
                alt: listing.gameTitle,
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-4 text-xs font-bold uppercase tracking-widest text-accent", children: listing.gameTitle })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
            !listing.imageUrls[0] && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-accent", children: listing.gameTitle }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-black text-foreground", children: listing.rank }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Tier: ",
                listing.tier
              ] })
            ] }),
            listing.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed border-t border-border pt-3", children: listing.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-xl p-3 border border-border text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-1", children: "Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-black text-foreground", children: formatPrice(listing.price) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-xl p-3 border border-border text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-1", children: "Platform Fee" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-black text-foreground", children: "₹0" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Total Charged" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-display font-black text-foreground", children: formatPrice(listing.price) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/5 border border-accent/20 rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-foreground", children: "Escrow Protection" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "How your payment stays safe" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-xs text-muted-foreground", children: [
            "Your payment is held securely in escrow — not released to the seller yet",
            "You'll receive the account credentials from the seller after payment",
            "Confirm delivery only once you've successfully accessed the account",
            "If anything goes wrong, raise a dispute within 14 days for a full review"
          ].map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" }),
            point
          ] }, point)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            className: "w-full h-12 text-base font-bold btn-accent",
            onClick: onConfirmPurchase,
            disabled: isPurchasing,
            "data-ocid": "confirm-purchase-btn",
            children: isPurchasing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
              "Processing…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
              "Confirm Purchase — Escrow Protected"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "By confirming, you agree to our buyer protection policy. Funds are released to the seller only after your confirmation." })
      ]
    }
  );
}
function OrderActive({
  order,
  listing,
  onConfirmDelivery,
  onRaiseDispute,
  isConfirming
}) {
  const isDone = order.status === OrderStatus.confirmed || order.status === OrderStatus.released || order.status === OrderStatus.refunded;
  const canConfirm = order.status === OrderStatus.escrowed;
  const canDispute = order.status === OrderStatus.escrowed;
  const now = BigInt(Date.now()) * BigInt(1e6);
  const disputeDeadlinePassed = now > order.disputeDeadline;
  const statusBannerClass = (() => {
    if (order.status === OrderStatus.confirmed || order.status === OrderStatus.released)
      return "bg-green-500/8 border-green-500/20";
    if (order.status === OrderStatus.disputed)
      return "bg-yellow-500/8 border-yellow-500/20";
    if (order.status === OrderStatus.escrowed)
      return "bg-accent/8 border-accent/25";
    return "bg-muted/30 border-border";
  })();
  const statusIconClass = (() => {
    if (order.status === OrderStatus.confirmed || order.status === OrderStatus.released)
      return "bg-green-500/20";
    if (order.status === OrderStatus.disputed) return "bg-yellow-500/20";
    return "bg-accent/20";
  })();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-accent mb-1", children: "Your Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-black text-foreground", children: [
            "Order #",
            order.id.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            "Placed on ",
            formatDate(order.createdAt)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `rounded-2xl border p-5 flex items-center gap-4 ${statusBannerClass}`,
            "data-ocid": "order-status-banner",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${statusIconClass}`,
                  children: order.status === OrderStatus.escrowed ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-6 h-6 text-accent" }) : order.status === OrderStatus.confirmed || order.status === OrderStatus.released ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-6 h-6 text-green-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-6 h-6 text-yellow-400" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-base", children: orderStatusLabel(order.status) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatusBadge,
                    {
                      label: orderStatusLabel(order.status),
                      variant: orderStatusVariant(order.status)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  order.status === OrderStatus.escrowed && "Your funds are locked in escrow and will be released when you confirm delivery.",
                  order.status === OrderStatus.confirmed && "You have confirmed delivery. The seller will receive their payment soon.",
                  order.status === OrderStatus.released && "Payment has been released to the seller. Thank you!",
                  order.status === OrderStatus.disputed && "A dispute has been raised. Our team will review and respond within 3–5 business days.",
                  order.status === OrderStatus.refunded && "This order has been refunded to your account."
                ] })
              ] })
            ]
          }
        ),
        listing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "Account Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-accent mb-0.5", children: listing.gameTitle }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-foreground", children: listing.rank }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                "Tier: ",
                listing.tier
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-0.5", children: "Amount Paid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-display font-black text-foreground", children: formatPrice(order.price) })
            ] })
          ] })
        ] }),
        order.status === OrderStatus.escrowed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/5 border border-accent/20 rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Next Steps" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2 text-xs text-muted-foreground", children: [
            "Contact the seller to receive your account credentials",
            "Log in to the game account and verify it matches the listing",
            "Once satisfied, click “Confirm Delivery” to release payment",
            "If there's an issue, raise a dispute within 14 days of purchase"
          ].map((stepText, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5", children: i + 1 }),
            stepText
          ] }, stepText)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-1 border-t border-accent/15 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
            "Dispute deadline: ",
            formatDate(order.disputeDeadline)
          ] })
        ] }),
        !isDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "order-actions", children: [
          canConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "w-full h-12 text-base font-bold bg-green-600 hover:bg-green-500 text-white",
              onClick: onConfirmDelivery,
              disabled: isConfirming,
              "data-ocid": "confirm-delivery-btn",
              children: isConfirming ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
                "Confirming…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
                "Confirm Delivery — Release Payment"
              ] })
            }
          ),
          canDispute && !disputeDeadlinePassed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "w-full h-11 text-sm font-semibold border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive/60",
              onClick: onRaiseDispute,
              "data-ocid": "raise-dispute-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 mr-2" }),
                "Raise a Dispute"
              ]
            }
          ),
          canDispute && disputeDeadlinePassed && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "The 14-day dispute window for this order has passed." })
        ] }),
        isDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "w-full",
              "data-ocid": "back-to-market-btn",
              children: "Back to Market"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/buyer/history", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "w-full btn-accent",
              "data-ocid": "view-history-btn",
              children: "View Purchase History"
            }
          ) })
        ] })
      ]
    }
  );
}
function Checkout() {
  const { orderId } = useParams({ from: "/layout/checkout/$orderId" });
  const router = useRouter();
  const { identity } = useInternetIdentity();
  const { actor, isFetching: actorLoading } = useBackend();
  const qc = useQueryClient();
  const pendingListing = useStore((s) => s.pendingListing);
  const setPendingListing = useStore((s) => s.setPendingListing);
  const [step, setStep] = reactExports.useState("summary");
  const [activeOrder, setActiveOrder] = reactExports.useState(null);
  const [showDisputeModal, setShowDisputeModal] = reactExports.useState(false);
  const [isDisputeLoading, setIsDisputeLoading] = reactExports.useState(false);
  const { data: existingOrder, isLoading: orderLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !actorLoading
  });
  const { data: listing, isLoading: listingLoading } = useListing(
    BigInt(orderId)
  );
  const { data: orderListingFull } = useListing(
    activeOrder ? activeOrder.listingId : null
  );
  reactExports.useEffect(() => {
    if (existingOrder) {
      setActiveOrder(existingOrder);
      setStep("order");
    } else if (pendingListing) {
      setStep("summary");
    }
  }, [existingOrder, pendingListing]);
  const purchaseMutation = usePurchaseListing();
  const confirmMutation = useConfirmDelivery();
  const handleConfirmPurchase = async () => {
    if (!identity) {
      router.navigate({ to: "/auth" });
      return;
    }
    const listingId = (pendingListing == null ? void 0 : pendingListing.id) ?? BigInt(orderId);
    try {
      const order = await purchaseMutation.mutateAsync({ listingId });
      setActiveOrder(order);
      setStep("order");
      setPendingListing(null);
      qc.invalidateQueries({ queryKey: ["order", order.id.toString()] });
      ue.success("Purchase successful! Payment is now held in escrow.");
      router.navigate({
        to: "/checkout/$orderId",
        params: { orderId: order.id.toString() },
        replace: true
      });
    } catch {
      ue.error("Purchase failed. Please try again.");
    }
  };
  const handleConfirmDelivery = async () => {
    if (!activeOrder) return;
    try {
      const updated = await confirmMutation.mutateAsync(activeOrder.id);
      if (updated) {
        setActiveOrder(updated);
        qc.invalidateQueries({
          queryKey: ["order", activeOrder.id.toString()]
        });
        ue.success("Delivery confirmed! Payment has been released.");
      }
    } catch {
      ue.error("Failed to confirm delivery. Please try again.");
    }
  };
  const handleSubmitDispute = async (reason) => {
    if (!activeOrder || !actor) return;
    setIsDisputeLoading(true);
    try {
      const dispute = await actor.raiseDispute(activeOrder.id, reason);
      if (dispute) {
        setShowDisputeModal(false);
        qc.invalidateQueries({
          queryKey: ["order", activeOrder.id.toString()]
        });
        const updated = await actor.getOrder(activeOrder.id);
        if (updated) setActiveOrder(updated);
        ue.success("Dispute raised. Our team will review within 3–5 days.");
      } else {
        ue.error(
          "Could not raise dispute. Please check the dispute window."
        );
      }
    } catch {
      ue.error("Failed to raise dispute. Please try again.");
    } finally {
      setIsDisputeLoading(false);
    }
  };
  const isLoading = actorLoading || orderLoading || step === "summary" && listingLoading && !pendingListing;
  if (!identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "checkout-auth-gate",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl mb-2 text-foreground", children: "Login Required" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs", children: "You need to be logged in to make a purchase or view your orders." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "btn-accent",
              "data-ocid": "login-cta-btn",
              children: "Login / Register"
            }
          ) })
        ]
      }
    );
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Loading order details…" }) });
  }
  const displayListing = pendingListing ?? listing ?? orderListingFull ?? null;
  if (step === "summary" && !displayListing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "checkout-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🔍" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl mb-2 text-foreground", children: "Listing Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "This listing may have been sold or removed." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/listings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", children: "Back to Market" }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showDisputeModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DisputeModal,
      {
        onClose: () => setShowDisputeModal(false),
        onSubmit: handleSubmitDispute,
        isLoading: isDisputeLoading
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/listings",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors",
          "data-ocid": "back-to-listings",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            " Back to Market"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 mb-8",
          "aria-label": "Checkout progress",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${step === "summary" ? "bg-accent text-card" : "bg-muted/60 text-muted-foreground line-through"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "1" }),
                  " Order Summary"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${step === "order" ? "bg-accent text-card" : "bg-muted/60 text-muted-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "2" }),
                  " Payment Held"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(EscrowBadge, {})
          ]
        }
      ),
      step === "summary" && displayListing && /* @__PURE__ */ jsxRuntimeExports.jsx(
        OrderSummary,
        {
          listing: displayListing,
          isPurchasing: purchaseMutation.isPending,
          onConfirmPurchase: handleConfirmPurchase
        }
      ),
      step === "order" && activeOrder && /* @__PURE__ */ jsxRuntimeExports.jsx(
        OrderActive,
        {
          order: activeOrder,
          listing: orderListingFull ?? displayListing,
          onConfirmDelivery: handleConfirmDelivery,
          onRaiseDispute: () => setShowDisputeModal(true),
          isConfirming: confirmMutation.isPending
        }
      )
    ] })
  ] });
}
export {
  Checkout as default
};
