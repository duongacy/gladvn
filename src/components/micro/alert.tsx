import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const AlertContext = React.createContext(false);

function useAlertContext(componentName: string) {
  const isInsideAlert = React.useContext(AlertContext);
  if (process.env.NODE_ENV !== "production" && !isInsideAlert) {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <Alert>. ` +
        `Nếu dùng bên ngoài, contextual sizing sẽ không hoạt động.`,
    );
  }
}

const alertVariants = cva(
  "@container/alert group/alert relative rounded-lg border border-neutral-200 bg-white text-left text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 [&:has(>[data-slot=alert-icon])]:grid [&:has(>[data-slot=alert-icon])]:grid-cols-[auto_1fr] [&:has(>[data-slot=alert-icon])]:items-start",
  {
    variants: {
      color: {
        primary:
          "border-primary-200 bg-primary-50 text-primary-800 dark:border-primary-800/70 dark:bg-primary-950/50 dark:text-primary-200",
        secondary:
          "border-neutral-200 bg-neutral-50 text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",
        info: "border-info-200 bg-info-50 text-info-800 dark:border-info-800/70 dark:bg-info-950/50 dark:text-info-200",
        destructive:
          "border-destructive-200 bg-destructive-50 text-destructive-800 dark:border-destructive-800/70 dark:bg-destructive-950/50 dark:text-destructive-200",
        success:
          "border-success-200 bg-success-50 text-success-800 dark:border-success-800/70 dark:bg-success-950/50 dark:text-success-200",
        warning:
          "border-warning-200 bg-warning-50 text-warning-800 dark:border-warning-800/70 dark:bg-warning-950/50 dark:text-warning-200",
        tertiary:
          "border-tertiary-200 bg-tertiary-50 text-tertiary-800 dark:border-tertiary-800/70 dark:bg-tertiary-950/50 dark:text-tertiary-200",
      },
      size: {
        sm: "gap-x-1.5 gap-y-0.5 px-2.5 py-2 text-xs",
        md: "gap-x-2 gap-y-0.5 px-3 py-2.5 text-sm",
        lg: "gap-x-2.5 gap-y-1 px-3.5 py-3 text-base",
      },
    },
  },
);

export type AlertProps = Omit<React.ComponentProps<"div">, "color"> &
  VariantProps<typeof alertVariants>;

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { className, color = "info", size = "md", children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="alert"
      data-size={size}
      data-color={color}
      role="alert"
      className={cn(alertVariants({ color, size }), className)}
      {...props}
    >
      <AlertContext value={true}>{children}</AlertContext>
    </div>
  );
});
Alert.displayName = "Alert";

export type AlertTitleProps = React.ComponentProps<"div">;

const AlertTitle = React.forwardRef<HTMLDivElement, AlertTitleProps>(
  function AlertTitle({ className, ...props }, ref) {
    useAlertContext("AlertTitle");
    return (
      <div
        ref={ref}
        data-slot="alert-title"
        className={cn(
          "font-medium leading-snug [:where([data-slot=alert]:has(>[data-slot=alert-icon])>&)]:col-start-2",
          className,
        )}
        {...props}
      />
    );
  },
);
AlertTitle.displayName = "AlertTitle";

export type AlertDescriptionProps = React.ComponentProps<"div">;

const AlertDescription = React.forwardRef<
  HTMLDivElement,
  AlertDescriptionProps
>(function AlertDescription({ className, ...props }, ref) {
  useAlertContext("AlertDescription");
  return (
    <div
      ref={ref}
      data-slot="alert-description"
      className={cn(
        "leading-relaxed text-balance text-neutral-600 md:text-pretty dark:text-neutral-400 [:where([data-slot=alert]:has(>[data-slot=alert-icon])>&)]:col-start-2",
        "group-data-[color=primary]/alert:text-primary-700 dark:group-data-[color=primary]/alert:text-primary-300",
        "group-data-[color=secondary]/alert:text-neutral-600 dark:group-data-[color=secondary]/alert:text-neutral-400",
        "group-data-[color=info]/alert:text-info-700 dark:group-data-[color=info]/alert:text-info-300",
        "group-data-[color=destructive]/alert:text-destructive-700 dark:group-data-[color=destructive]/alert:text-destructive-300",
        "group-data-[color=success]/alert:text-success-700 dark:group-data-[color=success]/alert:text-success-300",
        "group-data-[color=warning]/alert:text-warning-700 dark:group-data-[color=warning]/alert:text-warning-300",
        "group-data-[color=tertiary]/alert:text-tertiary-700 dark:group-data-[color=tertiary]/alert:text-tertiary-300",
        className,
      )}
      {...props}
    />
  );
});
AlertDescription.displayName = "AlertDescription";

export type AlertActionProps = React.ComponentProps<"div">;

const AlertAction = React.forwardRef<HTMLDivElement, AlertActionProps>(
  function AlertAction({ className, ...props }, ref) {
    useAlertContext("AlertAction");
    return (
      <div
        ref={ref}
        data-slot="alert-action"
        className={cn(
          "[:where([data-slot=alert]:has(>[data-slot=alert-icon])>&)]:col-start-2",
          className,
        )}
        {...props}
      />
    );
  },
);
AlertAction.displayName = "AlertAction";

export type AlertIconProps = useRender.ComponentProps<"div">;

const AlertIcon = React.forwardRef<HTMLDivElement, AlertIconProps>(
  function AlertIcon({ className, render, ...props }, ref) {
    useAlertContext("AlertIcon");
    return useRender({
      render,
      ref,
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-hidden": true,
          className: cn(
            "mt-0.5 shrink-0 text-current",
            "[:where([data-slot=alert][data-size=sm]_&)]:size-3.5",
            "[:where([data-slot=alert][data-size=md]_&)]:size-4",
            "[:where([data-slot=alert][data-size=lg]_&)]:size-5",
            className,
          ),
          "data-slot": "alert-icon",
        } as React.ComponentProps<"div">,
        props,
      ),
    });
  },
);
AlertIcon.displayName = "AlertIcon";

export { Alert, AlertAction, AlertDescription, AlertIcon, AlertTitle };
