import type { ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 active:not-disabled:scale-[0.96]",
  {
    variants: {
      variant: {
        primary: "bg-parchment text-accent-foreground hover:bg-foreground",
        ghost:
          "bg-transparent text-parchment shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-parchment)_22%,transparent)] hover:bg-parchment/8",
        bronze: "bg-accent text-accent-foreground hover:bg-accent/90",
        quiet: "text-muted hover:text-foreground",
      },
      size: {
        lg: "h-12 px-7 text-sm tracking-[0.08em] rounded-none",
        md: "h-10 px-4 text-sm tracking-[0.06em] rounded-none",
        sm: "h-9 px-3 text-xs tracking-[0.06em] rounded-none",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
