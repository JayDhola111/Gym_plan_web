import React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  default: "border border-slate-900 bg-slate-900 text-white shadow-[0_8px_18px_rgba(15,23,42,0.2)] hover:bg-slate-800",
  outline: "border border-slate-200 bg-white/90 text-slate-900 shadow-[0_4px_12px_rgba(15,23,42,0.06)] hover:bg-white",
};

export const Button = React.forwardRef(
  ({ className, variant = "default", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] focus-visible:ring-offset-2",
          variantStyles[variant] || variantStyles.default,
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
