"use client";

import * as React from "react";

import { Button } from "../../components/micro/button";
import {
  Confirm,
  ConfirmContent,
  ConfirmDescription,
  ConfirmFooter,
  ConfirmHeader,
  ConfirmMedia,
  ConfirmTitle,
  ConfirmTrigger,
} from "../../components/micro/confirm";
import type { Color, Size, Variant } from "../../lib/types";

export type ConfirmPresetProps = {
  trigger?: React.ReactElement;
  open?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  onYes?: () => void;
  onNo?: () => void;
  yesLabel?: string;
  noLabel?: string;
  yesColor?: Color;
  noColor?: Color;
  yesVariant?: Variant;
  noVariant?: Variant;
  icon?: React.ReactNode;
  isLoading?: boolean;
  loadingLabel?: string;
  size?: Size;
  className?: string;
  "data-testid"?: string;
  children?: React.ReactNode;
};

const ConfirmPreset = React.forwardRef<HTMLDivElement, ConfirmPresetProps>(
  (
    {
      trigger,
      open,
      title = "Are you sure?",
      description,
      onYes,
      onNo,
      yesLabel = "Confirm",
      noLabel = "Cancel",
      yesColor = "destructive",
      noColor = "secondary",
      yesVariant = "solid",
      noVariant = "outline",
      icon,
      isLoading = false,
      loadingLabel = "Processing...",
      size = "sm",
      className,
      "data-testid": dataTestId,
      children,
    },
    ref,
  ) => {
    const handleOpenChange = React.useCallback(
      (val: boolean) => {
        if (!val) onNo?.();
      },
      [onNo],
    );

    return (
      <Confirm open={open} onOpenChange={handleOpenChange}>
        {trigger && <ConfirmTrigger render={trigger} />}

        <ConfirmContent
          ref={ref}
          size={size}
          className={className}
          data-testid={dataTestId}
        >
          <ConfirmHeader>
            {icon && <ConfirmMedia>{icon}</ConfirmMedia>}
            <ConfirmTitle>{title}</ConfirmTitle>
            {description && (
              <ConfirmDescription>{description}</ConfirmDescription>
            )}
          </ConfirmHeader>

          {children}

          <ConfirmFooter>
            <Button
              type="button"
              variant={noVariant}
              color={noColor}
              onClick={onNo}
              disabled={isLoading}
              data-testid={dataTestId ? `${dataTestId}-no` : undefined}
            >
              {noLabel}
            </Button>
            <Button
              type="button"
              variant={yesVariant}
              color={yesColor}
              onClick={onYes}
              disabled={isLoading}
              aria-busy={isLoading}
              data-testid={dataTestId ? `${dataTestId}-yes` : undefined}
            >
              {isLoading ? loadingLabel : yesLabel}
            </Button>
          </ConfirmFooter>
        </ConfirmContent>
      </Confirm>
    );
  },
);
ConfirmPreset.displayName = "ConfirmPreset";

export { ConfirmPreset };
