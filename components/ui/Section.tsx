import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface SectionProps extends HTMLAttributes<HTMLDivElement> {
  container?: boolean;
}

const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ className, container = true, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("py-20 md:py-24", className)}
        {...props}
      >
        {container ? (
          <div className="container mx-auto px-6 md:px-12">{children}</div>
        ) : (
          children
        )}
      </section>
    );
  }
);
Section.displayName = "Section";

export { Section };
