import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * haldi  — primary action (orange, the one bold colour on a page)
 * mint   — secondary soft-lime action
 * dark   — curry-leaf green, for light backgrounds
 * light  — white, for dark (forest) sections
 * outline / ghost — tertiary
 * brand  — deep orange with white text (small spaces, badges)
 */
type Variant = "haldi" | "mint" | "brand" | "outline" | "dark" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  haldi: "bg-brand-500 text-white hover:bg-brand-400 shadow-soft",
  mint: "bg-leaf-300 text-ink hover:bg-leaf-400",
  brand: "bg-brand-700 text-white hover:bg-brand-800",
  outline: "border-2 border-ink/80 bg-transparent text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-leaf-900",
  light: "bg-white text-ink hover:bg-leaf-200",
  ghost: "text-ink underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-5 text-sm",
  md: "min-h-12 px-7 text-[15px]",
  lg: "min-h-14 px-9 text-base",
};

export function buttonClass(variant: Variant = "mint", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${extra}`;
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function LinkButton({ variant, size, className = "", children, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className = "", children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
