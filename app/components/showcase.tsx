import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

import { BookOpenIcon, CheckIcon, CopyIcon } from "lucide-react";
import { CodeHighlighter } from "~app/components/code-highlighter";
import { useI18n } from "~app/components/dev-context";
import { COLORS, COLOR_INFO } from "~app/config/data";

import { Button } from "@/components/micro/button";
import { type Size } from "@/lib/types";
import { cn } from "@/lib/utils";

function CustomTabsList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex w-fit items-center", className)}>{children}</div>
  );
}

function CustomTabsTrigger({
  active,
  onClick,
  disabled,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "-ml-px flex h-8 items-center justify-center border px-4 text-xs font-medium transition-colors first:ml-0",
        {
          "relative z-10 border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950":
            active,
          "relative z-0 border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
            !active,
          "cursor-not-allowed opacity-40": !!disabled,
        },
        className,
      )}
    >
      {children}
    </button>
  );
}

type ShowcaseContextType = {
  exampleStates: Record<string, string>;
  setExampleState: (id: string, state: string) => void;
};
const ShowcaseContext = createContext<ShowcaseContextType | null>(null);

export function SectionHeader({
  title,
  description,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          {title}
        </h2>
        {children && <div className="shrink-0 pb-0.5">{children}</div>}
      </div>
      {description && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {description}
        </p>
      )}
    </div>
  );
}

export function ShowcaseDocs({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const t = useI18n();
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-warning-200 bg-warning-50 dark:border-warning-800/70 dark:bg-warning-950/40",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-warning-200 bg-warning-100/70 px-6 py-3.5 dark:border-warning-800/70 dark:bg-warning-900/40">
        <BookOpenIcon
          aria-hidden="true"
          className="size-4 text-warning-700 dark:text-warning-300"
        />
        <h3 className="text-sm font-semibold text-warning-900 dark:text-warning-200">
          {t("Hướng dẫn sử dụng", "Usage Guide")}
        </h3>
      </div>
      <div className="px-6 py-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {children}
      </div>
    </div>
  );
}

export function DocsH3({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "text-base font-semibold text-neutral-900 dark:text-neutral-100",
        className,
      )}
    >
      {children}
    </h3>
  );
}

export function DocsP({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn(className)}>{children}</p>;
}

export function DocsUl({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ul className={cn("list-inside list-disc space-y-2", className)}>
      {children}
    </ul>
  );
}

