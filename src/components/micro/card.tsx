import * as React from "react";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const CardContext = React.createContext(false);

function useCardContext(componentName: string) {
  const isInsideCard = React.useContext(CardContext);
  if (process.env.NODE_ENV !== "production" && !isInsideCard) {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <Card>. ` +
        `Nếu dùng bên ngoài, contextual sizing sẽ không hoạt động.`,
    );
  }
}

const Card = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { size?: Size }
>(({ className, size = "md", children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card"
    data-size={size}
    className={cn(
      "group/card flex flex-col overflow-hidden rounded-xl bg-white text-neutral-900 ring-1 ring-neutral-200 dark:bg-neutral-900 dark:text-neutral-100 dark:ring-neutral-800",
      className,
    )}
    {...props}
  >
    <CardContext value={true}>{children}</CardContext>
  </div>
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  useCardContext("CardHeader");
  return (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn(
        "flex flex-col gap-1.5",
        "[:where([data-slot=card][data-size=sm]_&)]:p-4",
        "[:where([data-slot=card][data-size=md]_&)]:p-6",
        "[:where([data-slot=card][data-size=lg]_&)]:p-8",
        className,
      )}
      {...props}
    />
  );
});
CardHeader.displayName = "CardHeader";

type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, as: Tag = "h3", ...props }, ref) => {
    useCardContext("CardTitle");
    return (
      <Tag
        ref={ref}
        data-slot="card-title"
        className={cn(
          "font-heading leading-snug font-medium text-neutral-900 dark:text-neutral-100",
          "[:where([data-slot=card][data-size=sm]_&)]:text-sm",
          "[:where([data-slot=card][data-size=md]_&)]:text-base",
          "[:where([data-slot=card][data-size=lg]_&)]:text-lg",
          className,
        )}
        {...props}
      />
    );
  },
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => {
  useCardContext("CardDescription");
  return (
    <p
      ref={ref}
      data-slot="card-description"
      className={cn(
        "text-neutral-500 dark:text-neutral-400",
        "[:where([data-slot=card][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=card][data-size=md]_&)]:text-sm",
        "[:where([data-slot=card][data-size=lg]_&)]:text-base",
        className,
      )}
      {...props}
    />
  );
});
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  useCardContext("CardContent");
  return (
    <div
      ref={ref}
      data-slot="card-content"
      className={cn(
        "[:where([data-slot=card][data-size=sm]_&)]:px-4 [:where([data-slot=card][data-size=sm]_&)]:pb-4 [:where([data-slot=card][data-size=sm]_&:not([data-slot=card-header]+*))]:pt-4",
        "[:where([data-slot=card][data-size=md]_&)]:px-6 [:where([data-slot=card][data-size=md]_&)]:pb-6 [:where([data-slot=card][data-size=md]_&:not([data-slot=card-header]+*))]:pt-6",
        "[:where([data-slot=card][data-size=lg]_&)]:px-8 [:where([data-slot=card][data-size=lg]_&)]:pb-8 [:where([data-slot=card][data-size=lg]_&:not([data-slot=card-header]+*))]:pt-8",
        className,
      )}
      {...props}
    />
  );
});
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  useCardContext("CardFooter");
  return (
    <div
      ref={ref}
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2",
        "[:where([data-slot=card][data-size=sm]_&)]:px-4 [:where([data-slot=card][data-size=sm]_&)]:pb-4 [:where([data-slot=card][data-size=sm]_&:not([data-slot=card-header]+*,[data-slot=card-content]+*))]:pt-4",
        "[:where([data-slot=card][data-size=md]_&)]:px-6 [:where([data-slot=card][data-size=md]_&)]:pb-6 [:where([data-slot=card][data-size=md]_&:not([data-slot=card-header]+*,[data-slot=card-content]+*))]:pt-6",
        "[:where([data-slot=card][data-size=lg]_&)]:px-8 [:where([data-slot=card][data-size=lg]_&)]:pb-8 [:where([data-slot=card][data-size=lg]_&:not([data-slot=card-header]+*,[data-slot=card-content]+*))]:pt-8",
        className,
      )}
      {...props}
    />
  );
});
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
