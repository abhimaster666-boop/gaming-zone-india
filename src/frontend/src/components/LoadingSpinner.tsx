import { cn } from "@/lib/utils";
import { Gamepad2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const SIZES = {
  sm: "w-6 h-6",
  md: "w-10 h-10",
  lg: "w-16 h-16",
};

const ICON_SIZES = {
  sm: "w-3 h-3",
  md: "w-5 h-5",
  lg: "w-8 h-8",
};

export default function LoadingSpinner({
  size = "md",
  label,
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn("flex flex-col items-center gap-3", className)}
      aria-label={label ?? "Loading"}
    >
      <div className={cn("relative", SIZES[size])}>
        {/* Spinning ring */}
        <div
          className={cn(
            "absolute inset-0 rounded-full border-2 border-accent/20 border-t-accent animate-spin",
            SIZES[size],
          )}
        />
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Gamepad2
            className={cn("text-accent animate-pulse-glow", ICON_SIZES[size])}
          />
        </div>
      </div>
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  );
}
