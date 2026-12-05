"use client";

import * as React from "react";

import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
} from "../../components/micro/input-group";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

type CommandContextValue = Record<string, never>;

const EMPTY_COMMAND_CONTEXT: CommandContextValue = {};

const CommandContext = React.createContext<CommandContextValue | null>(null);

function useCommandContext(): CommandContextValue {
  const context = React.useContext(CommandContext);
  if (!context) {
    console.warn(
      "[Command] useCommandContext must be used within a <Command> component.",
    );
    return EMPTY_COMMAND_CONTEXT;
  }
  return context;
}

const Command = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive> & {
    size?: Size;
  }
>(({ className, size = "md", ...props }, ref) => (
  <CommandContext.Provider value={EMPTY_COMMAND_CONTEXT}>
    <CommandPrimitive
      ref={ref}
      data-slot="command"
      data-size={size}
      className={cn(
        "group/command flex size-full flex-col overflow-hidden rounded-xl bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100",
        className,
      )}
      {...props}
    />
  </CommandContext.Provider>
));
Command.displayName = "Command";

const CommandInput = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => {
  useCommandContext();
  return (
    <div
      data-slot="command-input-wrapper"
      className={cn(
        "[:where([data-slot=command][data-size=sm]_&)]:p-1",
        "[:where([data-slot=command][data-size=md]_&)]:p-2",
        "[:where([data-slot=command][data-size=lg]_&)]:p-3",
      )}
    >
      <InputGroup
        className={cn(
          "rounded-lg border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-800/50",
          "[:where([data-slot=command][data-size=sm]_&)]:h-8",
          "[:where([data-slot=command][data-size=md]_&)]:h-10",
          "[:where([data-slot=command][data-size=lg]_&)]:h-11",
        )}
      >
        <InputGroupAddon
          align="start"
          className={cn(
            "shrink-0",
            "[:where([data-slot=command][data-size=sm]_&)]:pr-2",
            "[:where([data-slot=command][data-size=md]_&)]:pr-2",
            "[:where([data-slot=command][data-size=lg]_&)]:pr-3",
          )}
        >
          <SearchIcon
            aria-hidden="true"
            className={cn(
              "text-neutral-500 dark:text-neutral-400",
              "[:where([data-slot=command][data-size=sm]_&)]:size-4",
              "[:where([data-slot=command][data-size=md]_&)]:size-4",
              "[:where([data-slot=command][data-size=lg]_&)]:size-5",
            )}
          />
        </InputGroupAddon>
        <CommandPrimitive.Input
          ref={ref}
          data-slot="input-group-control"
          className={cn(
            "min-w-0 flex-1 bg-transparent text-neutral-900 outline-hidden placeholder:text-neutral-500 disabled:cursor-not-allowed disabled:opacity-50 dark:text-neutral-100 dark:placeholder:text-neutral-400",
            "[:where([data-slot=command][data-size=sm]_&)]:text-sm",
            "[:where([data-slot=command][data-size=md]_&)]:text-sm",
            "[:where([data-slot=command][data-size=lg]_&)]:text-base",
            className,
          )}
          {...props}
        />
      </InputGroup>
    </div>
  );
});
CommandInput.displayName = "CommandInput";

const CommandList = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List
    ref={ref}
    data-slot="command-list"
    className={cn(
      "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
      className,
    )}
    {...props}
  />
));
CommandList.displayName = "CommandList";

const CommandEmpty = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>(({ className, ...props }, ref) => {
  useCommandContext();
  return (
    <CommandPrimitive.Empty
      ref={ref}
      data-slot="command-empty"
      className={cn(
        "text-center text-neutral-500 dark:text-neutral-400",
        "[:where([data-slot=command][data-size=sm]_&)]:py-4 [:where([data-slot=command][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=command][data-size=md]_&)]:py-6 [:where([data-slot=command][data-size=md]_&)]:text-sm",
        "[:where([data-slot=command][data-size=lg]_&)]:py-8 [:where([data-slot=command][data-size=lg]_&)]:text-base",
        className,
      )}
      {...props}
    />
  );
});
CommandEmpty.displayName = "CommandEmpty";

