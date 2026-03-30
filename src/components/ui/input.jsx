import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full rounded-md border border-slate-200 bg-white/85 px-3 py-2 text-sm text-slate-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-[var(--accent-color)] focus:ring-4 focus:ring-[var(--accent-soft)]",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
