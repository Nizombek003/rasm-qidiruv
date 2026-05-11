import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-[rgba(139,92,246,0.22)] bg-[#111827]/75 shadow-2xl shadow-black/20", className)} {...props} />;
}
