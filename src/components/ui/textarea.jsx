import React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-md border border-slate-200 bg-white/85 px-3 py-2 text-sm text-slate-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-[var(--accent-color)] focus:ring-4 focus:ring-[var(--accent-soft)]",
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
