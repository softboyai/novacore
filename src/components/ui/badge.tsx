import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type BadgeKind = "built" | "pilot" | "service" | "workshop" | "example";

export function Badge({
  kind,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { kind: BadgeKind }) {
  return (
    <span className={cn("status-badge", `status-badge--${kind}`, className)} {...props}>
      {props.children}
    </span>
  );
}
