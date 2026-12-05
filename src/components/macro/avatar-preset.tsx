import * as React from "react";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "../../components/micro/avatar";
import { cn } from "../../lib/utils";

export type AvatarPresetProps = React.ComponentProps<typeof Avatar> & {
  src?: string;
  alt?: string;
  fallback?: React.ReactNode;
  status?: "online" | "offline" | "away" | "busy";
};

function getInitials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1)
    return parts[0]?.substring(0, 2).toUpperCase() ?? "??";
  return (
    (parts[0]?.charAt(0) ?? "") + (parts[parts.length - 1]?.charAt(0) ?? "")
  ).toUpperCase();
}

const AvatarPreset = React.forwardRef<
  React.ComponentRef<typeof Avatar>,
  AvatarPresetProps
>(({ src, alt = "", fallback, status, ...avatarProps }, ref) => {
  const generatedFallback = fallback ?? getInitials(alt);

  return (
    <Avatar ref={ref} {...avatarProps}>
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback>{generatedFallback}</AvatarFallback>
      {status && (
        <AvatarBadge
          aria-label={status}
          className={cn("absolute right-0 bottom-0 z-10", {
            "bg-success-500 dark:bg-success-400": status === "online",
            "bg-warning-500 dark:bg-warning-400": status === "away",
            "bg-destructive-500 dark:bg-destructive-400": status === "busy",
            "bg-neutral-400 dark:bg-neutral-500": status === "offline",
          })}
        />
      )}
      {avatarProps.children}
    </Avatar>
  );
});
AvatarPreset.displayName = "AvatarPreset";

export { AvatarPreset };
