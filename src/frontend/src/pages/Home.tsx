import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { ListingStatus } from "../backend";
import GameAccountCard from "../components/GameAccountCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useListings } from "../hooks/useListings";

// ─── Static data ────────────────────────────────────────────────────────────

const TRUST_BADGES = [
  {
    icon: ShieldCheck,
    title: "Escrow Protection",
    desc: "Your payment is held in escrow until you confirm account delivery",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    glow: "hover:border-accent/50 hover:shadow-[0_0_18px_rgba(0,217,255,0.15)]",
  },
  {
    icon: CheckCircle,
    title: "Verified Sellers",
    desc: "Every seller is manually reviewed and approved before listing",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/25",
    glow: "hover:border-yellow-400/50 hover:shadow-[0_0_18px_rgba(250,204,21,0.15)]",
  },
  {
    icon: Tag,
    title: "Competitive Prices",
    desc: "Best-value gaming accounts with fair market pricing guaranteed",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    glow: "hover:border-accent/50 hover:shadow-[0_0_18px_rgba(0,217,255,0.15)]",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: ShoppingBag,
    title: "Browse Listings",
    desc: "Explore thousands of verified gaming accounts across BGMI, Valorant, Free Fire, and more. Filter by rank, price, and game.",
  },
  {
    step: "02",
    icon: Lock,
    title: "Secure Checkout",
    desc: "Complete your purchase with our escrow-protected checkout. Your funds are held securely until delivery is confirmed.",
  },
  {
    step: "03",
    icon: Star,
    title: "Confirm & Rate",
    desc: "Receive your account, verify everything is as described, confirm delivery, and leave a review for your seller.",
  },
];

const STATS = [
  { value: "500+", label: "Gaming Accounts" },
  { value: "10,000+", label: "Happy Buyers" },
  { value: "99%", label: "Satisfaction Rate" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function Home() {
  const { data: listings, isLoading } = useListings({
    status: ListingStatus.active,
  });
  const featured = listings?.slice(0, 6) ?? [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-card border-b border-border">
        {/* Background glow layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-primary/5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/4 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/4" />

        <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          {/* Left: copy */}
          <motion.div
            className="flex-1 space-y-6 min-w-0"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest animate-pulse-glow">
              <Zap className="w-3 h-3" /> India's #1 Gaming Marketplace
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-black leading-[1.05] text-foreground tracking-tight">
              BUY &amp; SELL
              <br />
              <span className="text-accent text-glow-accent">GAMING</span>{" "}
              ACCOUNTS
            </h1>

            <p className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed">
              Secure Escrow Protection&nbsp;&nbsp;|&nbsp;&nbsp;Verified
              Sellers&nbsp;&nbsp;|&nbsp;&nbsp;Competitive Prices
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-3 flex-wrap pt-1">
              <Link to="/listings" data-ocid="hero-browse-cta">
                <Button className="btn-accent text-sm px-8 h-11">
                  Browse Accounts →
                </Button>
              </Link>
              <Link to="/seller/dashboard" data-ocid="hero-sell-cta">
                <Button
                  variant="outline"
                  className="h-11 text-sm border-border hover:border-accent/40 transition-smooth"
                >
                  Sell Your Account
                </Button>
              </Link>
            </div>

            {/* Mini stats inline */}
            <div className="flex items-center gap-8 pt-2">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-lg font-display font-black text-accent leading-tight">
                    {value}
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: controller image */}
          <motion.div
            className="flex-1 flex justify-center items-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" />
              <img
                src="/assets/generated/hero-controller-transparent.dim_512x512.png"
                alt="Neon gaming controller"
                className="w-full h-full object-contain animate-float drop-shadow-[0_0_40px_rgba(0,217,255,0.45)] relative z-10"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust Badges ─────────────────────────────────────────────────── */}
      <section className="bg-background border-b border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TRUST_BADGES.map(
              ({ icon: Icon, title, desc, color, bg, glow }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className={`rounded-2xl border p-6 flex items-start gap-4 transition-smooth cursor-default ${bg} ${glow}`}
                  data-ocid="trust-badge"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-card border border-border">
                    <Icon className={`w-6 h-6 ${color} animate-pulse-glow`} />
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-display font-black uppercase tracking-wide mb-1 ${color}`}
                    >
                      {title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Featured Deals ───────────────────────────────────────────────── */}
      <section className="bg-muted/20 py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-display font-black uppercase tracking-wide text-foreground">
                Featured Deals
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Top picks from verified sellers
              </p>
            </div>
            <Link to="/listings">
              <Button
                variant="outline"
                className="border-accent/30 text-accent hover:bg-accent/10 text-xs transition-smooth"
                data-ocid="home-view-all"
              >
                View All →
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-14">
              <LoadingSpinner label="Loading accounts..." />
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featured.map((listing, i) => (
                <motion.div
                  key={listing.id.toString()}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.07,
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                >
                  <GameAccountCard listing={listing} sellerVerified />
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-20 bg-card border border-border rounded-2xl"
              data-ocid="home-empty"
            >
              <div className="text-5xl mb-4">🎮</div>
              <h3 className="font-display font-bold text-xl mb-2">
                No listings yet
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Be the first to sell a gaming account on India's premier
                marketplace
              </p>
              <Link to="/seller/dashboard">
                <Button
                  className="btn-accent text-sm"
                  data-ocid="empty-sell-cta"
                >
                  Create Listing
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-display font-black uppercase tracking-wide text-foreground">
              How It Works
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Three simple steps to a secure transaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector line on desktop */}
            <div className="hidden md:block absolute top-10 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.14, duration: 0.5, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-background border border-border hover:border-accent/30 transition-smooth"
                data-ocid={`how-step-${i}`}
              >
                {/* Numbered icon */}
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center glow-cyan-sm">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-black flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono text-accent/60 tracking-widest mb-1">
                    STEP {step}
                  </div>
                  <h3 className="text-base font-display font-black uppercase tracking-wide text-foreground mb-2">
                    {title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────── */}
      <section className="bg-accent/8 border-b border-accent/15 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16">
            {[
              { value: "500+", label: "Gaming Accounts Listed" },
              { value: "10,000+", label: "Buyers Trust Us" },
              { value: "99%", label: "Satisfaction Rate" },
            ].map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                data-ocid={`stat-${i}`}
              >
                <span className="text-3xl font-display font-black text-accent text-glow-accent">
                  {value}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section className="bg-background py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto space-y-5"
          >
            <h2 className="text-3xl font-display font-black uppercase tracking-tight text-foreground">
              READY TO{" "}
              <span className="text-accent text-glow-accent">PLAY?</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              Join thousands of Indian gamers buying and selling accounts safely
              on Gaming Zone India.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link to="/listings">
                <Button
                  className="btn-accent px-10 h-11 text-sm"
                  data-ocid="final-browse-cta"
                >
                  Browse Accounts
                </Button>
              </Link>
              <Link to="/auth">
                <Button
                  variant="outline"
                  className="h-11 text-sm border-border hover:border-accent/40 transition-smooth"
                  data-ocid="final-register-cta"
                >
                  Login / Register
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
