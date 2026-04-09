import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  Clock,
  LayoutDashboard,
  PackageOpen,
  Plus,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type {
  CreateListingRequest,
  ListingPublic,
  OrderPublic,
  PayoutPublic,
  PayoutRequest,
} from "../backend";
import {
  ListingStatus,
  OrderStatus,
  PayoutStatus,
  SellerStatus,
} from "../backend";
import { SellerBadge, StatusBadge } from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBackend } from "../hooks/useBackend";
import {
  useCreateListing,
  useMyEarnings,
  useMyListings,
  useProfile,
  useRemoveListing,
  useRequestSellerVerification,
  useSellerOrders,
} from "../hooks/useListings";

// ─── Local payout hooks ───────────────────────────────────────────────────────
function useMyPayouts() {
  const { actor, isFetching } = useBackend();
  return useQuery<PayoutPublic[]>({
    queryKey: ["myPayouts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPayouts();
    },
    enabled: !!actor && !isFetching,
  });
}

function useMyAvailableBalance() {
  const { actor, isFetching } = useBackend();
  return useQuery<bigint>({
    queryKey: ["myAvailableBalance"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getMyAvailableBalance();
    },
    enabled: !!actor && !isFetching,
  });
}

function useRequestPayout() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: PayoutRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.requestPayout(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myPayouts"] });
      qc.invalidateQueries({ queryKey: ["myAvailableBalance"] });
      qc.invalidateQueries({ queryKey: ["myEarnings"] });
    },
  });
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = (n: bigint) => `₹${Number(n).toLocaleString("en-IN")}`;

const fmtDate = (ts: bigint) =>
  new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function listingStatusVariant(
  s: ListingStatus,
): "success" | "info" | "warning" | "default" | "danger" {
  if (s === ListingStatus.active) return "success";
  if (s === ListingStatus.sold) return "info";
  if (s === ListingStatus.pending) return "warning";
  return "danger";
}

function orderStatusVariant(
  s: OrderStatus,
): "success" | "info" | "warning" | "default" | "danger" {
  if (s === OrderStatus.confirmed || s === OrderStatus.released)
    return "success";
  if (s === OrderStatus.escrowed) return "info";
  if (s === OrderStatus.disputed) return "warning";
  if (s === OrderStatus.refunded) return "danger";
  return "default";
}

function payoutStatusVariant(
  s: PayoutStatus,
): "success" | "warning" | "danger" {
  if (s === PayoutStatus.approved) return "success";
  if (s === PayoutStatus.rejected) return "danger";
  return "warning";
}

// ─── Tab types ────────────────────────────────────────────────────────────────
type Tab = "listings" | "orders" | "earnings" | "verification";

const TABS: {
  id: Tab;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "listings", label: "Listings", Icon: LayoutDashboard },
  { id: "orders", label: "Orders", Icon: ShoppingCart },
  { id: "earnings", label: "Earnings", Icon: TrendingUp },
  { id: "verification", label: "Verification", Icon: ShieldCheck },
];

// ─── Create Listing Modal ─────────────────────────────────────────────────────
const BLANK: CreateListingRequest = {
  gameTitle: "",
  rank: "",
  tier: "",
  price: BigInt(0),
  description: "",
  imageUrls: [],
};

function CreateListingModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [gameTitle, setGameTitle] = useState("");
  const [rank, setRank] = useState("");
  const [tier, setTier] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrls, setImageUrls] = useState("");
  const createListing = useCreateListing();

  const reset = () => {
    setGameTitle("");
    setRank("");
    setTier("");
    setPrice("");
    setDescription("");
    setImageUrls("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(price.replace(/[^0-9]/g, ""));
    if (!priceNum || priceNum <= 0) {
      toast.error("Enter a valid price.");
      return;
    }
    try {
      await createListing.mutateAsync({
        gameTitle: gameTitle.trim(),
        rank: rank.trim(),
        tier: tier.trim(),
        price: BigInt(priceNum),
        description: description.trim(),
        imageUrls: imageUrls
          .split(",")
          .map((u) => u.trim())
          .filter(Boolean),
      });
      toast.success("Listing created!");
      handleClose();
    } catch {
      toast.error("Failed to create listing.");
    }
  };

  // suppress unused var warning — BLANK is kept to satisfy the type import
  void BLANK;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="bg-card border-border max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            New Listing
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Fill in the details for your gaming account listing.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="gameTitle">Game Title *</Label>
              <Input
                id="gameTitle"
                placeholder="BGMI, Valorant…"
                value={gameTitle}
                onChange={(e) => setGameTitle(e.target.value)}
                required
                className="bg-background border-input"
                data-ocid="create-listing-game"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rank">Rank *</Label>
              <Input
                id="rank"
                placeholder="Conqueror"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                required
                className="bg-background border-input"
                data-ocid="create-listing-rank"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="tier">Tier</Label>
              <Input
                id="tier"
                placeholder="Ace"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="bg-background border-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                placeholder="5000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="bg-background border-input"
                data-ocid="create-listing-price"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Level, K/D, wins, skins…"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="bg-background border-input resize-none"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imageUrls">Image URLs (comma-separated)</Label>
            <Input
              id="imageUrls"
              placeholder="https://…, https://…"
              value={imageUrls}
              onChange={(e) => setImageUrls(e.target.value)}
              className="bg-background border-input"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              className="text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createListing.isPending}
              data-ocid="create-listing-submit"
              className="btn-accent text-accent-foreground"
            >
              {createListing.isPending ? "Creating…" : "Create Listing"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Listings Tab ─────────────────────────────────────────────────────────────
function ListingsTab() {
  const { data: listings, isLoading } = useMyListings();
  const removeListing = useRemoveListing();
  const [showModal, setShowModal] = useState(false);

  const handleRemove = async (listing: ListingPublic) => {
    if (!confirm(`Remove "${listing.gameTitle} – ${listing.rank}"?`)) return;
    try {
      await removeListing.mutateAsync(listing.id);
      toast.success("Listing removed.");
    } catch {
      toast.error("Failed to remove listing.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {["s1", "s2", "s3"].map((k) => (
          <Skeleton key={k} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {listings?.length ?? 0} listing{listings?.length !== 1 ? "s" : ""}
        </p>
        <Button
          type="button"
          onClick={() => setShowModal(true)}
          data-ocid="open-create-listing"
          className="btn-accent text-accent-foreground gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" /> Create Listing
        </Button>
      </div>

      {!listings || listings.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-16 rounded-xl border border-dashed border-border bg-card/50"
          data-ocid="listings-empty"
        >
          <PackageOpen className="w-12 h-12 text-muted-foreground mb-3" />
          <p className="font-semibold text-foreground">No listings yet</p>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            Create your first listing to start selling.
          </p>
          <Button
            type="button"
            onClick={() => setShowModal(true)}
            className="btn-accent text-accent-foreground gap-2"
            size="sm"
          >
            <Plus className="w-4 h-4" /> Create Listing
          </Button>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {listings.map((listing, i) => (
            <motion.div
              key={listing.id.toString()}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-accent/30 transition-smooth"
              data-ocid={`listing-row-${listing.id}`}
            >
              {listing.imageUrls[0] ? (
                <img
                  src={listing.imageUrls[0]}
                  alt={listing.gameTitle}
                  className="w-14 h-14 rounded-lg object-cover border border-border flex-shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Star className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">
                  {listing.gameTitle}
                </p>
                <p className="text-sm text-muted-foreground">
                  {listing.rank}
                  {listing.tier ? ` · ${listing.tier}` : ""}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                <span className="font-mono font-bold text-accent">
                  {fmt(listing.price)}
                </span>
                <StatusBadge
                  label={listing.status}
                  variant={listingStatusVariant(listing.status)}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove listing"
                onClick={() => handleRemove(listing)}
                disabled={removeListing.isPending}
                data-ocid={`remove-listing-${listing.id}`}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      )}
      <CreateListingModal
        open={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}

// ─── Orders Tab ───────────────────────────────────────────────────────────────
function OrdersTab() {
  const { data: orders, isLoading } = useSellerOrders();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {["o1", "o2", "o3"].map((k) => (
          <Skeleton key={k} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-16 rounded-xl border border-dashed border-border bg-card/50"
        data-ocid="orders-empty"
      >
        <ShoppingCart className="w-12 h-12 text-muted-foreground mb-3" />
        <p className="font-semibold text-foreground">No sales yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Your completed orders will appear here.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order: OrderPublic, i) => (
        <motion.div
          key={order.id.toString()}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-card border border-border"
          data-ocid={`order-row-${order.id}`}
        >
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground text-sm truncate">
              Order #{order.id.toString()}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Buyer:{" "}
              <span className="font-mono">
                {order.buyerId.toText().slice(0, 12)}…
              </span>
            </p>
            <p className="text-xs text-muted-foreground">
              {fmtDate(order.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-accent">
              {fmt(order.price)}
            </span>
            <StatusBadge
              label={order.status}
              variant={orderStatusVariant(order.status)}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Earnings Tab ─────────────────────────────────────────────────────────────
function EarningsTab() {
  const { data: totalEarnings, isLoading: loadEarnings } = useMyEarnings();
  const { data: availableBalance, isLoading: loadBalance } =
    useMyAvailableBalance();
  const { data: payouts, isLoading: loadPayouts } = useMyPayouts();
  const requestPayout = useRequestPayout();
  const [amount, setAmount] = useState("");

  const handlePayout = async () => {
    const amountNum = Number(amount.replace(/[^0-9]/g, ""));
    if (!amountNum || amountNum <= 0) {
      toast.error("Enter a valid amount.");
      return;
    }
    if (availableBalance && BigInt(amountNum) > availableBalance) {
      toast.error("Amount exceeds available balance.");
      return;
    }
    try {
      await requestPayout.mutateAsync({ amount: BigInt(amountNum) });
      toast.success("Payout requested!");
      setAmount("");
    } catch {
      toast.error("Failed to request payout.");
    }
  };

  const statsLoading = loadEarnings || loadBalance;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            icon: TrendingUp,
            label: "Total Earnings",
            value: fmt(totalEarnings ?? BigInt(0)),
            accent: true,
          },
          {
            icon: Wallet,
            label: "Available Balance",
            value: fmt(availableBalance ?? BigInt(0)),
            accent: false,
          },
        ].map(({ icon: Icon, label, value, accent }, idx) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-5 rounded-xl bg-card border border-border"
          >
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Icon className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-semibold">
                {label}
              </span>
            </div>
            {statsLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <p
                className={`text-3xl font-display font-bold ${accent ? "text-accent text-glow-accent" : "text-foreground"}`}
              >
                {value}
              </p>
            )}
          </motion.div>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-card border border-border space-y-4">
        <div className="flex items-center gap-2">
          <ArrowDownToLine className="w-4 h-4 text-accent" />
          <h3 className="font-semibold text-foreground">Request Payout</h3>
        </div>
        <div className="flex gap-3">
          <Input
            placeholder="Amount in ₹"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-background border-input max-w-xs"
            data-ocid="payout-amount-input"
          />
          <Button
            type="button"
            onClick={handlePayout}
            disabled={requestPayout.isPending || !amount}
            data-ocid="request-payout-btn"
            className="btn-accent text-accent-foreground"
          >
            {requestPayout.isPending ? "Requesting…" : "Request Payout"}
          </Button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Receipt className="w-4 h-4 text-muted-foreground" /> Payout History
        </h3>
        {loadPayouts ? (
          <div className="space-y-3">
            {["p1", "p2"].map((k) => (
              <Skeleton key={k} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : !payouts || payouts.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-card/50"
            data-ocid="payouts-empty"
          >
            <Receipt className="w-10 h-10 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              No payout requests yet.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {payouts.map((p: PayoutPublic, i) => (
              <motion.div
                key={p.id.toString()}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center justify-between p-4 rounded-lg bg-card border border-border"
                data-ocid={`payout-row-${p.id}`}
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {fmt(p.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {fmtDate(p.requestedAt)}
                  </p>
                  {p.notes && (
                    <p className="text-xs text-muted-foreground italic">
                      {p.notes}
                    </p>
                  )}
                </div>
                <StatusBadge
                  label={p.status}
                  variant={payoutStatusVariant(p.status)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Verification Tab ─────────────────────────────────────────────────────────
function VerificationTab({ sellerStatus }: { sellerStatus: SellerStatus }) {
  const { mutateAsync: requestVerification, isPending } =
    useRequestSellerVerification();

  const handleRequest = async () => {
    try {
      await requestVerification();
      toast.success("Verification request submitted!");
    } catch {
      toast.error("Failed to submit verification request.");
    }
  };

  const canRequest =
    sellerStatus === SellerStatus.unverified ||
    sellerStatus === SellerStatus.rejected;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center py-12 space-y-6"
    >
      <div className="p-6 rounded-2xl bg-card border border-border flex flex-col items-center gap-4 w-full max-w-sm text-center">
        <ShieldCheck className="w-12 h-12 text-accent" />
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
            Current Status
          </p>
          <SellerBadge status={sellerStatus} className="text-sm" />
        </div>
        {sellerStatus === SellerStatus.verified && (
          <p className="text-sm text-muted-foreground">
            🎉 Your account is verified. Buyers can see your verified badge on
            all listings.
          </p>
        )}
        {sellerStatus === SellerStatus.pending && (
          <div
            className="flex items-center gap-2 text-accent text-sm bg-accent/10 border border-accent/20 rounded-lg px-4 py-3 w-full justify-center"
            data-ocid="verification-pending-msg"
          >
            <Clock className="w-4 h-4" />
            Your request is under review. We'll notify you once resolved.
          </div>
        )}
        {sellerStatus === SellerStatus.rejected && (
          <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3 w-full">
            Your previous request was rejected. Review our seller guidelines and
            reapply.
          </p>
        )}
        {canRequest && (
          <Button
            type="button"
            onClick={handleRequest}
            disabled={isPending}
            data-ocid="request-verification-btn"
            className="btn-accent text-accent-foreground w-full gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {isPending ? "Submitting…" : "Request Verification"}
          </Button>
        )}
      </div>
      <div className="text-sm text-muted-foreground max-w-sm text-center space-y-1">
        <p className="font-semibold text-foreground">Why get verified?</p>
        <p>
          Verified sellers get a gold badge on all listings, higher search
          placement, and buyer trust — which means more sales at better prices.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function SellerDashboard() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const [activeTab, setActiveTab] = useState<Tab>("listings");

  // Gate: redirect if profile not loaded and no identity
  const { isFetching: backendFetching } = useBackend();

  useEffect(() => {
    if (!backendFetching && !profileLoading && !profile) {
      navigate({ to: "/auth" });
    }
  }, [backendFetching, profileLoading, profile, navigate]);

  if (profileLoading || backendFetching) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                Seller Dashboard
              </p>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                {profile.displayName}
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                @{profile.username}
              </p>
            </div>
            <SellerBadge status={profile.sellerStatus} />
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Tab nav */}
        <div
          className="flex gap-1 p-1 rounded-xl bg-muted/40 border border-border mb-8 overflow-x-auto"
          data-ocid="dashboard-tabs"
        >
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                data-ocid={`tab-${id}`}
                className={[
                  "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-smooth flex-shrink-0",
                  active
                    ? "bg-card text-accent border border-border glow-cyan-sm"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          {activeTab === "listings" && <ListingsTab />}
          {activeTab === "orders" && <OrdersTab />}
          {activeTab === "earnings" && <EarningsTab />}
          {activeTab === "verification" && (
            <VerificationTab sellerStatus={profile.sellerStatus} />
          )}
        </motion.div>
      </div>
    </div>
  );
}
