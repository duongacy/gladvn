import { cn } from "@/lib/utils";
import { useI18n } from "~app/components/dev-context";

export function DashboardPreview({ className }: { className?: string }) {
  const t = useI18n();

  return (
    <section className={cn("w-full", className)}>
      <figure className="mt-12 relative w-full">
        <figcaption className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mb-4">
          {t("Defensive Component System", "Defensive Component System")}
        </figcaption>
        
        <div className="border border-neutral-200 dark:border-neutral-800 p-8 bg-white dark:bg-neutral-900 flex flex-col md:flex-row gap-8 items-start">
          
          <div className="flex-1 space-y-6 w-full">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">
                {t("System Compliance", "System Compliance")}
              </h4>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-neutral-600 dark:text-neutral-400">{t("a11y Compliance (WCAG)", "a11y Compliance (WCAG)")}</span>
                <span className="font-mono text-neutral-900 dark:text-neutral-100">100%</span>
              </div>
              <div className="h-[6px] bg-neutral-200 dark:bg-neutral-800 w-full overflow-hidden">
                <div className="h-full bg-neutral-900 dark:bg-neutral-100 w-full" />
              </div>

              <div className="flex justify-between text-sm font-medium pt-2">
                <span className="text-neutral-600 dark:text-neutral-400">{t("Độ phủ Test", "Test Coverage")}</span>
                <span className="font-mono text-neutral-900 dark:text-neutral-100">92%</span>
              </div>
              <div className="h-[6px] bg-neutral-200 dark:bg-neutral-800 w-full overflow-hidden">
                <div className="h-full bg-neutral-900 dark:bg-neutral-100 w-[92%]" />
              </div>
            </div>
          </div>

          <div className="flex-1 w-full space-y-6">
            <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60">
              <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 mb-1">
                {t("Kiến trúc Micro/Macro", "Micro/Macro Architecture")}
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {t("Lắp ráp các phần tử nguyên thủy thành cấu trúc tĩnh.", "Assemble primitive elements into static structures.")}
              </p>
            </div>
            
            <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60">
              <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 mb-1">
                {t("Data-driven", "Data-driven")}
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {t("Đầu vào khắt khe, loại bỏ logic render thủ công.", "Strict input, eliminate manual render logic.")}
              </p>
            </div>
          </div>
          
        </div>
      </figure>
    </section>
  );
}
