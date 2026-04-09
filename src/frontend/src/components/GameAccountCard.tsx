import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Heart, Lock, ShieldCheck } from "lucide-react";
import type { ListingPublic } from "../backend";

interface GameAccountCardProps {
  listing: ListingPublic;
  sellerVerified?: boolean;
  className?: string;
}

const GAME_COLORS: Record<string, string> = {
  BGMI: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
  Valorant: "from-red-500/20 to-red-600/10 border-red-500/30",
  "Free Fire": "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
  "Free Fire Max": "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
  "PUBG Mobile": "from-blue-500/20 to-blue-600/10 border-blue-500/30",
  "COD Mobile": "from-green-500/20 to-green-600/10 border-green-500/30",
};

const RANK_COLORS: Record<string, string> = {
  Conqueror: "text-yellow-400",
  Ace: "text-orange-400",
  Platinum: "text-cyan-400",
  Radiant: "text-red-400",
  Grandmaster: "text-amber-400",
  Master: "text-purple-400",
  Diamond: "text-blue-400",
  Gold: "text-yellow-500",
};

const gameColor = (title: string) =>
  GAME_COLORS[title] ?? "from-accent/10 to-accent/5 border-accent/20";
const rankColor = (rank: string) => {
  const key = Object.keys(RANK_COLORS).find((r) =>
    rank.toLowerCase().includes(r.toLowerCase()),
  );
  return key ? RANK_COLORS[key] : "text-foreground";
};

function formatPrice(price: bigint): string {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function GameAccountCard({
  listing,
  sellerVerified,
  className,
}: GameAccountCardProps) {
  const imageUrl = listing.imageUrls[0] ?? "/assets/images/placeholder.svg";

  return (
    <div
      className={cn(
        "card-elevated group relative flex flex-col overflow-hidden bg-card rounded-xl border border-border hover:border-accent/40 transition-smooth",
        className,
      )}
      data-ocid="listing-card"
    >
      {/* Game banner */}
      <div
        className={cn(
          "relative h-28 bg-gradient-to-br overflow-hidden",
          gameColor(listing.gameTitle),
        )}
      >
        {listing.imageUrls[0] ? (
          <img
            src={imageUrl}
            alt={listing.gameTitle}
            className="w-full h-full object-cover opacity-70"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-2xl font-display font-black tracking-widest opacity-30 select-none">
              {listing.gameTitle.slice(0, 4).toUpperCase()}
            </span>
          </div>
        )}
        {/* Game badge */}
        <div className="absolute top-2 left-2">
          <Badge
            variant="outline"
            className="bg-black/60 border-white/20 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm px-2 py-0.5"
          >
            {listing.gameTitle}
          </Badge>
        </div>
        {/* Wishlist */}
        <button
          type="button"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-smooth opacity-0 group-hover:opacity-100"
          aria-label="Add to wishlist"
        >
          <Heart className="w-3.5 h-3.5 text-white" />
        </button>
      </div>

      {/* Card content */}
      <div className="flex-1 flex flex-col p-4 gap-2">
        {/* Rank + tier */}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-display font-black uppercase tracking-wide",
              rankColor(listing.rank),
            )}
          >
            {listing.rank}
          </span>
          <span className="text-xs text-muted-foreground">
            • Tier: {listing.tier}
          </span>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {listing.description || `Level account with ${listing.rank} rank`}
        </p>

        {/* Trust badges */}
        <div className="flex flex-col gap-1 mt-1">
          {sellerVerified && (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-yellow-400">
              <ShieldCheck className="w-3.5 h-3.5 text-yellow-400" />
              VERIFIED SELLER
            </div>
          )}
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-accent">
            <Lock className="w-3.5 h-3.5" />
            ESCROW PROTECTION
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
          <div>
            <span className="text-xs text-muted-foreground block">INR</span>
            <span className="text-base font-display font-black text-foreground">
              {formatPrice(listing.price)}
            </span>
          </div>
          <Link to="/listings/$id" params={{ id: listing.id.toString() }}>
            <Button
              size="sm"
              className="btn-accent text-xs px-4 h-8"
              data-ocid="listing-card-view-btn"
            >
              VIEW DETAILS
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
