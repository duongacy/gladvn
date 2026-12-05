"use client";

import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";
import { OTPInput, OTPInputContext } from "input-otp";

import { cn } from "../../lib/utils";

const InputOTPContext = React.createContext(false);

function useInputOTPContext(componentName: string) {
  const isInsideInputOTP = React.useContext(InputOTPContext);
  if (!isInsideInputOTP && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <InputOTP>.`,
    );
  }
}

const inputOTPVariants = cva(
  "group/otp cn-input-otp inline-flex items-center has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "min-h-7",
        md: "min-h-8",
        lg: "min-h-9",
      },
    },
  },
);

type DistributiveOmit<T, K extends keyof unknown> = T extends unknown
  ? Omit<T, K>
  : never;

const InputOTP = React.forwardRef<
  React.ComponentRef<typeof OTPInput>,
  DistributiveOmit<React.ComponentProps<typeof OTPInput>, "size" | "children"> &
    VariantProps<typeof inputOTPVariants> & {
      containerClassName?: string;
      children?: React.ReactNode;
    }
>(({ className, containerClassName, size = "md", children, ...props }, ref) => {
  const renderSlots = React.useCallback(() => <>{children}</>, [children]);

  return (
    <InputOTPContext.Provider value={true}>
      <div
        data-slot="otp"
        data-size={size}
        className={cn(inputOTPVariants({ size }))}
      >
        <OTPInput
          {...(ref ? { ref } : {})}
          containerClassName={cn("flex items-center", containerClassName)}
          spellCheck={false}
          className={cn(
            "disabled:cursor-not-allowed disabled:opacity-100",
            className,
          )}
          render={renderSlots}
          {...props}
        />
      </div>
    </InputOTPContext.Provider>
  );
});
InputOTP.displayName = "InputOTP";

const InputOTPGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  useInputOTPContext("InputOTPGroup");
  return (
    <div
      ref={ref}
      data-slot="input-otp-group"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
});
InputOTPGroup.displayName = "InputOTPGroup";

const InputOTPSlot = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { index: number }
>(({ index, className, ...props }, ref) => {
  useInputOTPContext("InputOTPSlot");
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } =
    inputOTPContext?.slots?.[index] ?? {};

  return (
    <div
      ref={ref}
      data-slot="input-otp-slot"
      data-active={isActive ? "" : undefined}
      className={cn(
        "relative flex items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-900 transition-colors outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
        "aria-invalid:border-destructive-500 dark:aria-invalid:border-destructive-500",
        "data-active:z-10 data-active:border-primary-600 data-active:ring-3 data-active:ring-primary-500/20 dark:data-active:border-primary-400 dark:data-active:ring-primary-400/25",
        "data-active:aria-invalid:border-destructive-600 data-active:aria-invalid:ring-3 data-active:aria-invalid:ring-destructive-500/20 dark:data-active:aria-invalid:border-destructive-400 dark:data-active:aria-invalid:ring-destructive-400/25",
        "[:where([data-slot=otp][data-size=sm]_&)]:size-7",
        "[:where([data-slot=otp][data-size=md]_&)]:size-8",
        "[:where([data-slot=otp][data-size=lg]_&)]:size-9",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-neutral-900 duration-1000 dark:bg-neutral-100" />
        </div>
      )}
    </div>
  );
});
InputOTPSlot.displayName = "InputOTPSlot";

const InputOTPSeparator = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, children, ...props }, ref) => {
  useInputOTPContext("InputOTPSeparator");
  return (
    <div
      ref={ref}
      data-slot="input-otp-separator"
      className={cn(
        "flex items-center text-neutral-500 dark:text-neutral-400",
        "[:where([data-slot=otp][data-size=sm]_&>svg)]:size-3.5",
        "[:where([data-slot=otp][data-size=md]_&>svg)]:size-4",
        "[:where([data-slot=otp][data-size=lg]_&>svg)]:size-4",
        className,
      )}
      role="separator"
      {...props}
    >
      {children}
    </div>
  );
});
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
