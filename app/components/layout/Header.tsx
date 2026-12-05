import { useCallback } from "react";

import { MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react";
import { useDevContext, useI18n } from "~app/components/dev-context";
import { GladvnLogo } from "~app/components/GladvnLogo";
import { blockCategories } from "~app/config/data";

import { Button } from "@/components/micro/button";
import { useTheme } from "@/components/micro/theme-provider";
import { ToggleGroup, ToggleGroupItem } from "@/components/micro/toggle-group";
import { cn } from "@/lib/utils";

type HeaderProps = {
  active: string;
  setActive: (id: string) => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  setCmdOpen: (open: boolean) => void;
  activeComponent?: { category: string; label: string; id: string };
};

export function Header({
  active,
  setActive,
  isMobileMenuOpen,
  toggleMobileMenu,
  setCmdOpen,
  activeComponent,
}: HeaderProps) {
  const theme = useTheme();
  const { language, setLanguage } = useDevContext();
  const t = useI18n();

  const handleGoToOverview = useCallback(() => {
    setActive("overview");
  }, [setActive]);

  const handleGoToComponents = useCallback(() => {
    if (
      active === "overview" ||
      blockCategories.includes(activeComponent?.category || "")
    ) {
      setActive("accordion");
    }
  }, [active, activeComponent?.category, setActive]);

  const handleGoToBlocks = useCallback(() => {
    if (!blockCategories.includes(activeComponent?.category || "")) {
      setActive("dashboard-block");
    }
  }, [activeComponent?.category, setActive]);

  const handleOpenSearch = useCallback(() => {
    setCmdOpen(true);
  }, [setCmdOpen]);

  const handleToggleTheme = useCallback(() => {
    theme?.toggleMode();
  }, [theme]);

  const handleLanguageChange = useCallback(
    (v: string[]) => {
      if (v && v.length > 0) setLanguage(v[0] as "vi" | "en");
    },
    [setLanguage],
  );

  const isBlocks = blockCategories.includes(activeComponent?.category || "");
  const isComponents = active !== "overview" && !isBlocks;

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="-ml-2 rounded-md p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 md:hidden dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
            aria-label={t("Bật/tắt menu", "Toggle menu")}
          >
            {isMobileMenuOpen ? (
              <XIcon aria-hidden="true" className="size-5" />
            ) : (
              <MenuIcon aria-hidden="true" className="size-5" />
            )}
          </button>
          <a
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <GladvnLogo variant="wordmark" />
          </a>
        </div>

        <div className="mx-4 hidden flex-1 items-center justify-center gap-6 md:flex">
          <button
            type="button"
            onClick={handleGoToOverview}
            className={cn("text-sm font-medium transition-colors", {
              "text-primary-600 underline decoration-2 underline-offset-4 dark:text-primary-400":
                active === "overview",
              "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100":
                active !== "overview",
            })}
          >
            {t("Tổng quan", "Overview")}
          </button>
          <button
            type="button"
            onClick={handleGoToComponents}
            className={cn("text-sm font-medium transition-colors", {
              "text-primary-600 underline decoration-2 underline-offset-4 dark:text-primary-400":
                isComponents,
              "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100":
                !isComponents,
            })}
          >
            Components
          </button>
          <button
            type="button"
            onClick={handleGoToBlocks}
            className={cn("text-sm font-medium transition-colors", {
              "text-primary-600 underline decoration-2 underline-offset-4 dark:text-primary-400":
                isBlocks,
              "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100":
                !isBlocks,
            })}
          >
            Blocks
          </button>

          <div className="mx-2 h-4 w-px bg-neutral-200 dark:bg-neutral-800" />

          <button
            type="button"
            id="cmd-search-trigger"
            onClick={handleOpenSearch}
            className="flex h-8 w-56 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-500 transition-colors hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800/60 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-800"
            aria-label="Search components (⌘K)"
          >
            <SearchIcon aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="flex-1 text-left">
              {t("Tìm kiếm...", "Search...")}
            </span>
            <kbd className="rounded-sm border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-xs leading-none text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            color="secondary"
            iconOnly
            render={
              <a
                href="https://github.com/duongacy/gladvn"
                target="_blank"
                rel="noreferrer"
              />
            }
            nativeButton={false}
            className="hidden sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="sr-only">GitHub</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            color="secondary"
            iconOnly
            onClick={handleToggleTheme}
            className="relative"
          >
            <SunIcon
              aria-hidden="true"
              className="scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90"
            />
            <MoonIcon
              aria-hidden="true"
              className="absolute scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0"
            />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <ToggleGroup
            value={[language]}
            onValueChange={handleLanguageChange}
            size="sm"
            variant="outline"
            spacing={0}
            className="ml-2 flex shrink-0 items-center justify-end"
          >
            <ToggleGroupItem
              value="vi"
              className={cn("h-8 w-9 font-mono text-xs font-medium uppercase", {
                "bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-100 dark:hover:text-neutral-950":
                  language === "vi",
                "text-neutral-600 dark:text-neutral-400": language !== "vi",
              })}
            >
              VI
            </ToggleGroupItem>
            <ToggleGroupItem
              value="en"
              className={cn("h-8 w-9 font-mono text-xs font-medium uppercase", {
                "bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-100 dark:hover:text-neutral-950":
                  language === "en",
                "text-neutral-600 dark:text-neutral-400": language !== "en",
              })}
            >
              EN
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </header>
  );
}
