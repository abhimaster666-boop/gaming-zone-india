import { c as createLucideIcon, S as ShieldCheck, j as jsxRuntimeExports, m as cn, y as SellerStatus } from "./index-ClEAPcpS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const STATUS_CONFIG = {
  [SellerStatus.verified]: {
    label: "Verified Seller",
    icon: ShieldCheck,
    className: "bg-yellow-500/10 border-yellow-500/40 text-yellow-400"
  },
  [SellerStatus.pending]: {
    label: "Pending Review",
    icon: Clock,
    className: "bg-accent/10 border-accent/30 text-accent"
  },
  [SellerStatus.unverified]: {
    label: "Unverified",
    icon: CircleHelp,
    className: "bg-muted/40 border-border text-muted-foreground"
  },
  [SellerStatus.rejected]: {
    label: "Rejected",
    icon: CircleX,
    className: "bg-destructive/10 border-destructive/30 text-destructive"
  }
};
function SellerBadge({ status, className }) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold",
        config.className,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
        config.label
      ]
    }
  );
}
const VARIANT_STYLES = {
  success: "bg-green-500/10 border-green-500/30 text-green-400",
  warning: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
  danger: "bg-destructive/10 border-destructive/30 text-destructive",
  info: "bg-accent/10 border-accent/30 text-accent",
  default: "bg-muted/40 border-border text-muted-foreground"
};
function StatusBadge({
  label,
  variant = "default",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-semibold",
        VARIANT_STYLES[variant],
        className
      ),
      children: label
    }
  );
}
export {
  Clock as C,
  SellerBadge as S,
  StatusBadge as a,
  CircleX as b
};
