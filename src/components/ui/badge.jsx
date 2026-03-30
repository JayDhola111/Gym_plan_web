import { cn } from "@/lib/utils";

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-slate-300 px-2.5 py-0.5 text-xs font-semibold",
        className
      )}
      {...props}
    />
  );
}
