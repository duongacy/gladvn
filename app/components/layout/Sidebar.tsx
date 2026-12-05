import React, { useCallback } from "react";

import { LayersIcon } from "lucide-react";
import {
  COMPONENTS,
  blockCategories,
  categoryTranslations,
  componentCategories,
  groupedComponents,
  labelTranslations,
} from "~app/config/data";

import { cn } from "@/lib/utils";

type SidebarProps = {
  active: string;
  setActive: (id: string) => void;
  isMobileMenuOpen: boolean;
  language: "vi" | "en";
  activeComponent?: { category: string; label: string; id: string };
};

export function Sidebar({
  active,
  setActive,
  isMobileMenuOpen,
  language,
  activeComponent,
}: SidebarProps) {
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
        "[data-nav-id]",
      );
      const id = btn?.dataset.navId;
      if (id) setActive(id);
    },
    [setActive],
  );

  const isBlocks = blockCategories.includes(activeComponent?.category || "");
  const isComponents = active !== "overview" && !isBlocks;

  return (
    <aside
      onClick={handleNavClick}
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 transform border-r border-neutral-200 bg-white pr-1 transition-transform duration-200 ease-in-out md:sticky md:top-16 md:z-0 md:h-[calc(100vh-4rem)] md:w-56 md:translate-x-0 dark:border-neutral-800 dark:bg-neutral-900",
        {
          "translate-x-0 shadow-2xl": isMobileMenuOpen,
          "-translate-x-full": !isMobileMenuOpen,
          "md:hidden": active === "overview",
          "md:block": active !== "overview",
        },
      )}
    >
      <div className="custom-scrollbar h-full w-full overflow-y-auto pt-4 pr-3 pl-4 md:pt-8">
        <nav className="mb-8 space-y-1 border-b border-neutral-200 pb-6 md:hidden dark:border-neutral-800">
          <button
            type="button"
            data-nav-id="overview"
            className={cn(
              "flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition-colors",
              {
                "border-l-2 border-primary-600 bg-primary-50/70 text-primary-700 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-300":
                  active === "overview",
                "border-l-2 border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                  active !== "overview",
              },
            )}
          >
            <LayersIcon aria-hidden="true" className="size-3.5" />
            {language === "en" ? "Overview" : "Tổng quan"}
          </button>
          <button
            type="button"
            data-nav-id="accordion"
            className={cn(
              "flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition-colors",
              {
                "border-l-2 border-primary-600 bg-primary-50/70 text-primary-700 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-300":
                  isComponents,
                "border-l-2 border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                  !isComponents,
              },
            )}
          >
            Components
          </button>
          <button
            type="button"
            data-nav-id="dashboard-block"
            className={cn(
              "flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition-colors",
              {
                "border-l-2 border-primary-600 bg-primary-50/70 text-primary-700 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-300":
                  isBlocks,
                "border-l-2 border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                  !isBlocks,
              },
            )}
          >
            Blocks
          </button>
        </nav>

        <div className="mt-2 pb-16">
          {isBlocks ? (
            <nav className="space-y-1">
              {COMPONENTS.filter((c) =>
                blockCategories.includes(c.category),
              ).map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  data-nav-id={id}
                  className={cn(
                    "flex w-full items-center justify-between px-3 py-1.5 text-left text-xs font-medium transition-colors",
                    {
                      "border-l-2 border-primary-600 bg-primary-50/70 text-primary-700 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-300":
                        active === id,
                      "border-l-2 border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                        active !== id,
                    },
                  )}
                >
                  <span>
                    {language === "en"
                      ? labelTranslations[label] || label
                      : label}
                  </span>
                </button>
              ))}
            </nav>
          ) : (
            componentCategories.map((cat) => {
              const comps = groupedComponents[cat];
              if (!comps || comps.length === 0) return null;
              return (
                <div key={cat} className="mb-8">
                  <p className="mb-3 border-b border-neutral-200 px-3 pb-1 text-xs font-semibold tracking-wider text-neutral-900 uppercase dark:border-neutral-800 dark:text-neutral-100">
                    {language === "en"
                      ? categoryTranslations[cat] || cat
                      : cat}
                  </p>
                  <nav className="space-y-1">
                    {comps.map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        data-nav-id={id}
                        className={cn(
                          "flex w-full items-center justify-between px-3 py-1.5 text-left text-xs font-medium transition-colors",
                          {
                            "border-l-2 border-primary-600 bg-primary-50/70 text-primary-700 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-300":
                              active === id,
                            "border-l-2 border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100":
                              active !== id,
                          },
                        )}
                      >
                        <span>
                          {language === "en"
                            ? labelTranslations[label] || label
                            : label}
                        </span>
                      </button>
                    ))}
                  </nav>
                </div>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
