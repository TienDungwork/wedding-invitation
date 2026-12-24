import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--ink-primary)] text-[var(--ink-inverse)] border border-[var(--ink-primary)] hover:opacity-90 active:scale-[0.985]",
  accent:
    "bg-[var(--accent-wax)] text-[var(--ink-inverse)] border border-[var(--accent-wax)] hover:bg-[var(--accent-wax-hover)] active:scale-[0.985]",
  secondary:
    "bg-transparent text-[var(--ink-primary)] border border-[var(--border-input)] hover:bg-[var(--bg-surface)] hover:border-[var(--ink-primary)] active:scale-[0.985]",
  ghost:
    "bg-transparent text-[var(--accent-wax)] border border-transparent hover:underline underline-offset-4",
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[4px] text-sm font-medium tracking-[0.06em] transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant]
      } ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
