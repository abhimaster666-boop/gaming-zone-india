import { j as jsxRuntimeExports, m as cn } from "./index-ClEAPcpS.js";
import { S as Star } from "./star-N-Sj8Eok.js";
const SIZES = { sm: "w-3 h-3", md: "w-4 h-4", lg: "w-5 h-5" };
function StarRating({
  rating,
  max = 5,
  size = "md",
  interactive = false,
  onChange,
  className
}) {
  const starSize = SIZES[size];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("flex items-center gap-0.5", className),
      role: "img",
      "aria-label": `${rating} out of ${max} stars`,
      children: Array.from({ length: max }, (_, i) => {
        const starNum = i + 1;
        const filled = starNum <= Math.round(rating);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: !interactive,
            onClick: () => interactive && (onChange == null ? void 0 : onChange(starNum)),
            className: cn(
              "transition-smooth",
              interactive ? "cursor-pointer hover:scale-110" : "cursor-default pointer-events-none"
            ),
            "aria-label": `${starNum} star${starNum !== 1 ? "s" : ""}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: cn(
                  starSize,
                  filled ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/40"
                )
              }
            )
          },
          `star-${starNum}`
        );
      })
    }
  );
}
export {
  StarRating as S
};