export function DocsLi({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <li className={className}>{children}</li>;
}

export function DocsCode({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <code
      className={cn(
        "rounded-md border border-warning-200 bg-warning-100/80 px-1.5 py-0.5 font-mono text-xs text-warning-900 dark:border-warning-800 dark:bg-warning-900/50 dark:text-warning-200",
        className,
      )}
    >
      {children}
    </code>
  );
}

export function ShowcaseExample({
  id,
  title,
  description,
  preview,
  className,
  code,
}: {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  preview: React.ReactNode;
  className?: string;
  code?: string;
}) {
  const context = useContext(ShowcaseContext);
  const stableId = id || (typeof title === "string" ? title : null);

  const [copied, setCopied] = useState(false);
  const [localActiveTab, setLocalActiveTab] = useState("preview");

  const activeTab =
    stableId && context && context.exampleStates[stableId]
      ? context.exampleStates[stableId]
      : localActiveTab;

  const hasCode = code !== undefined;

  const handleTabChange = useCallback(
    (value: string) => {
      if (stableId && context) {
        context.setExampleState(stableId, value);
      }
      setLocalActiveTab(value);
    },
    [stableId, context],
  );

  const handlePreviewTab = useCallback(
    () => handleTabChange("preview"),
    [handleTabChange],
  );
  const handleCodeTab = useCallback(
    () => handleTabChange("code"),
    [handleTabChange],
  );

  const copyToClipboard = useCallback(() => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          {title && (
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </h3>
          )}
          {description && (
            <p className="pr-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              {description}
            </p>
          )}
        </div>
        {hasCode && (
          <CustomTabsList>
            <CustomTabsTrigger
              active={activeTab === "preview"}
              onClick={handlePreviewTab}
            >
              Preview
            </CustomTabsTrigger>
            <CustomTabsTrigger
              active={activeTab === "code"}
              onClick={handleCodeTab}
            >
              Code
            </CustomTabsTrigger>
          </CustomTabsList>
        )}
      </div>

      <div className="relative w-full">
        <div
          hidden={activeTab !== "preview"}
          className="mt-0 w-full outline-none"
        >
          <div
            className={cn(
              "relative min-h-30 w-full rounded-lg border border-neutral-200 bg-white p-4 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900",
              className,
            )}
          >
            <div className="relative z-10 w-full">{preview}</div>
          </div>
        </div>

        {hasCode && (
          <div
            hidden={activeTab !== "code"}
            className="mt-0 w-full outline-none"
          >
            <div className="group/code relative overflow-clip rounded-lg border border-neutral-200 bg-white p-4 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
              <CodeHighlighter code={code} />
              <Button
                type="button"
                size="sm"
                iconOnly
                variant="outline"
                color="secondary"
                aria-label="Copy code"
                className="absolute top-4 right-4 z-10"
                onClick={copyToClipboard}
              >
                {copied ? (
                  <CheckIcon
                    aria-hidden="true"
                    className="text-success-600 dark:text-success-400"
                  />
                ) : (
                  <CopyIcon aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ShowcaseExample2({
  id,
  title,
  description,
  microCode,
  microPreview,
  macroCode,
  macroPreview,
  mode,
  className,
}: {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  microCode?: string;
  microPreview?: React.ReactNode;
  macroCode?: string;
  macroPreview?: React.ReactNode;
  mode: "micro" | "macro";
  className?: string;
}) {
  const code = mode === "micro" ? microCode : macroCode;
  const preview = mode === "micro" ? microPreview : macroPreview;

  if (!preview) return null;

  return (
    <ShowcaseExample
      id={id}
      title={title}
      description={description}
      code={code}
      preview={preview}
      className={className}
    />
  );
}

export function ExampleGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-6", className)}>{children}</div>
  );
}

function getColorSwatchBgClass(color: (typeof COLORS)[number]): string {
  switch (color) {
    case "primary":
      return "bg-primary-600 dark:bg-primary-500";
    case "secondary":
      return "bg-secondary-600 dark:bg-secondary-500";
    case "destructive":
      return "bg-destructive-600 dark:bg-destructive-500";
    case "warning":
      return "bg-warning-600 dark:bg-warning-500";
    case "success":
      return "bg-success-600 dark:bg-success-500";
    case "info":
      return "bg-info-600 dark:bg-info-500";
    case "tertiary":
      return "bg-tertiary-600 dark:bg-tertiary-500";
  }
}

export function ColorSwatch({
  color,
  className,
}: {
  color: (typeof COLORS)[number];
  className?: string;
}) {
  const info = COLOR_INFO[color];
  return (
    <div
      className={cn(
        "group flex flex-col items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3.5 transition-colors hover:border-primary-400 sm:p-5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-primary-600",
        className,
      )}
    >
      <div
        className={cn(
          "size-12 rounded-md border border-neutral-200 transition-transform duration-300 group-hover:scale-105 sm:size-16 dark:border-neutral-800",
          getColorSwatchBgClass(color),
        )}
      />
      <div className="flex flex-col items-center">
        <span className="text-xs font-bold tracking-tight text-neutral-900 capitalize sm:text-sm dark:text-neutral-100">
          {info.label}
        </span>
      </div>
    </div>
  );
}

export type ShowcaseProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  guideline?: React.ReactNode;
  actions?: React.ReactNode;
  micro?: {
    content: React.ReactNode;
    useCaseComparison?: React.ReactNode;
  };
  macro?: {
    content: React.ReactNode;
    useCaseComparison?: React.ReactNode;
  };
  className?: string;
};

export function Showcase({
  title,
  description,
  guideline,
  actions,
  micro,
  macro,
  className,
}: ShowcaseProps) {
  const hasTabs = !!micro && !!macro;

  const [activeRootTab, setActiveRootTab] = useState<"macro" | "micro">(
    "macro",
  );

  const [exampleStates, setExampleStates] = useState<Record<string, string>>(
    {},
  );
  const setExampleState = useCallback((id: string, state: string) => {
    setExampleStates((prev) => ({ ...prev, [id]: state }));
  }, []);

  const handleSelectMacro = useCallback(() => setActiveRootTab("macro"), []);
  const handleSelectMicro = useCallback(() => setActiveRootTab("micro"), []);

  const contextValue = useMemo(
    () => ({ exampleStates, setExampleState }),
    [exampleStates, setExampleState],
  );

  const renderTabContent = (tab?: {
    content: React.ReactNode;
    useCaseComparison?: React.ReactNode;
  }) => {
    if (!tab) return null;
    return (
      <div className="space-y-10">
        {tab.content}
        {tab.useCaseComparison && (
          <div className="mt-16">{tab.useCaseComparison}</div>
        )}
      </div>
    );
  };

  return (
    <ShowcaseContext.Provider value={contextValue}>
      <div className={cn("flex flex-col items-start", className)}>
        <SectionHeader title={title} description={description}>
          {actions}
        </SectionHeader>

        {guideline && <div className="w-full">{guideline}</div>}

        <div className="w-full">
          {hasTabs ? (
            <div className="flex w-full flex-col gap-6">
              <CustomTabsList>
                {macro && (
                  <CustomTabsTrigger
                    active={activeRootTab === "macro"}
                    onClick={handleSelectMacro}
                  >
                    Macro
                  </CustomTabsTrigger>
                )}
                {micro && (
                  <CustomTabsTrigger
                    active={activeRootTab === "micro"}
                    onClick={handleSelectMicro}
                  >
                    Micro
                  </CustomTabsTrigger>
                )}
              </CustomTabsList>

              <div
                hidden={activeRootTab !== "macro"}
                className="mt-0 w-full outline-none"
              >
                {renderTabContent(macro)}
              </div>
              <div
                hidden={activeRootTab !== "micro"}
                className="mt-0 w-full outline-none"
              >
                {renderTabContent(micro)}
              </div>
            </div>
          ) : (
            <div className="w-full pt-4">
              {renderTabContent(macro || micro)}
            </div>
          )}
        </div>
      </div>
    </ShowcaseContext.Provider>
  );
}

const SIZES: Size[] = ["sm", "md", "lg"];

export function SizeToggle({
  value,
  onValueChange,
  className,
}: {
  value: Size;
  onValueChange: (size: Size) => void;
  className?: string;
}) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
        "[data-size-option]",
      );
      const next = btn?.dataset.sizeOption as Size | undefined;
      if (next) onValueChange(next);
    },
    [onValueChange],
  );

  return (
    <div
      className={cn("flex w-fit items-center", className)}
      onClick={handleClick}
    >
      {SIZES.map((size) => (
        <button
          key={size}
          type="button"
          data-size-option={size}
          className={cn(
            "-ml-px flex h-8 items-center justify-center border px-3.5 font-mono text-xs font-medium transition-colors first:ml-0",
            {
              "relative z-10 border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950":
                value === size,
              "relative z-0 border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                value !== size,
            },
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
}

export type ShowcaseExampleItem = {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  microCode?: string;
  microPreview?: React.ReactNode;
  macroCode?: string;
  macroPreview?: React.ReactNode;
  className?: string;
};

export type ConfigurableShowcaseProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  guideline?: React.ReactNode;
  actions?: React.ReactNode;
  examples: ShowcaseExampleItem[];
  className?: string;
};

export function ConfigurableShowcase({
  title,
  description,
  guideline,
  actions,
  examples,
  className,
}: ConfigurableShowcaseProps) {
  const [exampleStates, setExampleStates] = useState<Record<string, string>>(
    {},
  );
  const setExampleState = useCallback((id: string, state: string) => {
    setExampleStates((prev) => ({ ...prev, [id]: state }));
  }, []);

  const contextValue = useMemo(
    () => ({ exampleStates, setExampleState }),
    [exampleStates, setExampleState],
  );

  return (
    <ShowcaseContext.Provider value={contextValue}>
      <div className={cn("flex flex-col", className)}>
        <SectionHeader title={title} description={description}>
          {actions}
        </SectionHeader>

        {guideline && <div className="mt-4">{guideline}</div>}

        <div className="mt-8 space-y-10">
          <ExampleGrid>
            {examples.map((ex, i) => (
              <UnifiedShowcaseExample key={i} {...ex} />
            ))}
          </ExampleGrid>
        </div>
      </div>
    </ShowcaseContext.Provider>
  );
}

function UnifiedShowcaseExample({
  id,
  title,
  description,
  microCode,
  microPreview,
  macroCode,
  macroPreview,
  className,
}: ShowcaseExampleItem) {
  const context = useContext(ShowcaseContext);
  const stableId = id || (typeof title === "string" ? title : null);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [localActiveTab, setLocalActiveTab] = useState("preview");

  const activeTab =
    stableId && context && context.exampleStates[stableId]
      ? context.exampleStates[stableId]
      : localActiveTab;

  const handleTabChange = useCallback(
    (value: string) => {
      if (stableId && context) {
        context.setExampleState(stableId, value);
      }
      setLocalActiveTab(value);
    },
    [stableId, context],
  );

  const handlePreviewTab = useCallback(
    () => handleTabChange("preview"),
    [handleTabChange],
  );
  const handleMacroCodeTab = useCallback(
    () => handleTabChange("macro-code"),
    [handleTabChange],
  );
  const handleMicroCodeTab = useCallback(
    () => handleTabChange("micro-code"),
    [handleTabChange],
  );

  const copyToClipboard = useCallback((codeToCopy?: string) => {
    if (codeToCopy) {
      navigator.clipboard.writeText(codeToCopy);
      setCopiedCode(codeToCopy);
      setTimeout(() => setCopiedCode(null), 2000);
    }
  }, []);

  const handleCopyMacro = useCallback(
    () => copyToClipboard(macroCode),
    [copyToClipboard, macroCode],
  );
  const handleCopyMicro = useCallback(
    () => copyToClipboard(microCode),
    [copyToClipboard, microCode],
  );

  const preview = macroPreview || microPreview;
  const hasMacroCode = !!macroCode;
  const hasMicroCode = !!microCode;
  const hasAnyCode = hasMacroCode || hasMicroCode;

  if (!preview) return null;

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          {title && (
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </h3>
          )}
          {description && (
            <p className="pr-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              {description}
            </p>
          )}
        </div>
        {hasAnyCode && (
          <CustomTabsList>
            <CustomTabsTrigger
              active={activeTab === "preview"}
              onClick={handlePreviewTab}
            >
              Preview
            </CustomTabsTrigger>
            <CustomTabsTrigger
              active={activeTab === "macro-code"}
              onClick={handleMacroCodeTab}
              disabled={!hasMacroCode}
              className={cn({ "line-through": !hasMacroCode })}
            >
              Macro
            </CustomTabsTrigger>
            <CustomTabsTrigger
              active={activeTab === "micro-code"}
              onClick={handleMicroCodeTab}
              disabled={!hasMicroCode}
              className={cn({ "line-through": !hasMicroCode })}
            >
              Micro
            </CustomTabsTrigger>
          </CustomTabsList>
        )}
      </div>

      <div className="relative w-full">
        <div
          hidden={activeTab !== "preview"}
          className="mt-0 w-full outline-none"
        >
          <div
            className={cn(
              "relative min-h-30 w-full rounded-lg border border-neutral-200 bg-white p-4 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900",
              className,
            )}
          >
            <div className="relative z-10 w-full">{preview}</div>
          </div>
        </div>

        {hasMacroCode && (
          <div
            hidden={activeTab !== "macro-code"}
            className="mt-0 w-full outline-none"
          >
            <div className="group/code relative overflow-clip rounded-lg border border-neutral-200 bg-white p-4 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
              <CodeHighlighter code={macroCode} />
              <Button
                type="button"
                size="sm"
                iconOnly
                variant="outline"
                color="secondary"
                aria-label="Copy macro code"
                className="absolute top-4 right-4 z-10"
                onClick={handleCopyMacro}
              >
                {copiedCode === macroCode ? (
                  <CheckIcon
                    aria-hidden="true"
                    className="text-success-600 dark:text-success-400"
                  />
                ) : (
                  <CopyIcon aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        )}

        {hasMicroCode && (
          <div
            hidden={activeTab !== "micro-code"}
            className="mt-0 w-full outline-none"
          >
            <div className="group/code relative overflow-clip rounded-lg border border-neutral-200 bg-white p-4 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
              <CodeHighlighter code={microCode} />
              <Button
                type="button"
                size="sm"
                iconOnly
                variant="outline"
                color="secondary"
                aria-label="Copy micro code"
                className="absolute top-4 right-4 z-10"
                onClick={handleCopyMicro}
              >
                {copiedCode === microCode ? (
                  <CheckIcon
                    aria-hidden="true"
                    className="text-success-600 dark:text-success-400"
                  />
                ) : (
                  <CopyIcon aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