const CommandGroup = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => {
  useCommandContext();
  return (
    <CommandPrimitive.Group
      ref={ref}
      data-slot="command-group"
      className={cn(
        "overflow-hidden text-neutral-900 dark:text-neutral-100",
        "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-neutral-500 dark:[&_[cmdk-group-heading]]:text-neutral-400",
        "[&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-col",
        "[:where([data-slot=command][data-size=sm]_&)]:p-1 [:where([data-slot=command][data-size=sm]_&_[cmdk-group-heading])]:py-1.5 [:where([data-slot=command][data-size=sm]_&_[cmdk-group-heading])]:text-xs [:where([data-slot=command][data-size=sm]_&_[cmdk-group-items])]:gap-0.5",
        "[:where([data-slot=command][data-size=md]_&)]:p-2 [:where([data-slot=command][data-size=md]_&_[cmdk-group-heading])]:py-1.5 [:where([data-slot=command][data-size=md]_&_[cmdk-group-heading])]:text-xs [:where([data-slot=command][data-size=md]_&_[cmdk-group-items])]:gap-1",
        "[:where([data-slot=command][data-size=lg]_&)]:p-3 [:where([data-slot=command][data-size=lg]_&_[cmdk-group-heading])]:py-2 [:where([data-slot=command][data-size=lg]_&_[cmdk-group-heading])]:text-sm [:where([data-slot=command][data-size=lg]_&_[cmdk-group-items])]:gap-1",
        className,
      )}
      {...props}
    />
  );
});
CommandGroup.displayName = "CommandGroup";

const CommandSeparator = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator
    ref={ref}
    data-slot="command-separator"
    className={cn("-mx-1 h-px bg-neutral-200 dark:bg-neutral-800", className)}
    {...props}
  />
));
CommandSeparator.displayName = "CommandSeparator";

const CommandItem = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, children, ...props }, ref) => {
  useCommandContext();
  return (
    <CommandPrimitive.Item
      ref={ref}
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex cursor-default items-center rounded-sm text-neutral-700 transition-colors outline-hidden select-none dark:text-neutral-200",
        "aria-disabled:pointer-events-none aria-disabled:opacity-50",
        "hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        "aria-selected:bg-neutral-100 aria-selected:text-neutral-900 dark:aria-selected:bg-neutral-800 dark:aria-selected:text-neutral-100",
        "[:where(&>svg)]:pointer-events-none [:where(&>svg)]:shrink-0 [:where(&>svg)]:opacity-70",
        "aria-selected:[:where(&>svg)]:opacity-100 hover:[:where(&>svg)]:opacity-100",
        "[:where([data-slot=command][data-size=sm]_&)]:gap-1.5 [:where([data-slot=command][data-size=sm]_&)]:px-2 [:where([data-slot=command][data-size=sm]_&)]:py-1 [:where([data-slot=command][data-size=sm]_&)]:text-xs [:where([data-slot=command][data-size=sm]_&>svg)]:size-3.5",
        "[:where([data-slot=command][data-size=md]_&)]:gap-2 [:where([data-slot=command][data-size=md]_&)]:px-2 [:where([data-slot=command][data-size=md]_&)]:py-1.5 [:where([data-slot=command][data-size=md]_&)]:text-sm [:where([data-slot=command][data-size=md]_&>svg)]:size-4",
        "[:where([data-slot=command][data-size=lg]_&)]:gap-3 [:where([data-slot=command][data-size=lg]_&)]:rounded-md [:where([data-slot=command][data-size=lg]_&)]:px-3 [:where([data-slot=command][data-size=lg]_&)]:py-2.5 [:where([data-slot=command][data-size=lg]_&)]:text-base [:where([data-slot=command][data-size=lg]_&>svg)]:size-5",
        className,
      )}
      {...props}
    >
      {children}
    </CommandPrimitive.Item>
  );
});
CommandItem.displayName = "CommandItem";

const CommandShortcut = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="command-shortcut"
    className={cn(
      "ml-auto text-xs tracking-widest text-neutral-400 dark:text-neutral-500",
      "group-aria-selected/command-item:text-neutral-600 dark:group-aria-selected/command-item:text-neutral-300",
      className,
    )}
    {...props}
  />
));
CommandShortcut.displayName = "CommandShortcut";

export {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
