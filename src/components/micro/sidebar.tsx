"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultState?: "expanded" | "collapsed";
    expandedWidth?: number;
    collapsedWidth?: number;
  }
>(
  (
    {
      className,
      defaultState = "expanded",
      expandedWidth = 256,
      collapsedWidth = 72,
      ...props
    },
    ref,
  ) => {
    const handleTransitionStart = React.useCallback(
      (e: React.TransitionEvent<HTMLDivElement>) => {
        if (e.propertyName === "width") {
          e.currentTarget.style.willChange = "width";
        }
      },
      [],
    );

    const handleTransitionEnd = React.useCallback(
      (e: React.TransitionEvent<HTMLDivElement>) => {
        if (e.propertyName === "width") {
          e.currentTarget.style.willChange = "auto";
        }
      },
      [],
    );

    return (
      <div
        ref={ref}
        role="navigation"
        data-slot="sidebar"
        aria-expanded={defaultState === "expanded"}
        style={
          {
            "--sb-expanded": `${expandedWidth}px`,
            "--sb-collapsed": `${collapsedWidth}px`,
          } as React.CSSProperties
        }
        className={cn(
          "group h-full shrink-0 overflow-hidden border-r border-r-neutral-200 bg-neutral-50 text-neutral-900 dark:border-r-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
          "transition-[width,border-width] duration-300 motion-reduce:transition-none",
          "data-[state=expanded]:w-(--sb-expanded)",
          "data-[state=collapsed]:w-(--sb-collapsed)",
          {
            "data-[state=collapsed]:border-r-0": collapsedWidth === 0,
          },
          className,
        )}
        data-state={defaultState}
        onTransitionStart={handleTransitionStart}
        onTransitionEnd={handleTransitionEnd}
      >
        <div
          className="flex h-full flex-col p-2"
          style={{ width: `${expandedWidth}px` }}
          {...props}
        />
      </div>
    );
  },
);
Sidebar.displayName = "Sidebar";

const SidebarLogo = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    icon: React.ReactNode;
    text: React.ReactNode;
  }
>(({ className, icon, text, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-logo"
      className={cn(
        "flex h-12 items-center overflow-hidden text-neutral-900 dark:text-neutral-100",
        className,
      )}
      {...props}
    >
      <div
        className="flex shrink-0 items-center justify-center"
        style={{ width: "calc(var(--sb-collapsed) - 16px)" }}
      >
        {icon}
      </div>
      <span className="font-semibold whitespace-nowrap transition-opacity group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:duration-75 group-data-[state=expanded]:delay-200 group-data-[state=expanded]:duration-200">
        {text}
      </span>
    </div>
  );
});
SidebarLogo.displayName = "SidebarLogo";

const SidebarLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    icon: React.ReactNode;
    text: React.ReactNode;
  }
>(({ className, icon, text, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-label"
      className={cn(
        "flex h-10 cursor-pointer items-center overflow-hidden rounded-md text-sm text-neutral-700 transition-colors hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        className,
      )}
      {...props}
    >
      <div
        className="flex shrink-0 items-center justify-center [&>svg]:size-4"
        style={{ width: "calc(var(--sb-collapsed) - 16px)" }}
      >
        {icon}
      </div>
      <span className="whitespace-nowrap transition-opacity group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:duration-75 group-data-[state=expanded]:delay-200 group-data-[state=expanded]:duration-200">
        {text}
      </span>
    </div>
  );
});
SidebarLabel.displayName = "SidebarLabel";

const SidebarMenuItemList = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-menu-item-list"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  );
});
SidebarMenuItemList.displayName = "SidebarMenuItemList";

const SidebarMenuItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    text: React.ReactNode;
  }
>(({ className, text, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-menu-item"
      className={cn(
        "flex h-8 cursor-pointer items-center rounded-md pr-4 text-sm text-neutral-600 transition-colors hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        className,
      )}
      style={{ paddingLeft: "calc(var(--sb-collapsed) - 16px)" }}
      {...props}
    >
      <span className="whitespace-nowrap transition-opacity group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:duration-75 group-data-[state=expanded]:delay-200 group-data-[state=expanded]:duration-200">
        {text}
      </span>
    </div>
  );
});
SidebarMenuItem.displayName = "SidebarMenuItem";

export function useSidebarToggle(
  initialState: "expanded" | "collapsed" = "expanded",
  onStateChange?: (state: "expanded" | "collapsed") => void,
) {
  const sidebarRef = React.useRef<HTMLDivElement>(null);
  const onStateChangeRef = React.useRef(onStateChange);
  React.useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  const setSidebarState = React.useCallback(
    (state: "expanded" | "collapsed") => {
      if (sidebarRef.current) {
        sidebarRef.current.setAttribute("data-state", state);
        sidebarRef.current.setAttribute(
          "aria-expanded",
          String(state === "expanded"),
        );
        onStateChangeRef.current?.(state);
      }
    },
    [],
  );

  const toggleSidebar = React.useCallback(() => {
    if (sidebarRef.current) {
      const current = sidebarRef.current.getAttribute("data-state");
      setSidebarState(current === "expanded" ? "collapsed" : "expanded");
    }
  }, [setSidebarState]);

  return {
    sidebarRef,
    toggleSidebar,
    setSidebarState,
    defaultState: initialState,
  };
}

export {
  Sidebar,
  SidebarLabel,
  SidebarLogo,
  SidebarMenuItem,
  SidebarMenuItemList,
};
