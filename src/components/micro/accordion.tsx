import * as React from "react";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "../../lib/utils";

const Accordion = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Root>,
  AccordionPrimitive.Root.Props
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Root
    ref={ref}
    data-slot="accordion"
    className={cn("flex flex-col", className)}
    {...props}
  />
));
Accordion.displayName = "Accordion";

const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  AccordionPrimitive.Item.Props
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    data-slot="accordion-item"
    className={className}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  AccordionPrimitive.Trigger.Props
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className={cn("flex", className)}>
    <AccordionPrimitive.Trigger
      ref={ref}
      data-slot="accordion-trigger"
      className="group/accordion-trigger relative flex flex-1 items-start justify-between gap-4 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium text-neutral-900 transition-colors outline-none hover:text-neutral-700 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 data-disabled:pointer-events-none data-disabled:opacity-50 dark:text-neutral-100 dark:hover:text-neutral-300 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25"
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="accordion-trigger-icon"
        className="pointer-events-none size-4 shrink-0 text-neutral-500 transition-[rotate] duration-200 dark:text-neutral-400 group-data-panel-open/accordion-trigger:rotate-180 motion-reduce:transition-none"
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Panel>,
  AccordionPrimitive.Panel.Props
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Panel
    ref={ref}
    data-slot="accordion-content"
    className="h-(--accordion-panel-height) overflow-hidden text-sm text-neutral-600 transition-[height] duration-200 ease-out motion-reduce:transition-none dark:text-neutral-400 data-starting-style:h-0 data-ending-style:h-0"
    {...props}
  >
    <div className={cn("pb-4", className)}>{children}</div>
  </AccordionPrimitive.Panel>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
