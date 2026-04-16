import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "secondary";
  className?: string;
}

export function Badge({ children, variant = "accent", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full uppercase tracking-wide",
        {
          "bg-accent/20 text-accent": variant === "accent",
          "bg-bg-tertiary text-text-secondary": variant === "secondary",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
