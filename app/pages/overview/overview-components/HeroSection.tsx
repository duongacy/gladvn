import { cn } from "@/lib/utils";
import { useI18n } from "~app/components/dev-context";

export function HeroSection({ className }: { className?: string }) {
  const t = useI18n();

  return (
    <section className={cn("w-full", className)}>
      <div className="flex flex-col items-start text-left">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 mb-8">
          {t(
            "Intentional Specificity · Defensive Context · AI-Native",
            "Intentional Specificity · Defensive Context · AI-Native"
          )}
        </p>

        <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-[1.1] mb-8">
          <span className="block">
            {t("Copy code thì dễ.", "Copying code is easy.")}
          </span>
          <span className="block mt-2 text-neutral-500 dark:text-neutral-400">
            {t("Giữ code không nát mới khó.", "Keeping it clean is hard.")}
          </span>
        </h1>

        <p className="text-lg md:text-xl leading-[1.8] text-neutral-900 dark:text-neutral-100 mb-10">
          {t(
            <>
              Việc copy-paste code UI (như Shadcn) thường dẫn đến một hệ thống không thể bảo trì chỉ sau vài tháng. gladvn giải quyết triệt để vấn đề này bằng một kiến trúc cực đoan:{" "}
              <strong>Phân tầng Micro/Macro, Intentional Specificity, và Defensive Context.</strong>
            </>,
            <>
              Copy-pasting UI code (like Shadcn) often leads to an unmaintainable system in just a few months. gladvn completely solves this with a radical architecture:{" "}
              <strong>Micro/Macro separation, Intentional Specificity, and Defensive Context.</strong>
            </>
          )}
        </p>

        <blockquote className="border-l-[6px] border-primary-600 dark:border-primary-400 pl-6 py-1 my-4">
          <p className="text-lg md:text-xl italic text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {t(
              `"Một thư viện UI không yêu cầu học thuộc Docs để đè CSS, và cảnh báo thẳng vào console nếu component bị ráp sai."`,
              `"A UI library that requires no memorization of docs to override CSS, and throws console warnings if components are misassembled."`
            )}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
