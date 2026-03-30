import { cn } from "@/lib/utils";

export function Checkbox({ className, checked = false, onCheckedChange, ...props }) {
  return (
    <input
      type="checkbox"
      checked={Boolean(checked)}
      onChange={(event) => onCheckedChange?.(event.target.checked)}
      className={cn("h-4 w-4 rounded border-slate-300 accent-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-soft)]", className)}
      {...props}
    />
  );
}
