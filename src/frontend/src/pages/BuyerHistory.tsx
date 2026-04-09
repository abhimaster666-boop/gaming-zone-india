import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { OrderPublic } from "../backend";
import { OrderStatus } from "../backend";
import { StatusBadge } from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import StarRating from "../components/StarRating";
import {
  useBuyerOrders,
  useCreateReview,
  useListing,
} from "../hooks/useListings";

function formatPrice(price: bigint): string {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getOrderStatusVariant(
  status: string,
): "success" | "warning" | "danger" | "info" | "default" {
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

function getOrderStatusLabel(status: string): string {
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

interface ReviewModalProps {
  orderId: bigint;
  listingTitle: string;
  open: boolean;
  onClose: () => void;
}

function ReviewModal({
  orderId,
  listingTitle,
  open,
  onClose,
}: ReviewModalProps) {
  const { mutateAsync: createReview, isPending } = useCreateReview();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!comment.trim()) {
      toast.error("Please write a comment before submitting.");
      return;
    }
    try {
      await createReview({
        orderId,
        comment: comment.trim(),
        rating: BigInt(rating),
      });
      toast.success("Review submitted! Thank you for your feedback.");
      setComment("");
      setRating(5);
      onClose();
    } catch {
      toast.error("Failed to submit review. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="review-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display font-black text-lg">
            Leave a Review
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-1">
          <p className="text-sm text-muted-foreground truncate">
            <span className="text-foreground font-medium">{listingTitle}</span>
          </p>

          <div>
            <p className="text-sm font-semibold mb-2">Your Rating</p>
            <StarRating
              rating={rating}
              interactive
              onChange={setRating}
              size="lg"
              data-ocid="review-star-rating"
            />
          </div>

          <div>
            <p className="text-sm font-semibold mb-2">Your Comment</p>
            <Textarea
              placeholder="Describe your experience with this seller..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="resize-none bg-background border-input"
              data-ocid="review-comment-input"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              className="btn-accent flex-1"
              onClick={handleSubmit}
              disabled={isPending || !comment.trim()}
              data-ocid="review-submit-btn"
            >
              {isPending ? "Submitting..." : "Submit Review"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="border-border"
              onClick={onClose}
              data-ocid="review-cancel-btn"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface OrderCardProps {
  order: OrderPublic;
  index: number;
}

function OrderCard({ order, index }: OrderCardProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const { data: listing } = useListing(order.listingId);

  const listingTitle = listing
    ? `${listing.gameTitle} — ${listing.tier} ${listing.rank}`
    : `Listing #${order.listingId.toString()}`;

  const gameTitle = listing?.gameTitle ?? "Gaming Account";
  const isEscrowed = order.status === OrderStatus.escrowed;
  const isConfirmed =
    order.status === OrderStatus.confirmed ||
    order.status === OrderStatus.released;
  const isDisputed = order.status === OrderStatus.disputed;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.07 }}
        className="bg-card border border-border rounded-xl p-5 hover:border-accent/30 transition-colors"
        data-ocid="buyer-order-row"
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          {/* Left: listing info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-mono text-muted-foreground">
                #{order.id.toString()}
              </span>
              <StatusBadge
                label={getOrderStatusLabel(order.status)}
                variant={getOrderStatusVariant(order.status)}
              />
              {isDisputed && (
                <span className="inline-flex items-center gap-1 text-xs text-destructive">
                  <AlertTriangle className="w-3 h-3" />
                  Under Review
                </span>
              )}
            </div>

            <p
              className="font-display font-bold text-base leading-tight truncate"
              title={listingTitle}
            >
              {listingTitle}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{gameTitle}</p>

            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(order.createdAt)}
              </span>
              <span className="font-display font-black text-sm text-foreground">
                {formatPrice(order.price)}
              </span>
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex flex-col items-end gap-2">
            {isEscrowed && (
              <Link
                to="/checkout/$orderId"
                params={{ orderId: order.id.toString() }}
              >
                <Button
                  type="button"
                  size="sm"
                  className="btn-accent text-xs h-8 gap-1.5"
                  data-ocid="buyer-view-checkout"
                >
                  View Checkout
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            )}

            {isConfirmed && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="border-accent/40 text-accent hover:bg-accent/10 text-xs h-8 gap-1.5"
                onClick={() => setReviewOpen(true)}
                data-ocid="buyer-review-btn"
              >
                <MessageSquare className="w-3 h-3" />
                Leave Review
              </Button>
            )}
          </div>
        </div>

        {/* Dispute info bar */}
        {isDisputed && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground">
              A dispute has been raised for this order. Our team is reviewing
              it. You'll be notified when it's resolved.
            </p>
          </div>
        )}
      </motion.div>

      {isConfirmed && (
        <ReviewModal
          orderId={order.id}
          listingTitle={listingTitle}
          open={reviewOpen}
          onClose={() => setReviewOpen(false)}
        />
      )}
    </>
  );
}

function OrdersSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="bg-card border border-border rounded-xl p-5">
          <div className="flex justify-between gap-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-56" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-8 w-28 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BuyerHistory() {
  const { identity } = useInternetIdentity();
  const { data: orders, isLoading } = useBuyerOrders();
  const navigate = useNavigate();

  useEffect(() => {
    if (!identity) {
      navigate({ to: "/auth" });
    }
  }, [identity, navigate]);

  if (!identity) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <LoadingSpinner label="Redirecting to login..." />
      </div>
    );
  }

  const statusCounts = {
    escrowed:
      orders?.filter((o) => o.status === OrderStatus.escrowed).length ?? 0,
    confirmed:
      orders?.filter(
        (o) =>
          o.status === OrderStatus.confirmed ||
          o.status === OrderStatus.released,
      ).length ?? 0,
    disputed:
      orders?.filter((o) => o.status === OrderStatus.disputed).length ?? 0,
  };

  return (
    <div className="flex-1 bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-accent" />
            </div>
            <h1 className="text-2xl font-display font-black uppercase tracking-wide">
              My Purchases
            </h1>
          </div>
          <p className="text-sm text-muted-foreground ml-12">
            {orders?.length ?? 0} total orders
          </p>

          {/* Summary chips */}
          {orders && orders.length > 0 && (
            <div className="flex items-center gap-2 mt-4 ml-12 flex-wrap">
              {statusCounts.escrowed > 0 && (
                <span className="inline-flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {statusCounts.escrowed} in escrow
                </span>
              )}
              {statusCounts.confirmed > 0 && (
                <span className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {statusCounts.confirmed} confirmed
                </span>
              )}
              {statusCounts.disputed > 0 && (
                <span className="inline-flex items-center gap-1.5 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold px-2.5 py-1 rounded-full">
                  {statusCounts.disputed} disputed
                </span>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        {isLoading ? (
          <OrdersSkeleton />
        ) : orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <OrderCard key={order.id.toString()} order={order} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="text-center py-20 bg-card border border-border rounded-xl"
            data-ocid="buyer-orders-empty"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-muted-foreground/40" />
            </div>
            <h2 className="font-display font-bold text-lg mb-1">
              No purchases yet
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
              Discover verified gaming accounts across BGMI, Valorant, Free Fire
              and more.
            </p>
            <Link to="/listings">
              <Button
                type="button"
                className="btn-accent gap-2"
                data-ocid="buyer-empty-cta"
              >
                Explore Market
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
