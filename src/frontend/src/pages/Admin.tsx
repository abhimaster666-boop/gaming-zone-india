import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  BadgeDollarSign,
  CheckCircle2,
  Clock,
  ShieldBan,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { DisputePublic, PayoutPublic, UserPublic } from "../backend";
import { UserRole } from "../backend";
import { SellerBadge } from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBackend } from "../hooks/useBackend";
import { useProfile } from "../hooks/useListings";

// ─── Data hooks ───────────────────────────────────────────────────────────────

function usePendingSellersAdmin() {
  const { actor, isFetching } = useBackend();
  return useQuery<UserPublic[]>({
    queryKey: ["pendingSellers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingSellers();
    },
    enabled: !!actor && !isFetching,
  });
}

function useOpenDisputes() {
  const { actor, isFetching } = useBackend();
  return useQuery<DisputePublic[]>({
    queryKey: ["openDisputes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listOpenDisputes();
    },
    enabled: !!actor && !isFetching,
  });
}

function usePendingPayouts() {
  const { actor, isFetching } = useBackend();
  return useQuery<PayoutPublic[]>({
    queryKey: ["pendingPayouts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingPayouts();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatINR(amount: bigint): string {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function TabEmptyState({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-4 text-center"
      data-ocid="admin-empty-state"
    >
      <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
        <Icon className="w-8 h-8 text-muted-foreground/40" />
      </div>
      <p className="font-display font-bold text-lg">{title}</p>
      <p className="text-sm text-muted-foreground max-w-xs">{desc}</p>
    </div>
  );
}

function RowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-8 w-20" />
    </div>
  );
}

// ─── Seller Approvals Tab ─────────────────────────────────────────────────────

