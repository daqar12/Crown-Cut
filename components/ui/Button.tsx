import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-none transition-all duration-300 font-accent tracking-wider uppercase font-medium disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          {
            "bg-gold text-black hover:bg-white hover:text-black": variant === "primary",
            "bg-muted text-foreground hover:bg-muted/80": variant === "secondary",
            "border border-gold text-gold hover:bg-gold hover:text-black": variant === "outline",
            "bg-transparent text-foreground hover:text-gold": variant === "ghost",
            "h-10 px-6 text-sm": size === "sm",
            "h-14 px-8 text-base": size === "md",
            "h-16 px-10 text-lg": size === "lg",
            "h-10 w-10 p-0 text-base": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
