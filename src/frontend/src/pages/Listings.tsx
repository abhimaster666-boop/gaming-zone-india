import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { type ListingFilter, ListingStatus } from "../backend";
import FilterBar from "../components/FilterBar";
import GameAccountCard from "../components/GameAccountCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useListings } from "../hooks/useListings";

function ListingSkeleton() {
  return (
    <div className="card-elevated rounded-xl overflow-hidden">
      <Skeleton className="h-28 w-full rounded-none" />
      <div className="p-4 flex flex-col gap-3">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
        <div className="flex justify-between items-center pt-2 border-t border-border">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-8 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function Listings() {
  const [filter, setFilter] = useState<ListingFilter>({
    status: ListingStatus.active,
  });

  // Fetch ALL active listings once — client-side filter for performance
  const { data: allListings, isLoading } = useListings({
    status: ListingStatus.active,
  });

  // Client-side filtering
  const listings = useMemo(() => {
    if (!allListings) return [];
    return allListings.filter((l) => {
      if (filter.gameTitle && l.gameTitle !== filter.gameTitle) return false;
      if (
        filter.rank &&
        !l.rank.toLowerCase().includes(filter.rank.toLowerCase())
      )
        return false;
      if (filter.tier && l.tier !== filter.tier) return false;
      if (filter.minPrice !== undefined && l.price < filter.minPrice)
        return false;
      if (filter.maxPrice !== undefined && l.price > filter.maxPrice)
        return false;
      return true;
    });
  }, [allListings, filter]);

  const activeFiltersCount = [
    filter.gameTitle,
    filter.rank,
    filter.tier,
    filter.minPrice,
    filter.maxPrice,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-2xl font-display font-black uppercase tracking-wide text-foreground">
              Explore Market
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isLoading ? (
                <Skeleton className="h-4 w-40 inline-block" />
              ) : (
                <>
                  <span className="text-accent font-semibold">
                    {listings.length}
                  </span>{" "}
                  account{listings.length !== 1 ? "s" : ""} available
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 text-muted-foreground">
                      (filtered from {allListings?.length ?? 0})
                    </span>
                  )}
                </>
              )}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-4">
              <FilterBar filter={filter} onChange={setFilter} />
            </div>
          </aside>

          {/* Listings grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                  <ListingSkeleton key={i} />
                ))}
              </div>
            ) : listings.length > 0 ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                data-ocid="listings-grid"
              >
                {listings.map((listing, i) => (
                  <motion.div
                    key={listing.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.04, 0.4),
                      duration: 0.3,
                    }}
                  >
                    <GameAccountCard
                      listing={listing}
                      sellerVerified
                      className="h-full"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "flex flex-col items-center justify-center py-24 text-center",
                  "bg-card/50 border border-border rounded-2xl",
                )}
                data-ocid="listings-empty"
              >
                <div className="text-6xl mb-4 select-none">🎮</div>
                <h3 className="font-display font-bold text-xl mb-2">
                  No accounts found
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                  {activeFiltersCount > 0
                    ? "No listings match your current filters. Try broadening your search."
                    : "No gaming accounts are listed right now. Check back soon!"}
                </p>
                {activeFiltersCount > 0 && (
                  <Button
                    type="button"
                    className="btn-accent"
                    onClick={() => setFilter({ status: ListingStatus.active })}
                    data-ocid="listings-clear-filters"
                  >
                    Clear All Filters
                  </Button>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