function SellerApprovalsTab() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  const { data: sellers, isLoading } = usePendingSellersAdmin();

  const [rejectTarget, setRejectTarget] = useState<UserPublic | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const handleApprove = async (seller: UserPublic) => {
    if (!actor) return;
    setBusy(`approve-${seller.id.toText()}`);
    try {
      await actor.approveRejectSeller({ userId: seller.id, approve: true });
      toast.success(`${seller.displayName} approved as verified seller`);
      qc.invalidateQueries({ queryKey: ["pendingSellers"] });
    } catch {
      toast.error("Approval failed");
    } finally {
      setBusy(null);
    }
  };

  const handleRejectConfirm = async () => {
    if (!actor || !rejectTarget) return;
    setBusy(`reject-${rejectTarget.id.toText()}`);
    try {
      await actor.approveRejectSeller({
        userId: rejectTarget.id,
        approve: false,
        reason: rejectReason || undefined,
      });
      toast.success(`${rejectTarget.displayName} rejected`);
      qc.invalidateQueries({ queryKey: ["pendingSellers"] });
    } catch {
      toast.error("Rejection failed");
    } finally {
      setBusy(null);
      setRejectTarget(null);
      setRejectReason("");
    }
  };

  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    );

  if (!sellers || sellers.length === 0)
    return (
      <TabEmptyState
        icon={UserCheck}
        title="No pending verifications"
        desc="All seller verification requests have been reviewed."
      />
    );

  return (
    <>
      <div className="space-y-3" data-ocid="admin-sellers-list">
        {sellers.map((seller) => (
          <div
            key={seller.id.toText()}
            className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold uppercase shrink-0">
              {seller.displayName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{seller.displayName}</p>
              <p className="text-xs text-muted-foreground truncate">
                @{seller.username}
              </p>
              <div className="mt-1">
                <SellerBadge status={seller.sellerStatus} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground hidden sm:block shrink-0">
              Joined {formatDate(seller.createdAt)}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                size="sm"
                className="h-8 text-xs gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                onClick={() => handleApprove(seller)}
                disabled={busy === `approve-${seller.id.toText()}`}
                data-ocid="admin-approve-btn"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Approve
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-8 text-xs gap-1.5 border-destructive/30 text-destructive hover:bg-destructive/10"
                onClick={() => setRejectTarget(seller)}
                data-ocid="admin-reject-btn"
              >
                <XCircle className="w-3.5 h-3.5" />
                Reject
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Reject Reason Modal */}
      <Dialog
        open={!!rejectTarget}
        onOpenChange={(open) => !open && setRejectTarget(null)}
      >
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              Reject Seller Application
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">
              You are about to reject{" "}
              <span className="font-semibold text-foreground">
                {rejectTarget?.displayName}
              </span>
              's seller verification. Provide a reason (optional) so the user
              understands why they were rejected.
            </p>
            <Textarea
              placeholder="Reason for rejection (optional)..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={3}
              className="bg-background border-input resize-none"
              data-ocid="admin-reject-reason-input"
            />
          </div>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setRejectTarget(null);
                setRejectReason("");
              }}
              data-ocid="admin-reject-cancel"
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="gap-1.5 bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20"
              onClick={handleRejectConfirm}
              disabled={!!busy}
              data-ocid="admin-reject-confirm"
            >
              <XCircle className="w-4 h-4" />
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ─── Disputes Tab ─────────────────────────────────────────────────────────────

function DisputesTab() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  const { data: disputes, isLoading } = useOpenDisputes();
  const [busy, setBusy] = useState<string | null>(null);

  const handleResolve = async (dispute: DisputePublic, favorBuyer: boolean) => {
    if (!actor) return;
    const key = `${dispute.id}-${favorBuyer ? "buyer" : "seller"}`;
    setBusy(key);
    try {
      await actor.resolveDispute({
        disputeId: dispute.id,
        favorBuyer,
        resolution: favorBuyer
          ? "Resolved in favour of buyer — funds refunded."
          : "Resolved in favour of seller — funds released.",
      });
      toast.success(
        favorBuyer
          ? "Dispute resolved — buyer favoured"
          : "Dispute resolved — seller favoured",
      );
      qc.invalidateQueries({ queryKey: ["openDisputes"] });
    } catch {
      toast.error("Resolution failed");
    } finally {
      setBusy(null);
    }
  };

  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    );

  if (!disputes || disputes.length === 0)
    return (
      <TabEmptyState
        icon={AlertTriangle}
        title="No open disputes"
        desc="There are currently no active disputes requiring admin review."
      />
    );

  return (
    <div className="space-y-3" data-ocid="admin-disputes-list">
      {disputes.map((dispute) => (
        <div
          key={dispute.id.toString()}
          className="bg-card border border-border rounded-xl p-4 space-y-3"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-xs border-amber-500/30 text-amber-400 bg-amber-500/5"
                >
                  <Clock className="w-3 h-3 mr-1" />
                  Open
                </Badge>
                <span className="text-xs text-muted-foreground">
                  Dispute #{dispute.id.toString()}
                </span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">
                  Order #{dispute.orderId.toString()}
                </span>
              </div>
              <p className="text-sm font-medium mt-2 text-foreground">
                {dispute.reason}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Raised on {formatDate(dispute.createdAt)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-border/50">
            <Button
              type="button"
              size="sm"
              className="h-8 text-xs gap-1.5 flex-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
              onClick={() => handleResolve(dispute, true)}
              disabled={!!busy}
              data-ocid="admin-favor-buyer-btn"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Favour Buyer
            </Button>
            <Button
              type="button"
              size="sm"
              className="h-8 text-xs gap-1.5 flex-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20"
              onClick={() => handleResolve(dispute, false)}
              disabled={!!busy}
              data-ocid="admin-favor-seller-btn"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Favour Seller
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Payouts Tab ──────────────────────────────────────────────────────────────

function PayoutsTab() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  const { data: payouts, isLoading } = usePendingPayouts();
  const [busy, setBusy] = useState<string | null>(null);

  const handlePayout = async (payout: PayoutPublic, approve: boolean) => {
    if (!actor) return;
    setBusy(`${payout.id}-${approve}`);
    try {
      await actor.resolvePayout({
        payoutId: payout.id,
        approve,
        notes: approve
          ? "Payout approved by admin."
          : "Payout rejected by admin.",
      });
      toast.success(approve ? "Payout approved" : "Payout rejected");
      qc.invalidateQueries({ queryKey: ["pendingPayouts"] });
    } catch {
      toast.error("Action failed");
    } finally {
      setBusy(null);
    }
  };

  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    );

  if (!payouts || payouts.length === 0)
    return (
      <TabEmptyState
        icon={BadgeDollarSign}
        title="No pending payouts"
        desc="All seller payout requests have been processed."
      />
    );

  return (
    <div className="space-y-3" data-ocid="admin-payouts-list">
      {payouts.map((payout) => (
        <div
          key={payout.id.toString()}
          className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
        >
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
            <BadgeDollarSign className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm">{formatINR(payout.amount)}</p>
            <p className="text-xs text-muted-foreground truncate">
              Seller · {payout.sellerId.toText().slice(0, 12)}…
            </p>
            <p className="text-xs text-muted-foreground">
              Requested {formatDate(payout.requestedAt)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              size="sm"
              className="h-8 text-xs gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
              onClick={() => handlePayout(payout, true)}
              disabled={!!busy}
              data-ocid="admin-payout-approve-btn"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Approve
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 text-xs gap-1.5 border-destructive/30 text-destructive hover:bg-destructive/10"
              onClick={() => handlePayout(payout, false)}
              disabled={!!busy}
              data-ocid="admin-payout-reject-btn"
            >
              <XCircle className="w-3.5 h-3.5" />
              Reject
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────

export default function Admin() {
  const { identity, login } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } = useProfile();

  // Not logged in
  if (!identity) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center py-20 text-center gap-4"
        data-ocid="admin-auth-gate"
      >
        <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center">
          <ShieldBan className="w-10 h-10 text-muted-foreground/40" />
        </div>
        <h2 className="text-2xl font-display font-black uppercase tracking-wide">
          Access Denied
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs">
          You must be logged in with an admin account to access this area.
        </p>
        <Button
          type="button"
          className="btn-accent mt-2"
          onClick={login}
          data-ocid="admin-login-btn"
        >
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  // Loading profile
  if (profileLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // Not admin
  if (!profile || profile.role !== UserRole.admin) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center py-20 text-center gap-4"
        data-ocid="admin-access-denied"
      >
        <div className="w-20 h-20 rounded-full bg-destructive/10 border border-destructive/20 flex items-center justify-center">
          <ShieldBan className="w-10 h-10 text-destructive/60" />
        </div>
        <h2 className="text-2xl font-display font-black uppercase tracking-wide">
          Access Denied
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs">
          Your account does not have admin privileges. Please contact support if
          you believe this is a mistake.
        </p>
        <Badge
          variant="outline"
          className="text-xs border-destructive/30 text-destructive"
        >
          Role: {profile?.role ?? "unknown"}
        </Badge>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl flex-1">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-black uppercase tracking-wide leading-none">
            Admin Panel
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Gaming Zone India — Trust & Security Controls
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="sellers" data-ocid="admin-tabs">
        <TabsList className="w-full mb-6 bg-muted/40 border border-border">
          <TabsTrigger
            value="sellers"
            className="flex-1 data-[state=active]:bg-card data-[state=active]:text-foreground text-xs sm:text-sm gap-1.5"
            data-ocid="admin-tab-sellers"
          >
            <UserCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Seller Approvals</span>
            <span className="sm:hidden">Sellers</span>
          </TabsTrigger>
          <TabsTrigger
            value="disputes"
            className="flex-1 data-[state=active]:bg-card data-[state=active]:text-foreground text-xs sm:text-sm gap-1.5"
            data-ocid="admin-tab-disputes"
          >
            <AlertTriangle className="w-4 h-4" />
            <span className="hidden sm:inline">Disputes</span>
            <span className="sm:hidden">Disputes</span>
          </TabsTrigger>
          <TabsTrigger
            value="payouts"
            className="flex-1 data-[state=active]:bg-card data-[state=active]:text-foreground text-xs sm:text-sm gap-1.5"
            data-ocid="admin-tab-payouts"
          >
            <BadgeDollarSign className="w-4 h-4" />
            <span className="hidden sm:inline">Payouts</span>
            <span className="sm:hidden">Payouts</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sellers">
          <SellerApprovalsTab />
        </TabsContent>

        <TabsContent value="disputes">
          <DisputesTab />
        </TabsContent>

        <TabsContent value="payouts">
          <PayoutsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
