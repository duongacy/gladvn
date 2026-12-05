import React from "react";
import { cn } from "@/lib/utils";

export function CodeBlock({
  type,
  title,
  className,
  preview,
  children
}: {
  type: "success" | "destructive";
  title: React.ReactNode;
  className?: string;
  preview?: React.ReactNode;
  children: React.ReactNode;
}) {
  const isSuccess = type === "success";
  return (
    <div
      className={cn(
        "rounded-sm overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900",
        {
          "border-l-[4px] border-l-success-600 dark:border-l-success-400": isSuccess,
          "border-l-[4px] border-l-destructive-600 dark:border-l-destructive-400": !isSuccess,
        },
        className
      )}
    >
      <div
        className={cn(
          "px-4 py-2 font-semibold flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60",
          {
            "text-success-700 dark:text-success-400": isSuccess,
            "text-destructive-700 dark:text-destructive-400": !isSuccess,
          }
        )}
      >
        {isSuccess ? "✅" : "❌"} {title}
      </div>

      {preview && (
        <div className="p-8 flex items-center justify-center border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-x-auto">
          {preview}
        </div>
      )}

      <div
        className={cn(
          "text-neutral-600 dark:text-neutral-400 px-4 py-3 leading-relaxed font-mono text-[11px] sm:text-xs overflow-x-auto"
        )}
      >
        {children}
      </div>
    </div>
  );
}
