import { useCallback, useState } from "react";

import {
  CheckIcon,
  CopyIcon,
  Maximize2Icon,
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
} from "lucide-react";

import { Button } from "@/components/micro/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/micro/tabs";
import { cn } from "@/lib/utils";
import { CodeHighlighter } from "./code-highlighter";
import { SectionHeader } from "./showcase";

export function BlockViewer({
  blockId,
  title,
  description,
  codeString,
  className,
}: {
  blockId: string;
  title: string;
  description?: string;
  codeString: string;
  className?: string;
}) {
  const [width, setWidth] = useState<"100%" | "768px" | "375px">("100%");
  const [copied, setCopied] = useState(false);

  const handleDesktop = useCallback(() => setWidth("100%"), []);
  const handleTablet = useCallback(() => setWidth("768px"), []);
  const handleMobile = useCallback(() => setWidth("375px"), []);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [codeString]);

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <SectionHeader title={title} description={description} />

      <Tabs defaultValue="preview" className="group relative w-full">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
          <TabsList>
            <TabsTrigger value="preview" className="text-xs">
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="text-xs">
              Code
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-1.5 opacity-100 transition-opacity md:opacity-70 md:group-hover:opacity-100">
            <Button
              type="button"
              variant={width === "100%" ? "soft" : "ghost"}
              color="secondary"
              size="sm"
              iconOnly
              onClick={handleDesktop}
              aria-label="Desktop view"
            >
              <MonitorIcon aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant={width === "768px" ? "soft" : "ghost"}
              color="secondary"
              size="sm"
              iconOnly
              onClick={handleTablet}
              className="hidden sm:inline-flex"
              aria-label="Tablet view"
            >
              <TabletIcon aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant={width === "375px" ? "soft" : "ghost"}
              color="secondary"
              size="sm"
              iconOnly
              onClick={handleMobile}
              aria-label="Mobile view"
            >
              <SmartphoneIcon aria-hidden="true" />
            </Button>

            <div className="mx-1 h-4 w-px bg-neutral-200 dark:bg-neutral-800" />

            <Button
              variant="ghost"
              color="secondary"
              size="sm"
              iconOnly
              render={
                <a
                  href={`/preview/${blockId}`}
                  target="_blank"
                  rel="noreferrer"
                />
              }
              nativeButton={false}
              title="Open full screen"
              aria-label="Open full screen"
            >
              <Maximize2Icon aria-hidden="true" />
            </Button>
          </div>
        </div>

        <TabsContent value="preview" className="mt-4">
          <div className="flex w-full justify-center">
            <div
              className="relative flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-300 ease-in-out dark:border-neutral-800 dark:bg-neutral-900"
              style={{ width, height: "750px", maxWidth: "100%" }}
            >
              <div className="flex h-10 shrink-0 items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-4 dark:border-neutral-800 dark:bg-neutral-800/60">
                <div className="flex gap-1.5">
                  <div className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <div className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <div className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                </div>
                <div className="flex-1 text-center font-mono text-xs font-medium text-neutral-400 select-none dark:text-neutral-500">
                  localhost:5173/preview/{blockId}
                </div>
              </div>

              <iframe
                src={`/preview/${blockId}`}
                className="w-full flex-1 border-0"
                title={`${title} Preview`}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" className="group/code relative mt-4">
          <div className="custom-scrollbar overflow-auto rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 [&_.shiki]:m-0! [&_.shiki]:max-h-[750px] [&_.shiki]:rounded-none! [&_.shiki]:p-6!">
            <CodeHighlighter code={codeString} />
          </div>
          <Button
            type="button"
            size="sm"
            iconOnly
            variant="soft"
            color="secondary"
            className="absolute top-4 right-4 z-10"
            aria-label="Copy code"
            onClick={handleCopy}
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
        </TabsContent>
      </Tabs>
    </div>
  );
}
