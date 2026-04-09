import { cn } from "@/lib/utils";
import { Clock, HelpCircle, ShieldCheck, XCircle } from "lucide-react";
import { SellerStatus } from "../backend";

interface SellerBadgeProps {
  status: SellerStatus;
  className?: string;
}

const STATUS_CONFIG = {
  [SellerStatus.verified]: {
    label: "Verified Seller",
    icon: ShieldCheck,
    className: "bg-yellow-500/10 border-yellow-500/40 text-yellow-400",
  },
  [SellerStatus.pending]: {
    label: "Pending Review",
    icon: Clock,
    className: "bg-accent/10 border-accent/30 text-accent",
  },
  [SellerStatus.unverified]: {
    label: "Unverified",
    icon: HelpCircle,
    className: "bg-muted/40 border-border text-muted-foreground",
  },
  [SellerStatus.rejected]: {
    label: "Rejected",
    icon: XCircle,
    className: "bg-destructive/10 border-destructive/30 text-destructive",
  },
};

export function SellerBadge({ status, className }: SellerBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold",
        config.className,
        className,
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}

interface StatusBadgeProps {
  label: string;
  variant?: "success" | "warning" | "danger" | "info" | "default";
  className?: string;
}

const VARIANT_STYLES = {
  success: "bg-green-500/10 border-green-500/30 text-green-400",
  warning: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
  danger: "bg-destructive/10 border-destructive/30 text-destructive",
  info: "bg-accent/10 border-accent/30 text-accent",
  default: "bg-muted/40 border-border text-muted-foreground",
};

export function StatusBadge({
  label,
  variant = "default",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-semibold",
        VARIANT_STYLES[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
