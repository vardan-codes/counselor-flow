import { avatarColor } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Avatar({
  initials,
  colorKey,
  size = "md",
  muted = false,
  className,
}: {
  initials: string | null;
  colorKey?: string;
  size?: "sm" | "md" | "lg";
  muted?: boolean;
  className?: string;
}) {
  const sizes = {
    sm: "h-8 w-8 text-[11px]",
    md: "h-10 w-10 text-xs",
    lg: "h-12 w-12 text-sm",
  };
  if (muted || !initials) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-500",
          sizes[size],
          className
        )}
      >
        ?
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        avatarColor(colorKey ?? initials),
        sizes[size],
        className
      )}
    >
      {initials}
    </span>
  );
}
