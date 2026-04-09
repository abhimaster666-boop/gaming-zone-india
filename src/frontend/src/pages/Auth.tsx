import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useRouter } from "@tanstack/react-router";
import { Gamepad2, User, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import LoadingSpinner from "../components/LoadingSpinner";
import { useProfile, useRegister } from "../hooks/useListings";
import { useStore } from "../store/useStore";

export default function Auth() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { mutateAsync: register, isPending: registering } = useRegister();
  const setCurrentUser = useStore((s) => s.setCurrentUser);
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");

  if (profileLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <LoadingSpinner label="Checking account..." />
      </div>
    );
  }

  // Already registered — redirect
  if (profile) {
    setCurrentUser(profile);
    router.navigate({ to: "/" });
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !displayName.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      const user = await register({
        username: username.trim(),
        displayName: displayName.trim(),
      });
      setCurrentUser(user);
      toast.success(`Welcome to Gaming Zone India, ${user.displayName}!`);
      router.navigate({ to: "/" });
    } catch {
      toast.error("Registration failed. Username may already be taken.");
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-background py-16 px-4">
      <div className="w-full max-w-sm">
        {/* Logo mark */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto mb-4 glow-cyan">
            <Gamepad2 className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl font-display font-black">
            GAMING ZONE <span className="text-accent">INDIA</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            India's Premier Gaming Marketplace
          </p>
        </div>

        {!identity ? (
          /* Step 1: Connect with Internet Identity */
          <div className="bg-card border border-border rounded-xl p-6 text-center space-y-4">
            <div className="flex items-center gap-2 justify-center mb-2">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold">
                Secure Decentralized Login
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Gaming Zone India uses Internet Identity for secure, passwordless
              authentication. No email or password required.
            </p>
            <Button
              className="btn-accent w-full h-11"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="auth-login-btn"
            >
              {isLoggingIn
                ? "Connecting..."
                : "Login / Register with Internet Identity"}
            </Button>
          </div>
        ) : (
          /* Step 2: Complete registration */
          <div className="bg-card border border-border rounded-xl p-6 space-y-5">
            <div className="text-center">
              <User className="w-10 h-10 text-accent mx-auto mb-2" />
              <h2 className="font-display font-bold text-lg">
                Create Your Profile
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                One-time setup to complete registration
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <Label htmlFor="username">Username *</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="gamer_pro123"
                  className="mt-1"
                  data-ocid="auth-username-input"
                />
              </div>
              <div>
                <Label htmlFor="displayName">Display Name *</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Pro Gamer"
                  className="mt-1"
                  data-ocid="auth-displayname-input"
                />
              </div>
              <Button
                type="submit"
                className="btn-accent w-full h-11"
                disabled={registering}
                data-ocid="auth-register-btn"
              >
                {registering ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
