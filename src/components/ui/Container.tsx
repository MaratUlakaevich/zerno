import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto px-5 lg:px-10",
        size === "default" && "max-w-[1400px]",
        size === "wide" && "max-w-[1600px]",
        size === "narrow" && "max-w-[1100px]",
        className
      )}
    >
      {children}
    </div>
  );
}
