"use client";

import * as React from "react";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";
import { ThemeWrapper } from "./theme-provider";

const ConfirmContentContext = React.createContext(false);

function useConfirmContent(componentName: string) {
  const isInsideContent = React.useContext(ConfirmContentContext);
  if (process.env.NODE_ENV !== "production" && !isInsideContent) {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <ConfirmContent>. ` +
        `Nếu dùng bên ngoài, contextual sizing sẽ không hoạt động.`,
    );
  }
}

function Confirm({ ...props }: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="confirm" {...props} />;
}

const ConfirmTrigger = React.forwardRef<
  React.ComponentRef<typeof AlertDialogPrimitive.Trigger>,
  AlertDialogPrimitive.Trigger.Props
>(function ConfirmTrigger(props, ref) {
  return (
    <AlertDialogPrimitive.Trigger
      ref={ref}
      data-slot="confirm-trigger"
      {...props}
    />
  );
});
ConfirmTrigger.displayName = "ConfirmTrigger";

const ConfirmOverlay = React.forwardRef<
  React.ComponentRef<typeof AlertDialogPrimitive.Backdrop>,
  AlertDialogPrimitive.Backdrop.Props
>(function ConfirmOverlay({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Backdrop
      ref={ref}
      data-slot="confirm-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-neutral-950/35 duration-100 supports-backdrop-filter:backdrop-blur-xs dark:bg-black/60 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className,
      )}
      {...props}
    />
  );
});
ConfirmOverlay.displayName = "ConfirmOverlay";

const ConfirmContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Popup> & {
    container?: React.ComponentProps<
      typeof AlertDialogPrimitive.Portal
    >["container"];
    size?: Size;
  }
>(({ className, children, container, size = "md", ...props }, ref) => (
  <AlertDialogPrimitive.Portal container={container}>
    <ThemeWrapper>
      <ConfirmOverlay />
      <AlertDialogPrimitive.Popup
        ref={ref}
        data-slot="confirm-content"
        data-size={size}
        className={cn(
          "group/confirm-content fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] min-w-0 -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-xl bg-white p-4 text-neutral-900 shadow-xl ring-1 ring-neutral-200 duration-100 outline-none *:min-w-0 dark:bg-neutral-900 dark:text-neutral-100 dark:ring-neutral-700/80",
          "[:where(&)]:max-w-[calc(100%-2rem)]",
          "[:where(&[data-size=sm])]:sm:max-w-xs",
          "[:where(&[data-size=md])]:sm:max-w-sm",
          "[:where(&[data-size=lg])]:sm:max-w-md",
          "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        )}
        {...props}
      >
        <ConfirmContentContext value={true}>{children}</ConfirmContentContext>
      </AlertDialogPrimitive.Popup>
    </ThemeWrapper>
  </AlertDialogPrimitive.Portal>
));
ConfirmContent.displayName = "ConfirmContent";

function ConfirmHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="confirm-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

function ConfirmFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="confirm-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t border-t-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:justify-end dark:border-t-neutral-800 dark:bg-neutral-800/50",
        className,
      )}
      {...props}
    />
  );
}

function ConfirmMedia({ className, ...props }: React.ComponentProps<"div">) {
  useConfirmContent("ConfirmMedia");
  return (
    <div
      data-slot="confirm-media"
      className={cn(
        "inline-flex items-center justify-center [:where(&>svg)]:size-6",
        "[:where([data-slot=confirm-content][data-size=sm]_&)]:size-8",
        "[:where([data-slot=confirm-content][data-size=md]_&)]:size-10",
        "[:where([data-slot=confirm-content][data-size=lg]_&)]:size-12",
        className,
      )}
      {...props}
    />
  );
}

function ConfirmTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  useConfirmContent("ConfirmTitle");
  return (
    <AlertDialogPrimitive.Title
      data-slot="confirm-title"
      className={cn(
        "font-heading font-medium text-neutral-900 dark:text-neutral-100",
        "[:where([data-slot=confirm-content][data-size=sm]_&)]:text-sm",
        "[:where([data-slot=confirm-content][data-size=md]_&)]:text-base",
        "[:where([data-slot=confirm-content][data-size=lg]_&)]:text-lg",
        className,
      )}
      {...props}
    />
  );
}

function ConfirmDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  useConfirmContent("ConfirmDescription");
  return (
    <AlertDialogPrimitive.Description
      data-slot="confirm-description"
      className={cn(
        "text-balance text-neutral-500 md:text-pretty dark:text-neutral-400",
        "[:where([data-slot=confirm-content][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=confirm-content][data-size=md]_&)]:text-sm",
        "[:where([data-slot=confirm-content][data-size=lg]_&)]:text-base",
        className,
      )}
      {...props}
    />
  );
}

export {
  Confirm,
  ConfirmContent,
  ConfirmDescription,
  ConfirmFooter,
  ConfirmHeader,
  ConfirmMedia,
  ConfirmOverlay,
  ConfirmTitle,
  ConfirmTrigger,
};
