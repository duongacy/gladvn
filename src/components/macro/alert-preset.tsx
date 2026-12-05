"use client";

import * as React from "react";

import { XIcon } from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertIcon,
  type AlertProps,
  AlertTitle,
} from "../../components/micro/alert";
import { Button } from "../../components/micro/button";
import { cn } from "../../lib/utils";

export type AlertPresetProps = AlertProps & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactElement;
  action?: React.ReactNode;
  dismissible?: boolean;
  dismissAriaLabel?: string;
  onDismiss?: () => void;
  defaultOpen?: boolean;
};

const AlertPreset = React.forwardRef<HTMLDivElement, AlertPresetProps>(
  (
    {
      title,
      description,
      icon,
      action,
      dismissible = false,
      dismissAriaLabel = "Dismiss alert",
      onDismiss,
      defaultOpen = true,
      children,
      color = "info",
      className,
      ...props
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = React.useState(defaultOpen);

    const handleDismiss = React.useCallback(() => {
      setIsOpen(false);
      onDismiss?.();
    }, [onDismiss]);

    if (!isOpen) return null;

    return (
      <Alert
        ref={ref}
        color={color}
        className={cn(
          "flex flex-col gap-3 @sm/alert:flex-row @sm/alert:items-start",
          {
            "pr-8 data-[size=sm]:pr-7 data-[size=lg]:pr-10": dismissible,
          },
          className,
        )}
        {...props}
      >
        <div className="flex flex-1 items-start gap-3">
          {icon && <AlertIcon render={icon} className="mt-0.5 shrink-0" />}
          <div className="min-w-0 flex-1 space-y-0.5">
            {title && <AlertTitle>{title}</AlertTitle>}
            {description && <AlertDescription>{description}</AlertDescription>}
            {children}
          </div>
        </div>
        {action && (
          <AlertAction className="shrink-0 @sm/alert:ml-4">
            {action}
          </AlertAction>
        )}
        {dismissible && (
          <Button
            variant="ghost"
            color={color as React.ComponentProps<typeof Button>["color"]}
            size="sm"
            className="absolute top-1 right-1 size-6 p-0 data-[size=sm]:size-5 data-[size=lg]:size-7"
            onClick={handleDismiss}
            aria-label={dismissAriaLabel}
            iconOnly
          >
            <XIcon aria-hidden="true" />
          </Button>
        )}
      </Alert>
    );
  },
);

AlertPreset.displayName = "AlertPreset";

export { AlertPreset };
