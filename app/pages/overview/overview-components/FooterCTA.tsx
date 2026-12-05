import { ArrowRightIcon, CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "@/components/micro/avatar";
import { Button } from "@/components/micro/button";
import { cn } from "@/lib/utils";
import { useI18n } from "~app/components/dev-context";

export function FooterCTA({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const t = useI18n();

  const handleCopy = () => {
    navigator.clipboard.writeText("npx gladvn init");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("w-full", className)}>
      <section className="mb-16">
        <h2 className="font-serif text-4xl sm:text-5xl font-black mb-8 text-neutral-900 dark:text-neutral-100 tracking-tighter leading-tight">
          {t("4. Project Initialization", "4. Project Initialization")}
        </h2>
        <p className="text-lg leading-[1.8] text-neutral-600 dark:text-neutral-400 mb-6">
          {t(
            "Tích hợp kiến trúc Gladvn vào dự án của bạn chỉ với một dòng lệnh. Không cấu hình ẩn, không đóng gói phức tạp. Source code được tải trực tiếp vào dự án, trao toàn quyền kiểm soát cho đội ngũ phát triển.",
            "Integrate the Gladvn architecture into your project with a single command. No hidden configurations, no complex bundling. Source code is downloaded directly into the project, giving full control to the development team."
          )}
        </p>

        <div className="bg-neutral-100/60 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-1 flex items-center justify-between">
          <code className="font-mono text-sm px-4 text-neutral-900 dark:text-neutral-100">~ npx gladvn init</code>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-3 bg-neutral-200/70 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <CheckIcon className="size-4" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-wider">{t("Đã chép", "Copied")}</span>
              </>
            ) : (
              <>
                <CopyIcon className="size-4" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-wider">{t("Chép lệnh", "Copy")}</span>
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-4 font-mono">
          {t("Tương thích npm, yarn, pnpm và bun. Yêu cầu React 19+.", "Compatible with npm, yarn, pnpm, and bun. Requires React 19+.")}
        </p>
      </section>

      <section className="pt-16 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-serif text-2xl font-bold mb-8 text-neutral-900 dark:text-neutral-100">
          {t("Tác giả & Đóng góp", "Authors & Contributors")}
        </h2>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-12 rounded-none border border-neutral-200 dark:border-neutral-800">
              <AvatarImage src="https://github.com/duongacy.png" alt="Ý Le" />
              <AvatarFallback className="rounded-none bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-mono">
                YL
              </AvatarFallback>
            </Avatar>
            <div>
              <a 
                href="https://github.com/duongacy" 
                target="_blank" 
                rel="noreferrer"
                className="font-semibold text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
              >
                Ý Le
              </a>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                {t("Research & Development (R&D)", "Research & Development")}
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            color="secondary"
            className="font-mono text-xs uppercase tracking-wider rounded-none"
            render={
              <a
                href="https://github.com/duongacy/gladvn"
                target="_blank"
                rel="noreferrer"
              />
            }
            nativeButton={false}
          >
            {t("Mã nguồn GitHub", "GitHub Source")}
            <ArrowRightIcon aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}
