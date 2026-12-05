"use client";

import * as React from "react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../components/micro/carousel";
import { cn } from "../../lib/utils";

export type CarouselPresetProps = Omit<
  React.ComponentProps<typeof Carousel>,
  "setApi" | "onScroll"
> & {
  items: { id: string | number; content: React.ReactNode }[];
  showArrows?: boolean;
  showDots?: boolean;
  itemClassName?: string;
  contentClassName?: string;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
};

const CarouselPreset = React.forwardRef<
  React.ComponentRef<typeof Carousel>,
  CarouselPresetProps
>(
  (
    {
      items,
      showArrows = true,
      showDots = true,
      itemClassName,
      contentClassName,
      index: controlledIndex,
      defaultIndex = 0,
      onIndexChange,
      className,
      opts: optsProp,
      ...carouselProps
    },
    ref,
  ) => {
    const [api, setApi] = React.useState<CarouselApi>();

    React.useEffect(() => {
      if (!api) return;
      const handleSelect = () => {
        onIndexChange?.(api.selectedScrollSnap());
      };
      api.on("select", handleSelect);
      return () => {
        api.off("select", handleSelect);
      };
    }, [api, onIndexChange]);

    React.useEffect(() => {
      if (!api || controlledIndex === undefined) return;
      if (api.selectedScrollSnap() !== controlledIndex) {
        api.scrollTo(controlledIndex);
      }
    }, [api, controlledIndex]);

    const orientation = carouselProps.orientation || "horizontal";
    const opts = React.useMemo(
      () => ({ ...optsProp, startIndex: defaultIndex }),
      [optsProp, defaultIndex],
    );

    if (orientation === "vertical") {
      return (
        <div className={className}>
          <div className="@container/carousel h-full">
            <Carousel
              ref={ref}
              {...carouselProps}
              opts={opts}
              setApi={setApi}
              orientation="vertical"
              className="h-full"
            >
              <CarouselContent className={cn("-mt-4", contentClassName)}>
                {items.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className={cn("pt-4", itemClassName)}
                  >
                    {item.content}
                  </CarouselItem>
                ))}
              </CarouselContent>
              {showArrows && (
                <>
                  <CarouselPrevious className="absolute -top-12 left-1/2 z-10 -translate-x-1/2 rotate-90" />
                  <CarouselNext className="absolute -bottom-12 left-1/2 z-10 -translate-x-1/2 rotate-90" />
                </>
              )}
              {showDots && (
                <div className="mt-2 flex justify-center">
                  <CarouselDots />
                </div>
              )}
            </Carousel>
          </div>
        </div>
      );
    }

    return (
      <div className={className}>
        <div className="@container/carousel size-full">
          <Carousel
            ref={ref}
            {...carouselProps}
            opts={opts}
            setApi={setApi}
            orientation="horizontal"
            className="size-full"
          >
            <CarouselContent className={cn("-ml-4", contentClassName)}>
              {items.map((item) => (
                <CarouselItem
                  key={item.id}
                  className={cn("pl-4", itemClassName)}
                >
                  {item.content}
                </CarouselItem>
              ))}
            </CarouselContent>
            {showArrows && (
              <>
                <CarouselPrevious className="absolute inset-y-0 -left-12 z-10 my-auto" />
                <CarouselNext className="absolute inset-y-0 -right-12 z-10 my-auto" />
              </>
            )}
            {showDots && (
              <div className="mt-4 flex justify-center">
                <CarouselDots />
              </div>
            )}
          </Carousel>
        </div>
      </div>
    );
  },
);
CarouselPreset.displayName = "CarouselPreset";

export { CarouselPreset };
