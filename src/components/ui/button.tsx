import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-card hover:bg-orange-500 disabled:bg-orange-300",
  secondary:
    "bg-panel/85 text-ink border border-white/50 hover:bg-panel dark:border-white/10",
  ghost: "bg-transparent text-muted hover:bg-white/10 hover:text-ink",
  danger: "bg-danger text-white hover:bg-red-500"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 rounded-xl px-3 text-sm",
  md: "h-11 rounded-2xl px-4 text-sm",
  lg: "h-14 rounded-2xl px-5 text-base"
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  iconLeft,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all disabled:cursor-not-allowed disabled:opacity-70",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {iconLeft}
      {children}
    </button>
  );
}
