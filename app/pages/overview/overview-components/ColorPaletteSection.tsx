import { cn } from "@/lib/utils";
import { useI18n } from "~app/components/dev-context";

const STOPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

type ScaleName =
  | "neutral"
  | "secondary"
  | "primary"
  | "destructive"
  | "warning"
  | "success"
  | "info"
  | "tertiary";

const SCALE_ROWS: ReadonlyArray<{
  name: ScaleName;
  label: string;
  use: { vi: string; en: string };
  swatches: Record<(typeof STOPS)[number], string>;
}> = [
  {
    name: "neutral",
    label: "Neutral",
    use: {
      vi: "Nền, văn bản, đường viền và bề mặt hệ thống",
      en: "Surfaces, text, hairlines, and dividers",
    },
    swatches: {
      50: "bg-neutral-50",
      100: "bg-neutral-100",
      200: "bg-neutral-200",
      300: "bg-neutral-300",
      400: "bg-neutral-400",
      500: "bg-neutral-500",
      600: "bg-neutral-600",
      700: "bg-neutral-700",
      800: "bg-neutral-800",
      900: "bg-neutral-900",
      950: "bg-neutral-950",
    },
  },
  {
    name: "secondary",
    label: "Secondary",
    use: {
      vi: "Hành động phụ và thành phần trung tính",
      en: "Secondary actions and achromatic controls",
    },
    swatches: {
      50: "bg-secondary-50",
      100: "bg-secondary-100",
      200: "bg-secondary-200",
      300: "bg-secondary-300",
      400: "bg-secondary-400",
      500: "bg-secondary-500",
      600: "bg-secondary-600",
      700: "bg-secondary-700",
      800: "bg-secondary-800",
      900: "bg-secondary-900",
      950: "bg-secondary-950",
    },
  },
  {
    name: "primary",
    label: "Primary",
    use: {
      vi: "Thương hiệu chính, CTA và trạng thái chọn",
      en: "Brand primary, CTAs, and active focus states",
    },
    swatches: {
      50: "bg-primary-50",
      100: "bg-primary-100",
      200: "bg-primary-200",
      300: "bg-primary-300",
      400: "bg-primary-400",
      500: "bg-primary-500",
      600: "bg-primary-600",
      700: "bg-primary-700",
      800: "bg-primary-800",
      900: "bg-primary-900",
      950: "bg-primary-950",
    },
  },
  {
    name: "destructive",
    label: "Destructive",
    use: {
      vi: "Lỗi, cảnh báo nguy hiểm và thao tác xóa",
      en: "Errors, critical alerts, and destructive actions",
    },
    swatches: {
      50: "bg-destructive-50",
      100: "bg-destructive-100",
      200: "bg-destructive-200",
      300: "bg-destructive-300",
      400: "bg-destructive-400",
      500: "bg-destructive-500",
      600: "bg-destructive-600",
      700: "bg-destructive-700",
      800: "bg-destructive-800",
      900: "bg-destructive-900",
      950: "bg-destructive-950",
    },
  },
  {
    name: "warning",
    label: "Warning",
    use: {
      vi: "Cảnh báo cần lưu ý và trạng thái chờ xử lý",
      en: "Cautionary states and pending attention",
    },
    swatches: {
      50: "bg-warning-50",
      100: "bg-warning-100",
      200: "bg-warning-200",
      300: "bg-warning-300",
      400: "bg-warning-400",
      500: "bg-warning-500",
      600: "bg-warning-600",
      700: "bg-warning-700",
      800: "bg-warning-800",
      900: "bg-warning-900",
      950: "bg-warning-950",
    },
  },
  {
    name: "success",
    label: "Success",
    use: {
      vi: "Hoàn tất, xác nhận và trạng thái tích cực",
      en: "Confirmations, completions, and healthy states",
    },
    swatches: {
      50: "bg-success-50",
      100: "bg-success-100",
      200: "bg-success-200",
      300: "bg-success-300",
      400: "bg-success-400",
      500: "bg-success-500",
      600: "bg-success-600",
      700: "bg-success-700",
      800: "bg-success-800",
      900: "bg-success-900",
      950: "bg-success-950",
    },
  },
  {
    name: "info",
    label: "Info",
    use: {
      vi: "Thông tin bổ sung và chỉ dẫn trung tính",
      en: "Informational notices and guidance",
    },
    swatches: {
      50: "bg-info-50",
      100: "bg-info-100",
      200: "bg-info-200",
      300: "bg-info-300",
      400: "bg-info-400",
      500: "bg-info-500",
      600: "bg-info-600",
      700: "bg-info-700",
      800: "bg-info-800",
      900: "bg-info-900",
      950: "bg-info-950",
    },
  },
  {
    name: "tertiary",
    label: "Tertiary",
    use: {
      vi: "Nhấn phụ, phân loại nhãn và ngữ cảnh mở rộng",
      en: "Tertiary accents, categorization, and extended badges",
    },
    swatches: {
      50: "bg-tertiary-50",
      100: "bg-tertiary-100",
      200: "bg-tertiary-200",
      300: "bg-tertiary-300",
      400: "bg-tertiary-400",
      500: "bg-tertiary-500",
      600: "bg-tertiary-600",
      700: "bg-tertiary-700",
      800: "bg-tertiary-800",
      900: "bg-tertiary-900",
      950: "bg-tertiary-950",
    },
  },
];

export function ColorPaletteSection({ className }: { className?: string }) {
  const t = useI18n();
  return (
    <section className={cn("w-full", className)}>
      <h2 className="font-serif text-4xl sm:text-5xl font-black mb-8 text-neutral-900 dark:text-neutral-100 tracking-tighter leading-tight">
        {t("Appendix: OKLCH Scale-First Palette", "Appendix: OKLCH Scale-First Palette")}
      </h2>
      <p className="text-lg leading-[1.8] text-neutral-600 dark:text-neutral-400 mb-10">
        {t(
          "8 dải màu OKLCH × 11 bậc (50–950) neo tại bậc 600. Mọi component chỉ định rõ ràng Light + dark: trực tiếp trên từng bậc màu — không dùng biến trung gian ẩn hay chuyển màu tự động khó đoán.",
          "8 OKLCH scales × 11 stops (50–950) anchored at step 600. Every component explicitly pairs Light + dark: steps directly — eliminating hidden semantic indirection and unpredictable theme shifts."
        )}
      </p>

      <div className="space-y-6">
        {SCALE_ROWS.map((scale) => (
          <div
            key={scale.name}
            className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {scale.label}
                </h3>
                <code className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  --{scale.name}-50..950
                </code>
              </div>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {t(scale.use.vi, scale.use.en)}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-11">
              {STOPS.map((stop) => (
                <div key={stop} className="flex flex-col gap-1">
                  <div
                    className={cn(
                      "h-9 w-full rounded-sm border border-neutral-950/10 dark:border-white/10",
                      scale.swatches[stop],
                      {
                        "ring-2 ring-neutral-900 dark:ring-neutral-100": stop === 600,
                      }
                    )}
                    title={`var(--${scale.name}-${stop})`}
                  />
                  <span
                    className={cn(
                      "text-center font-mono text-[10px] tabular-nums",
                      {
                        "font-semibold text-neutral-900 dark:text-neutral-100": stop === 600,
                        "text-neutral-500 dark:text-neutral-400": stop !== 600,
                      }
                    )}
                  >
                    {stop}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
