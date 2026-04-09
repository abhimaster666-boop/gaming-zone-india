import { s as useInternetIdentity, A as useProfile, a9 as useRegister, t as useRouter, r as reactExports, j as jsxRuntimeExports, b as LoadingSpinner, aa as Gamepad2, B as Button, U as User, K as ue } from "./index-ClEAPcpS.js";
import { L as Label, I as Input } from "./label-DXCxm3FI.js";
import { u as useStore } from "./useStore-BJfsvfJW.js";
import { Z as Zap } from "./zap-Ct3sLca7.js";
function Auth() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { mutateAsync: register, isPending: registering } = useRegister();
  const setCurrentUser = useStore((s) => s.setCurrentUser);
  const router = useRouter();
  const [username, setUsername] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Checking account..." }) });
  }
  if (profile) {
    setCurrentUser(profile);
    router.navigate({ to: "/" });
    return null;
  }
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username.trim() || !displayName.trim()) {
      ue.error("Please fill in all fields");
      return;
    }
    try {
      const user = await register({
        username: username.trim(),
        displayName: displayName.trim()
      });
      setCurrentUser(user);
      ue.success(`Welcome to Gaming Zone India, ${user.displayName}!`);
      router.navigate({ to: "/" });
    } catch {
      ue.error("Registration failed. Username may already be taken.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center bg-background py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto mb-4 glow-cyan", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gamepad2, { className: "w-8 h-8 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-black", children: [
        "GAMING ZONE ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "INDIA" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "India's Premier Gaming Marketplace" })
    ] }),
    !identity ? (
      /* Step 1: Connect with Internet Identity */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 text-center space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Secure Decentralized Login" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Gaming Zone India uses Internet Identity for secure, passwordless authentication. No email or password required." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "btn-accent w-full h-11",
            onClick: login,
            disabled: isLoggingIn,
            "data-ocid": "auth-login-btn",
            children: isLoggingIn ? "Connecting..." : "Login / Register with Internet Identity"
          }
        )
      ] })
    ) : (
      /* Step 2: Complete registration */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-10 h-10 text-accent mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg", children: "Create Your Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "One-time setup to complete registration" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRegister, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "username", children: "Username *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "username",
                value: username,
                onChange: (e) => setUsername(e.target.value),
                placeholder: "gamer_pro123",
                className: "mt-1",
                "data-ocid": "auth-username-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", children: "Display Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "displayName",
                value: displayName,
                onChange: (e) => setDisplayName(e.target.value),
                placeholder: "Pro Gamer",
                className: "mt-1",
                "data-ocid": "auth-displayname-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "btn-accent w-full h-11",
              disabled: registering,
              "data-ocid": "auth-register-btn",
              children: registering ? "Creating Account..." : "Create Account"
            }
          )
        ] })
      ] })
    )
  ] }) });
}
export {
  Auth as default
};
