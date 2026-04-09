import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useParams, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Lock,
  MessageSquare,
  Shield,
  ShieldCheck,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { SellerStatus } from "../backend";
import { SellerBadge, StatusBadge } from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import StarRating from "../components/StarRating";
import {
  useListing,
  useSellerRatingSummary,
  useSellerReviews,
  useUserProfile,
} from "../hooks/useListings";
import { useStore } from "../store/useStore";

function formatPrice(price: bigint): string {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts) / 1_000_000;
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}

const GAME_GRADIENTS: Record<string, string> = {
  BGMI: "from-orange-900/60 via-orange-800/30 to-background",
  Valorant: "from-red-900/60 via-red-800/30 to-background",
  "Free Fire": "from-yellow-900/60 via-yellow-800/30 to-background",
  "Free Fire Max": "from-yellow-900/60 via-yellow-800/30 to-background",
  "PUBG Mobile": "from-blue-900/60 via-blue-800/30 to-background",
  "COD Mobile": "from-green-900/60 via-green-800/30 to-background",
};

function ImageGallery({
  urls,
  gameTitle,
}: { urls: string[]; gameTitle: string }) {
  const gradient =
    GAME_GRADIENTS[gameTitle] ?? "from-accent/20 via-accent/10 to-background";
  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br ${gradient} aspect-video flex items-center justify-center`}
    >
      {urls[0] ? (
        <img
          src={urls[0]}
          alt={gameTitle}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center gap-3 opacity-30">
          <span className="text-7xl font-display font-black tracking-widest select-none">
            {gameTitle.slice(0, 4).toUpperCase()}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            No Preview
          </span>
        </div>
      )}
      {/* Game label overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <span className="text-xs font-bold uppercase tracking-widest text-accent/80">
          {gameTitle}
        </span>
      </div>
    </div>
  );
}

export default function ListingDetail() {
  const { id } = useParams({ from: "/layout/listings/$id" });
  const { data: listing, isLoading } = useListing(BigInt(id));
  const { identity, login } = useInternetIdentity();
  const setPendingListing = useStore((s) => s.setPendingListing);
  const router = useRouter();

  const sellerId = listing?.sellerId;
  const { data: sellerProfile } = useUserProfile(sellerId);
  const { data: ratingSummary } = useSellerRatingSummary(sellerId);
  const { data: reviews } = useSellerReviews(sellerId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Skeleton className="h-5 w-32 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center py-24 text-center"
        data-ocid="listing-not-found"
      >
        <div className="text-6xl mb-4 select-none">😢</div>
        <h2 className="font-display font-bold text-2xl mb-2">
          Listing Not Found
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          This account may have been sold or removed.
        </p>
        <Link to="/listings">
          <Button type="button" className="btn-accent">
            ← Back to Market
          </Button>
        </Link>
      </div>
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
      params: { orderId: listing.id.toString() },
    });
  };

  const isVerified = sellerProfile?.sellerStatus === SellerStatus.verified;
  const avgRating = ratingSummary?.averageRating ?? 0;
  const totalReviews = Number(ratingSummary?.totalReviews ?? 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
            data-ocid="listing-back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Market
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          {/* Left: Image + trust indicators */}
          <div className="flex flex-col gap-4">
            <ImageGallery
              urls={listing.imageUrls}
              gameTitle={listing.gameTitle}
            />

            {/* Trust badges row */}
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  icon: Shield,
                  label: "Escrow Protected",
                  color: "text-accent",
                },
                {
                  icon: ShieldCheck,
                  label: "Verified Platform",
                  color: "text-yellow-400",
                },
                {
                  icon: Clock,
                  label: "14-Day Dispute",
                  color: "text-green-400",
                },
              ].map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 p-3 bg-card border border-border rounded-xl text-center"
                >
                  <Icon className={`w-5 h-5 ${color}`} />
                  <span className="text-[10px] font-semibold text-muted-foreground leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Details + purchase */}
          <div className="flex flex-col gap-5">
            {/* Title block */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-accent mb-1.5">
                {listing.gameTitle}
              </div>
              <h1 className="text-4xl font-display font-black text-foreground leading-tight">
                {listing.rank}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Tier: {listing.tier}
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {listing.description ||
                "Premium gaming account available for purchase."}
            </p>

            {/* Badges row */}
            <div className="flex flex-wrap gap-2">
              <SellerBadge
                status={
                  isVerified ? SellerStatus.verified : SellerStatus.unverified
                }
              />
              <StatusBadge label="Escrow Protected" variant="info" />
              <StatusBadge label="14-Day Dispute" variant="success" />
            </div>

            {/* Seller info card */}
            <div
              className="bg-secondary/40 border border-border rounded-xl p-4 flex items-center gap-3"
              data-ocid="seller-info"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-primary-foreground/70" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-foreground truncate">
                    {sellerProfile?.displayName ??
                      sellerProfile?.username ??
                      "Seller"}
                  </span>
                  {isVerified && (
                    <SellerBadge
                      status={SellerStatus.verified}
                      className="text-[10px] py-0.5 px-2"
                    />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <StarRating rating={avgRating} size="sm" />
                  <span className="text-xs text-muted-foreground">
                    {avgRating.toFixed(1)} ({totalReviews} review
                    {totalReviews !== 1 ? "s" : ""})
                  </span>
                </div>
              </div>
            </div>

            {/* Price + CTA */}
            <div className="bg-card border border-border rounded-2xl p-5 border-accent/20 glow-cyan-sm">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-display font-black text-foreground">
                  {formatPrice(listing.price)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5">
                <Lock className="w-3.5 h-3.5 text-accent" />
                Payment held in escrow — released only after you confirm
              </div>
              <Button
                type="button"
                className="btn-accent w-full h-12 text-base font-bold"
                onClick={handleBuy}
                data-ocid="listing-buy-btn"
              >
                {identity ? "Buy Now — Escrow Protected" : "Login to Buy"}
              </Button>
              {!identity && (
                <p className="text-xs text-center text-muted-foreground mt-2">
                  You need to log in with Internet Identity to purchase
                </p>
              )}
            </div>
          </div>
        </motion.div>

        <Separator className="my-8" />

        {/* Reviews section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          data-ocid="seller-reviews"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-display font-bold uppercase tracking-wide">
                Seller Reviews
              </h2>
            </div>
            {totalReviews > 0 && (
              <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-bold">
                  {avgRating.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({totalReviews})
                </span>
              </div>
            )}
          </div>

          {!reviews ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-xl p-4"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Skeleton className="w-8 h-8 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-3 w-24 mb-1.5" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-full" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center bg-card/50 border border-border rounded-2xl"
              data-ocid="reviews-empty"
            >
              <Star className="w-8 h-8 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">
                No reviews yet for this seller
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id.toString()}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className="bg-card border border-border rounded-xl p-4"
                  data-ocid="review-item"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-primary-foreground/60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <StarRating
                            rating={Number(review.rating)}
                            size="sm"
                          />
                          <span className="text-xs font-semibold text-foreground">
                            {Number(review.rating)}/5
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {timeAgo(review.createdAt)}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-sm text-muted-foreground leading-relaxed break-words">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
}
