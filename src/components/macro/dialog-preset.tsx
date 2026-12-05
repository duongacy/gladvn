"use client";

import * as React from "react";

import { XIcon } from "lucide-react";

import { Button } from "../../components/micro/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/micro/dialog";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

type DialogPresetProps = Omit<
  React.ComponentProps<typeof Dialog>,
  "children"
> & {
  children?: React.ReactNode;
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  size?: Size;
  showCloseButton?: boolean;
  closeAriaLabel?: string;
  className?: string;
  "data-testid"?: string;
};

const DialogPreset = React.forwardRef<HTMLDivElement, DialogPresetProps>(
  (
    {
      trigger,
      title,
      description,
      footer,
      size = "md",
      showCloseButton = true,
      closeAriaLabel = "Close",
      className,
      "data-testid": dataTestId,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <Dialog {...props}>
        {trigger && <DialogTrigger render={trigger} />}

        <DialogContent
          ref={ref}
          data-testid={dataTestId}
          className={cn(
            "flex flex-col gap-0 overflow-hidden p-0",
            {
              "sm:max-w-md": size === "sm",
              "sm:max-w-lg": size === "md",
              "sm:max-w-xl": size === "lg",
            },
            className,
          )}
        >
          {!title && <DialogTitle className="sr-only">Dialog</DialogTitle>}

          {(title || description) && (
            <DialogHeader className="shrink-0 p-4 pb-0">
              {title && <DialogTitle>{title}</DialogTitle>}
              {description && (
                <DialogDescription>{description}</DialogDescription>
              )}
            </DialogHeader>
          )}

          <DialogBody className="p-4">{children}</DialogBody>

          {footer && (
            <DialogFooter className="shrink-0 rounded-b-xl border-t border-t-neutral-200 bg-neutral-50 p-4 dark:border-t-neutral-800 dark:bg-neutral-800/50">
              {footer}
            </DialogFooter>
          )}

          {showCloseButton && (
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  color="secondary"
                  className="absolute top-2 right-2"
                  size="sm"
                  iconOnly
                />
              }
            >
              <XIcon aria-hidden="true" />
              <span className="sr-only">{closeAriaLabel}</span>
            </DialogClose>
          )}
        </DialogContent>
      </Dialog>
    );
  },
);

DialogPreset.displayName = "DialogPreset";

export { DialogPreset };
export type { DialogPresetProps };
