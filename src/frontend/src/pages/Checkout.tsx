import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams, useRouter } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Lock,
  MessageSquare,
  Shield,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { ListingPublic, OrderPublic } from "../backend";
import { OrderStatus } from "../backend";
import { StatusBadge } from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBackend } from "../hooks/useBackend";
import {
  useConfirmDelivery,
  useListing,
  usePurchaseListing,
} from "../hooks/useListings";
import { useStore } from "../store/useStore";

function formatPrice(price: bigint): string {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function orderStatusVariant(
  status: OrderStatus,
): "success" | "warning" | "danger" | "info" | "default" {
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

function orderStatusLabel(status: OrderStatus): string {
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

// --- Dispute Modal ---
interface DisputeModalProps {
  onClose: () => void;
  onSubmit: (reason: string) => void;
  isLoading: boolean;
}

function DisputeModal({ onClose, onSubmit, isLoading }: DisputeModalProps) {
  const [reason, setReason] = useState("");

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm m-0 w-full h-full max-w-none max-h-none border-0 bg-transparent"
      aria-labelledby="dispute-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-md bg-card border border-destructive/30 rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-destructive/15 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h2
                id="dispute-modal-title"
                className="font-display font-bold text-foreground text-base"
              >
                Raise a Dispute
              </h2>
              <p className="text-xs text-muted-foreground">
                Describe the issue clearly
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dispute modal"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-3 mb-4 text-xs text-muted-foreground leading-relaxed">
          Your payment is currently held safely in escrow. Once a dispute is
          raised, our team will review it within{" "}
          <span className="text-foreground font-semibold">
            3–5 business days
          </span>
          . You have a{" "}
          <span className="text-foreground font-semibold">14-day window</span>{" "}
          from purchase to raise a dispute.
        </div>

        <div className="space-y-2 mb-5">
          <label
            htmlFor="dispute-reason"
            className="text-sm font-medium text-foreground"
          >
            Reason for dispute
          </label>
          <Textarea
            id="dispute-reason"
            placeholder="e.g. The seller has not transferred the account credentials after 48 hours…"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            className="resize-none bg-background border-border focus:border-accent text-sm"
            data-ocid="dispute-reason-input"
          />
          <p className="text-xs text-muted-foreground">
            {reason.trim().length}/500 characters
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold"
            onClick={() => onSubmit(reason.trim())}
            disabled={isLoading || reason.trim().length < 10}
            data-ocid="dispute-submit-btn"
          >
            {isLoading ? "Submitting…" : "Submit Dispute"}
          </Button>
        </div>
      </motion.div>
    </dialog>
  );
}

// --- EscrowBadge ---
function EscrowBadge() {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/10 border border-accent/25 text-accent text-xs font-semibold">
      <Shield className="w-3.5 h-3.5" />
      Escrow Protected
    </div>
  );
}

// --- Step 1: Order Summary ---
interface OrderSummaryProps {
  listing: ListingPublic;
  isPurchasing: boolean;
  onConfirmPurchase: () => void;
}

function OrderSummary({
  listing,
  isPurchasing,
  onConfirmPurchase,
}: OrderSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-accent mb-1">
          Order Summary
        </div>
        <h1 className="text-2xl font-display font-black text-foreground">
          Confirm Your Purchase
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review the details before proceeding to secure checkout
        </p>
      </div>

      {/* Listing card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {listing.imageUrls[0] && (
          <div className="aspect-video relative overflow-hidden">
            <img
              src={listing.imageUrls[0]}
              alt={listing.gameTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            <div className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-widest text-accent">
              {listing.gameTitle}
            </div>
          </div>
        )}
        <div className="p-5 space-y-4">
          {!listing.imageUrls[0] && (
            <div className="text-xs font-bold uppercase tracking-widest text-accent">
              {listing.gameTitle}
            </div>
          )}
          <div>
            <h2 className="text-xl font-display font-black text-foreground">
              {listing.rank}
            </h2>
            <p className="text-sm text-muted-foreground">
              Tier: {listing.tier}
            </p>
          </div>

          {listing.description && (
            <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
              {listing.description}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="bg-background rounded-xl p-3 border border-border text-center">
              <div className="text-xs text-muted-foreground mb-1">Price</div>
              <div className="text-lg font-display font-black text-foreground">
                {formatPrice(listing.price)}
              </div>
            </div>
            <div className="bg-background rounded-xl p-3 border border-border text-center">
              <div className="text-xs text-muted-foreground mb-1">
                Platform Fee
              </div>
              <div className="text-lg font-display font-black text-foreground">
                ₹0
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              Total Charged
            </span>
            <span className="text-xl font-display font-black text-foreground">
              {formatPrice(listing.price)}
            </span>
          </div>
        </div>
      </div>

      {/* Escrow explanation */}
      <div className="bg-accent/5 border border-accent/20 rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
            <Lock className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">
              Escrow Protection
            </div>
            <div className="text-xs text-muted-foreground">
              How your payment stays safe
            </div>
          </div>
        </div>
        <ul className="space-y-2 text-xs text-muted-foreground">
          {[
            "Your payment is held securely in escrow — not released to the seller yet",
            "You'll receive the account credentials from the seller after payment",
            "Confirm delivery only once you've successfully accessed the account",
            "If anything goes wrong, raise a dispute within 14 days for a full review",
          ].map((point) => (
            <li key={point} className="flex items-start gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <Button
        type="button"
        className="w-full h-12 text-base font-bold btn-accent"
        onClick={onConfirmPurchase}
        disabled={isPurchasing}
        data-ocid="confirm-purchase-btn"
      >
        {isPurchasing ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            Processing…
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Confirm Purchase — Escrow Protected
          </span>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        By confirming, you agree to our buyer protection policy. Funds are
        released to the seller only after your confirmation.
      </p>
    </motion.div>
  );
}

// --- Step 2: Order Active ---
interface OrderActiveProps {
  order: OrderPublic;
  listing: ListingPublic | null;
  onConfirmDelivery: () => void;
  onRaiseDispute: () => void;
  isConfirming: boolean;
}

function OrderActive({
  order,
  listing,
  onConfirmDelivery,
  onRaiseDispute,
  isConfirming,
}: OrderActiveProps) {
  const isDone =
    order.status === OrderStatus.confirmed ||
    order.status === OrderStatus.released ||
    order.status === OrderStatus.refunded;

  const canConfirm = order.status === OrderStatus.escrowed;
  const canDispute = order.status === OrderStatus.escrowed;
  const now = BigInt(Date.now()) * BigInt(1_000_000);
  const disputeDeadlinePassed = now > order.disputeDeadline;

  const statusBannerClass = (() => {
    if (
      order.status === OrderStatus.confirmed ||
      order.status === OrderStatus.released
    )
      return "bg-green-500/8 border-green-500/20";
    if (order.status === OrderStatus.disputed)
      return "bg-yellow-500/8 border-yellow-500/20";
    if (order.status === OrderStatus.escrowed)
      return "bg-accent/8 border-accent/25";
    return "bg-muted/30 border-border";
  })();

  const statusIconClass = (() => {
    if (
      order.status === OrderStatus.confirmed ||
      order.status === OrderStatus.released
    )
      return "bg-green-500/20";
    if (order.status === OrderStatus.disputed) return "bg-yellow-500/20";
    return "bg-accent/20";
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-accent mb-1">
          Your Order
        </div>
        <h1 className="text-2xl font-display font-black text-foreground">
          Order #{order.id.toString()}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Placed on {formatDate(order.createdAt)}
        </p>
      </div>

      {/* Status banner */}
      <div
        className={`rounded-2xl border p-5 flex items-center gap-4 ${statusBannerClass}`}
        data-ocid="order-status-banner"
      >
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${statusIconClass}`}
        >
          {order.status === OrderStatus.escrowed ? (
            <Lock className="w-6 h-6 text-accent" />
          ) : order.status === OrderStatus.confirmed ||
            order.status === OrderStatus.released ? (
            <CheckCircle2 className="w-6 h-6 text-green-400" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-display font-bold text-foreground text-base">
              {orderStatusLabel(order.status)}
            </span>
            <StatusBadge
              label={orderStatusLabel(order.status)}
              variant={orderStatusVariant(order.status)}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {order.status === OrderStatus.escrowed &&
              "Your funds are locked in escrow and will be released when you confirm delivery."}
            {order.status === OrderStatus.confirmed &&
              "You have confirmed delivery. The seller will receive their payment soon."}
            {order.status === OrderStatus.released &&
              "Payment has been released to the seller. Thank you!"}
            {order.status === OrderStatus.disputed &&
              "A dispute has been raised. Our team will review and respond within 3–5 business days."}
            {order.status === OrderStatus.refunded &&
              "This order has been refunded to your account."}
          </p>
        </div>
      </div>

      {/* Listing summary */}
      {listing && (
        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Account Details
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-accent mb-0.5">
                {listing.gameTitle}
              </div>
              <div className="font-display font-bold text-foreground">
                {listing.rank}
              </div>
              <div className="text-xs text-muted-foreground">
                Tier: {listing.tier}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground mb-0.5">
                Amount Paid
              </div>
              <div className="text-xl font-display font-black text-foreground">
                {formatPrice(order.price)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Escrow guidance for active orders */}
      {order.status === OrderStatus.escrowed && (
        <div className="bg-accent/5 border border-accent/20 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-foreground">
              Next Steps
            </span>
          </div>
          <ol className="space-y-2 text-xs text-muted-foreground">
            {[
              "Contact the seller to receive your account credentials",
              "Log in to the game account and verify it matches the listing",
              "Once satisfied, click \u201CConfirm Delivery\u201D to release payment",
              "If there's an issue, raise a dispute within 14 days of purchase",
            ].map((stepText, i) => (
              <li key={stepText} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {stepText}
              </li>
            ))}
          </ol>

          <div className="flex items-center gap-1.5 pt-1 border-t border-accent/15 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            Dispute deadline: {formatDate(order.disputeDeadline)}
          </div>
        </div>
      )}

      {/* Action buttons */}
      {!isDone && (
        <div className="space-y-3" data-ocid="order-actions">
          {canConfirm && (
            <Button
              type="button"
              className="w-full h-12 text-base font-bold bg-green-600 hover:bg-green-500 text-white"
              onClick={onConfirmDelivery}
              disabled={isConfirming}
              data-ocid="confirm-delivery-btn"
            >
              {isConfirming ? (
                <span className="flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  Confirming…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Confirm Delivery — Release Payment
                </span>
              )}
            </Button>
          )}

          {canDispute && !disputeDeadlinePassed && (
            <Button
              type="button"
              variant="outline"
              className="w-full h-11 text-sm font-semibold border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive/60"
              onClick={onRaiseDispute}
              data-ocid="raise-dispute-btn"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Raise a Dispute
            </Button>
          )}

          {canDispute && disputeDeadlinePassed && (
            <p className="text-center text-xs text-muted-foreground">
              The 14-day dispute window for this order has passed.
            </p>
          )}
        </div>
      )}

      {isDone && (
        <div className="flex gap-3">
          <Link to="/listings" className="flex-1">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              data-ocid="back-to-market-btn"
            >
              Back to Market
            </Button>
          </Link>
          <Link to="/buyer/history" className="flex-1">
            <Button
              type="button"
              className="w-full btn-accent"
              data-ocid="view-history-btn"
            >
              View Purchase History
            </Button>
          </Link>
        </div>
      )}
    </motion.div>
  );
}

// --- Main Checkout Page ---
export default function Checkout() {
  const { orderId } = useParams({ from: "/layout/checkout/$orderId" });
  const router = useRouter();
  const { identity } = useInternetIdentity();
  const { actor, isFetching: actorLoading } = useBackend();
  const qc = useQueryClient();

  const pendingListing = useStore((s) => s.pendingListing);
  const setPendingListing = useStore((s) => s.setPendingListing);

  const [step, setStep] = useState<"summary" | "order">("summary");
  const [activeOrder, setActiveOrder] = useState<OrderPublic | null>(null);
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [isDisputeLoading, setIsDisputeLoading] = useState(false);

  // Try fetching as an existing order
  const { data: existingOrder, isLoading: orderLoading } =
    useQuery<OrderPublic | null>({
      queryKey: ["order", orderId],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getOrder(BigInt(orderId));
      },
      enabled: !!actor && !actorLoading,
    });

  // Also fetch as a listing (for the purchase flow from listing detail)
  const { data: listing, isLoading: listingLoading } = useListing(
    BigInt(orderId),
  );

  // Fetch the listing linked to an existing order
  const { data: orderListingFull } = useListing(
    activeOrder ? activeOrder.listingId : null,
  );

  // Resolve what to show
  useEffect(() => {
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
    const listingId = pendingListing?.id ?? BigInt(orderId);
    try {
      const order = await purchaseMutation.mutateAsync({ listingId });
      setActiveOrder(order);
      setStep("order");
      setPendingListing(null);
      qc.invalidateQueries({ queryKey: ["order", order.id.toString()] });
      toast.success("Purchase successful! Payment is now held in escrow.");
      router.navigate({
        to: "/checkout/$orderId",
        params: { orderId: order.id.toString() },
        replace: true,
      });
    } catch {
      toast.error("Purchase failed. Please try again.");
    }
  };

  const handleConfirmDelivery = async () => {
    if (!activeOrder) return;
    try {
      const updated = await confirmMutation.mutateAsync(activeOrder.id);
      if (updated) {
        setActiveOrder(updated);
        qc.invalidateQueries({
          queryKey: ["order", activeOrder.id.toString()],
        });
        toast.success("Delivery confirmed! Payment has been released.");
      }
    } catch {
      toast.error("Failed to confirm delivery. Please try again.");
    }
  };

  const handleSubmitDispute = async (reason: string) => {
    if (!activeOrder || !actor) return;
    setIsDisputeLoading(true);
    try {
      const dispute = await actor.raiseDispute(activeOrder.id, reason);
      if (dispute) {
        setShowDisputeModal(false);
        qc.invalidateQueries({
          queryKey: ["order", activeOrder.id.toString()],
        });
        const updated = await actor.getOrder(activeOrder.id);
        if (updated) setActiveOrder(updated);
        toast.success("Dispute raised. Our team will review within 3–5 days.");
      } else {
        toast.error(
          "Could not raise dispute. Please check the dispute window.",
        );
      }
    } catch {
      toast.error("Failed to raise dispute. Please try again.");
    } finally {
      setIsDisputeLoading(false);
    }
  };

  const isLoading =
    actorLoading ||
    orderLoading ||
    (step === "summary" && listingLoading && !pendingListing);

  // Gate unauthenticated users
  if (!identity) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center py-20 text-center"
        data-ocid="checkout-auth-gate"
      >
        <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-4">
          <Lock className="w-8 h-8 text-accent" />
        </div>
        <h2 className="font-display font-bold text-xl mb-2 text-foreground">
          Login Required
        </h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-xs">
          You need to be logged in to make a purchase or view your orders.
        </p>
        <Link to="/auth">
          <Button
            type="button"
            className="btn-accent"
            data-ocid="login-cta-btn"
          >
            Login / Register
          </Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <LoadingSpinner label="Loading order details…" />
      </div>
    );
  }

  const displayListing = pendingListing ?? listing ?? orderListingFull ?? null;

  if (step === "summary" && !displayListing) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center py-20 text-center"
        data-ocid="checkout-not-found"
      >
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="font-display font-bold text-xl mb-2 text-foreground">
          Listing Not Found
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          This listing may have been sold or removed.
        </p>
        <Link to="/listings">
          <Button type="button" variant="outline">
            Back to Market
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {showDisputeModal && (
          <DisputeModal
            onClose={() => setShowDisputeModal(false)}
            onSubmit={handleSubmitDispute}
            isLoading={isDisputeLoading}
          />
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link
          to="/listings"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          data-ocid="back-to-listings"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Market
        </Link>

        {/* Progress stepper */}
        <div
          className="flex items-center gap-3 mb-8"
          aria-label="Checkout progress"
        >
          <div
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
              step === "summary"
                ? "bg-accent text-card"
                : "bg-muted/60 text-muted-foreground line-through"
            }`}
          >
            <span>1</span> Order Summary
          </div>
          <div className="h-px flex-1 bg-border" />
          <div
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
              step === "order"
                ? "bg-accent text-card"
                : "bg-muted/60 text-muted-foreground"
            }`}
          >
            <span>2</span> Payment Held
          </div>
          <EscrowBadge />
        </div>

        {step === "summary" && displayListing && (
          <OrderSummary
            listing={displayListing}
            isPurchasing={purchaseMutation.isPending}
            onConfirmPurchase={handleConfirmPurchase}
          />
        )}

        {step === "order" && activeOrder && (
          <OrderActive
            order={activeOrder}
            listing={orderListingFull ?? displayListing}
            onConfirmDelivery={handleConfirmDelivery}
            onRaiseDispute={() => setShowDisputeModal(true)}
            isConfirming={confirmMutation.isPending}
          />
        )}
      </div>
    </>
  );
}
