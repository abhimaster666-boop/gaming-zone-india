import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ChevronDown,
  Gamepad2,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { UserRole } from "../backend";
import { useProfile } from "../hooks/useListings";

interface LayoutProps {
  children: ReactNode;
}

const navLinks = [
  { label: "Explore Market", href: "/listings" },
  { label: "Sell Accounts", href: "/seller/dashboard" },
  { label: "Support", href: "#support" },
];

export default function Layout({ children }: LayoutProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: profile } = useProfile();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoggedIn = !!identity;
  const displayName = profile?.displayName ?? profile?.username ?? "Player";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="dark min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header
        className="sticky top-0 z-50 bg-card border-b border-border shadow-elevated"
        data-ocid="nav"
      >
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center glow-cyan-sm group-hover:glow-cyan transition-smooth">
              <Gamepad2 className="w-5 h-5 text-accent" />
            </div>
            <div className="leading-none">
              <span className="block text-sm font-display font-bold text-foreground tracking-wide">
                GAMING ZONE
              </span>
              <span className="block text-xs font-bold text-accent tracking-widest">
                INDIA
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200 uppercase tracking-wide"
                activeProps={{ className: "text-accent" }}
              >
                {link.label}
              </Link>
            ))}
            {profile?.role === UserRole.admin && (
              <Link
                to="/admin"
                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200 uppercase tracking-wide"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Auth area */}
          <div className="flex items-center gap-3">
            {!isLoggedIn ? (
              <Button
                onClick={login}
                disabled={isLoggingIn}
                className="btn-accent text-sm"
                data-ocid="nav-login-btn"
              >
                {isLoggingIn ? "Connecting..." : "Login / Register"}
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/60 border border-border hover:border-accent/40 transition-smooth"
                    data-ocid="nav-profile-btn"
                  >
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="bg-accent/20 text-accent text-xs font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block text-sm font-semibold max-w-[100px] truncate">
                      {displayName}
                    </span>
                    {profile?.sellerStatus === "verified" && (
                      <Badge className="hidden sm:flex badge-verified text-[10px] px-1.5 py-0">
                        <ShieldCheck className="w-2.5 h-2.5" />
                      </Badge>
                    )}
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 bg-popover border-border"
                >
                  <DropdownMenuItem
                    onClick={() => router.navigate({ to: "/buyer/history" })}
                    className="gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> My Purchases
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.navigate({ to: "/seller/dashboard" })}
                    className="gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Seller Dashboard
                  </DropdownMenuItem>
                  {profile?.role === UserRole.admin && (
                    <DropdownMenuItem
                      onClick={() => router.navigate({ to: "/admin" })}
                      className="gap-2"
                    >
                      <User className="w-4 h-4" /> Admin Panel
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={clear}
                    className="gap-2 text-destructive focus:text-destructive"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile hamburger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  data-ocid="nav-mobile-menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="bg-card border-border w-64 pt-8"
              >
                <div className="flex items-center gap-2 mb-8">
                  <Gamepad2 className="w-6 h-6 text-accent" />
                  <span className="font-display font-bold text-lg">
                    GAMING ZONE INDIA
                  </span>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm font-semibold text-muted-foreground hover:text-accent transition-colors uppercase tracking-wide"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8" id="support">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-accent" />
              <span className="font-display font-bold text-sm text-foreground">
                GAMING ZONE INDIA
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                Escrow Protected
              </span>
              <span>Verified Sellers</span>
              <span>14-Day Dispute Window</span>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
