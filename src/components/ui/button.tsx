import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonStyles = cva("button", {
  variants: {
    variant: {
      primary: "button--primary",
      solutions: "button--solutions",
      academy: "button--academy",
      outline: "button--outline",
      ghost: "button--ghost",
    },
    size: {
      default: "",
      small: "button--small",
      icon: "button--icon",
    },
  },
  defaultVariants: { variant: "primary", size: "default" },
});

type ButtonVariants = VariantProps<typeof buttonStyles>;
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariants & { href?: never };
type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & ButtonVariants & { href: string };

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}

export function LinkButton({ className, variant, size, ...props }: LinkButtonProps) {
  return <a className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}
