"use client";

import * as React from "react";

import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { Spinner } from "../../components/micro/spinner";
import { useTheme } from "../../components/micro/theme-provider";

const LIGHT_TOASTER_STYLE = {
  "--normal-bg": "oklch(1 0 0)",
  "--normal-text": "var(--neutral-900)",
  "--normal-border": "var(--neutral-200)",
  "--border-radius": "var(--radius)",
  "--success-bg": "var(--success-50)",
  "--success-text": "var(--success-800)",
  "--success-border": "var(--success-200)",
  "--error-bg": "var(--destructive-50)",
  "--error-text": "var(--destructive-800)",
  "--error-border": "var(--destructive-200)",
  "--warning-bg": "var(--warning-50)",
  "--warning-text": "var(--warning-800)",
  "--warning-border": "var(--warning-200)",
  "--info-bg": "var(--info-50)",
  "--info-text": "var(--info-800)",
  "--info-border": "var(--info-200)",
} as React.CSSProperties;

const DARK_TOASTER_STYLE = {
  "--normal-bg": "var(--neutral-900)",
  "--normal-text": "var(--neutral-100)",
  "--normal-border": "var(--neutral-800)",
  "--border-radius": "var(--radius)",
  "--success-bg": "var(--success-950)",
  "--success-text": "var(--success-200)",
  "--success-border": "var(--success-800)",
  "--error-bg": "var(--destructive-950)",
  "--error-text": "var(--destructive-200)",
  "--error-border": "var(--destructive-800)",
  "--warning-bg": "var(--warning-950)",
  "--warning-text": "var(--warning-200)",
  "--warning-border": "var(--warning-800)",
  "--info-bg": "var(--info-950)",
  "--info-text": "var(--info-200)",
  "--info-border": "var(--info-800)",
} as React.CSSProperties;

function Toaster({ style, ...props }: ToasterProps) {
  const themeContext = useTheme();
  const theme = themeContext?.mode;
  const resolvedStyle =
    theme === "dark" ? DARK_TOASTER_STYLE : LIGHT_TOASTER_STYLE;

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon aria-hidden="true" className="size-4" />,
        info: <InfoIcon aria-hidden="true" className="size-4" />,
        warning: <TriangleAlertIcon aria-hidden="true" className="size-4" />,
        error: <OctagonXIcon aria-hidden="true" className="size-4" />,
        loading: <Spinner size="md" />,
      }}
      richColors
      style={{ ...resolvedStyle, ...style }}
      toastOptions={{
        classNames: {
          toast: "group toast",
          description:
            "group-[.toast]:text-neutral-500 dark:group-[.toast]:text-neutral-400",
          actionButton:
            "group-[.toast]:bg-primary-600 group-[.toast]:text-white dark:group-[.toast]:bg-primary-500 dark:group-[.toast]:text-white",
          cancelButton:
            "group-[.toast]:bg-neutral-100 group-[.toast]:text-neutral-700 dark:group-[.toast]:bg-neutral-800 dark:group-[.toast]:text-neutral-300",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
