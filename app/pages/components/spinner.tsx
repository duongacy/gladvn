import React from "react";

import { Spinner } from "@/components/micro/spinner";
import { useI18n, useDevContext } from "~app/components/dev-context";
import {
  ConfigurableShowcase,
  ShowcaseDocs,
  DocsH3,
  DocsP,
  DocsCode,
} from "~app/components/showcase";

function useSpinnerExamples() {
  const t = useI18n();
  const { size: globalSize } = useDevContext();

  return React.useMemo(
    () => [
      {
        title: "Default",
        description: t(
          "Spinner mặc định với kích thước được kiểm soát bởi size toggle ở trên.",
          "Default spinner with size controlled by the size toggle above."
        ),
        microCode: `<Spinner />
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`,
        microPreview: <Spinner size={globalSize} />,
      },
      {
        title: "Custom Colors",
        description: t(
          "Truyền className để override màu sắc — Spinner kế thừa currentColor của SVG.",
          "Pass className to override colors — Spinner inherits currentColor from SVG."
        ),
        microCode: `<Spinner className="text-primary-600 dark:text-primary-400" />
<Spinner className="text-destructive-600 dark:text-destructive-400" />
<Spinner className="text-warning-600 dark:text-warning-400" />
<Spinner className="text-success-600 dark:text-success-400" />`,
        microPreview: (
          <div className="flex items-center gap-4">
            <Spinner size={globalSize} className="text-primary-600 dark:text-primary-400" />
            <Spinner size={globalSize} className="text-destructive-600 dark:text-destructive-400" />
            <Spinner size={globalSize} className="text-warning-600 dark:text-warning-400" />
            <Spinner size={globalSize} className="text-success-600 dark:text-success-400" />
          </div>
        ),
      },
      {
        title: "In Context — Button Loading",
        description: t(
          "Kết hợp Spinner trong Button để mô phỏng trạng thái loading.",
          "Combine Spinner inside a Button to simulate a loading state."
        ),
        microCode: `<button
  disabled
  className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary-600 text-white text-sm opacity-70"
>
  <Spinner
    size="sm"
    className="text-white"
  />
  Saving...
</button>`,
        microPreview: (
          <button
            disabled
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary-600 text-white text-sm opacity-70 cursor-not-allowed"
          >
            <Spinner size={globalSize} className="text-white" />
            Saving...
          </button>
        ),
      },
      {
        title: "Overlay Loading",
        description: t(
          "Đặt Spinner trên một overlay để chặn tương tác trong khi tải nội dung.",
          "Place Spinner on an overlay to block interactions while loading content."
        ),
        microCode: `<div className="relative rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 h-32">
  <div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-neutral-950/70 rounded-xl">
    <Spinner size="lg" className="text-primary-600 dark:text-primary-400" />
  </div>
</div>`,
        microPreview: (
          <div className="relative rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 h-32 w-full max-w-sm">
            <div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-neutral-950/70 rounded-xl">
              <Spinner size={globalSize} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div className="p-4 text-sm text-neutral-500 dark:text-neutral-400">
              Content is loading...
            </div>
          </div>
        ),
      },
    ],
    [t, globalSize]
  );
}

export default function SpinnerShowcase() {
  const t = useI18n();
  const examples = useSpinnerExamples();

  return (
    <ConfigurableShowcase
      title="Spinner"
      description={t(
        "Chỉ báo trạng thái đang tải, hỗ trợ nhiều kích thước và màu sắc.",
        "Loading state indicator, supports multiple sizes and colors."
      )}
      guideline={
        <ShowcaseDocs>
          <DocsH3>Spinner</DocsH3>
          <DocsP>
            {t(
              <>
                <DocsCode>Spinner</DocsCode> render icon{" "}
                <DocsCode>Loader2Icon</DocsCode> với animation{" "}
                <DocsCode>animate-spin</DocsCode>. Tự động tắt animation khi
                người dùng bật <DocsCode>prefers-reduced-motion</DocsCode> (
                <DocsCode>motion-reduce:animate-none</DocsCode>). Màu mặc định
                là <DocsCode>currentColor</DocsCode> — override bằng{" "}
                <DocsCode>className="text-primary-600 dark:text-primary-400"</DocsCode> hoặc tương tự.
              </>,
              <>
                <DocsCode>Spinner</DocsCode> renders the{" "}
                <DocsCode>Loader2Icon</DocsCode> with{" "}
                <DocsCode>animate-spin</DocsCode> animation. Automatically
                disables animation when the user{" "}
                <DocsCode>prefers-reduced-motion</DocsCode> (
                <DocsCode>motion-reduce:animate-none</DocsCode>). Default color
                is <DocsCode>currentColor</DocsCode> — override with{" "}
                <DocsCode>className="text-primary-600 dark:text-primary-400"</DocsCode> or similar.
              </>
            )}
          </DocsP>
        </ShowcaseDocs>
      }
      examples={examples}
    />
  );
}
