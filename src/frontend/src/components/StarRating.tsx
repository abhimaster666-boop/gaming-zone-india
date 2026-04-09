import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

const SIZES = { sm: "w-3 h-3", md: "w-4 h-4", lg: "w-5 h-5" };

export default function StarRating({
  rating,
  max = 5,
  size = "md",
  interactive = false,
  onChange,
  className,
}: StarRatingProps) {
  const starSize = SIZES[size];

  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => {
        const starNum = i + 1;
        const filled = starNum <= Math.round(rating);
        return (
          <button
            key={`star-${starNum}`}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(starNum)}
            className={cn(
              "transition-smooth",
              interactive
                ? "cursor-pointer hover:scale-110"
                : "cursor-default pointer-events-none",
            )}
            aria-label={`${starNum} star${starNum !== 1 ? "s" : ""}`}
          >
            <Star
              className={cn(
                starSize,
                filled
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-muted-foreground/40",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
