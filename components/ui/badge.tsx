import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.14)] px-3 py-1 text-xs font-semibold text-white",
        className
      )}
      {...props}
    />
  );
}
