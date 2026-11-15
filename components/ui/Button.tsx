import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid:
    "bg-paper text-ink hover:shadow-[0_16px_50px_-16px_rgba(238,242,251,.65)] hover:-translate-y-[1px]",
  outline:
    "border border-line bg-ink/50 text-paper backdrop-blur-sm hover:border-blue-soft/70 hover:bg-blue/10 hover:-translate-y-[1px]",
  ghost: "text-muted hover:text-paper",
};

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-400 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
