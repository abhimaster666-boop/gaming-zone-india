import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp, Filter } from "lucide-react";
import { useState } from "react";
import type { ListingFilter } from "../backend";

interface FilterBarProps {
  filter: ListingFilter;
  onChange: (filter: ListingFilter) => void;
}

const GAMES = ["BGMI", "Valorant", "Free Fire", "PUBG Mobile", "COD Mobile"];
const RANKS = [
  "Conqueror",
  "Ace",
  "Platinum",
  "Diamond",
  "Gold",
  "Radiant",
  "Grandmaster",
];

const MAX_PRICE = 50000;

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function CollapsibleSection({
  title,
  children,
  defaultOpen = true,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
      >
        {title}
        {open ? (
          <ChevronUp className="w-3.5 h-3.5" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5" />
        )}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

function ToggleChip({
  label,
  active,
  onClick,
}: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 text-xs font-semibold py-1.5 px-2 rounded-md transition-smooth w-full text-left",
        active
          ? "text-accent bg-accent/10"
          : "text-muted-foreground hover:text-foreground hover:bg-secondary/60",
      )}
    >
      <span
        className={cn(
          "w-4 h-4 rounded flex items-center justify-center border text-[10px] shrink-0 transition-smooth",
          active
            ? "bg-accent border-accent text-accent-foreground"
            : "border-border",
        )}
      >
        {active && "✓"}
      </span>
      {label}
    </button>
  );
}

export default function FilterBar({ filter, onChange }: FilterBarProps) {
  const priceRange = [
    Number(filter.minPrice ?? 0),
    Number(filter.maxPrice ?? MAX_PRICE),
  ];

  const toggleGame = (game: string) => {
    onChange({
      ...filter,
      gameTitle: filter.gameTitle === game ? undefined : game,
    });
  };

  const toggleRank = (rank: string) => {
    onChange({ ...filter, rank: filter.rank === rank ? undefined : rank });
  };

  const handlePriceChange = (values: number[]) => {
    onChange({
      ...filter,
      minPrice: values[0] > 0 ? BigInt(values[0]) : undefined,
      maxPrice: values[1] < MAX_PRICE ? BigInt(values[1]) : undefined,
    });
  };

  const handleReset = () => onChange({});

  return (
    <aside
      className="bg-card border border-border rounded-xl p-5 w-full"
      data-ocid="filter-bar"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
          <Filter className="w-4 h-4 text-accent" />
          Filters
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs text-muted-foreground hover:text-accent transition-colors"
        >
          Reset
        </button>
      </div>

      <CollapsibleSection title="Game">
        <div className="flex flex-col gap-1">
          {GAMES.map((game) => (
            <ToggleChip
              key={game}
              label={game}
              active={filter.gameTitle === game}
              onClick={() => toggleGame(game)}
            />
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Rank Tier" defaultOpen={true}>
        <div className="flex flex-col gap-1">
          {RANKS.map((rank) => (
            <ToggleChip
              key={rank}
              label={rank}
              active={filter.rank === rank}
              onClick={() => toggleRank(rank)}
            />
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Price Range (₹)" defaultOpen={true}>
        <div className="px-1">
          <div className="flex justify-between text-xs text-muted-foreground mb-3">
            <span>INR ₹{priceRange[0].toLocaleString("en-IN")}</span>
            <span>INR ₹{priceRange[1].toLocaleString("en-IN")}</span>
          </div>
          <Slider
            min={0}
            max={MAX_PRICE}
            step={500}
            value={priceRange}
            onValueChange={handlePriceChange}
            className="w-full"
            data-ocid="filter-price-slider"
          />
        </div>
      </CollapsibleSection>
    </aside>
  );
}
