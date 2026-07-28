import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" | "light"; className?: string };
export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  const styles = { primary: "bg-rose text-white shadow-[0_12px_28px_rgba(201,139,162,.32)] hover:bg-[#b97891]", secondary: "border border-mauve/25 bg-white/55 text-ink hover:border-rose hover:bg-white", light: "bg-white text-ink hover:bg-cream" };
  return <Link className={cn("inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:ring-offset-0", styles[variant], className)} {...props}>{children}</Link>;
}
