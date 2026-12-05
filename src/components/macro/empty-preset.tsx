import * as React from "react";

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../components/micro/empty";
import { cn } from "../../lib/utils";

type EmptyPresetProps = Omit<React.ComponentPropsWithoutRef<"div">, "title"> & {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

const EmptyPreset = React.forwardRef<HTMLDivElement, EmptyPresetProps>(
  ({ icon, title, description, action, className, ...props }, ref) => {
    return (
      <Empty ref={ref} className={cn(className)} {...props}>
        <EmptyHeader>
          {icon && <EmptyMedia variant="icon">{icon}</EmptyMedia>}
          <EmptyTitle>{title}</EmptyTitle>
          {description && <EmptyDescription>{description}</EmptyDescription>}
        </EmptyHeader>
        {action && (
          <EmptyContent>
            <EmptyAction>{action}</EmptyAction>
          </EmptyContent>
        )}
      </Empty>
    );
  },
);
EmptyPreset.displayName = "EmptyPreset";

export { EmptyPreset };
export type { EmptyPresetProps };
