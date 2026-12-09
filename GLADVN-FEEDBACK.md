# `@gladvn` UI Kit Feedback & Upstream Backlog

> Nơi ghi nhận các vấn đề, bug, thiếu sót UX/DX/A11y của bộ `@gladvn` trong quá trình phát triển `vaso-frontend`.
> **Quy trình làm việc:**
> 1. Khi gặp vấn đề ở `gladvn/`, **sửa trực tiếp trong `vaso-frontend/gladvn/`** để đáp ứng nghiệp vụ ngay — giữ đúng triết lý `@gladvn` (80/20 UI kit thuần, `0` import `@/`, single-`className` + `data-slot`, Warm Terracotta Scale-First v2, anti-pill, flat-hairline).
> 2. Chạy `npm run verify:gladvn` & `npm run check:css-hygiene` để đảm bảo không vỡ ranh giới kiến trúc.
> 3. Ghi lại một mục vào file này (kèm cách tái hiện & cách Vaso đã fix) để định kỳ gom gửi cho owner của `@gladvn` (`caheo-v2`).

---

## Mẫu ghi nhận nhanh (Copy khi thêm mục mới)

```markdown
### [FB-XXX] <Tên component> — <Tóm tắt ngắn vấn đề>
- **Ngày ghi nhận:** YYYY-MM-DD
- **File / Component:** `gladvn/components/...`
- **Phân loại:** `Bug` | `UX/A11y` | `DX/API` | `Styling/Token`
- **Mức độ:** `Blocker` | `High` | `Medium` | `Low`
- **Màn hình / Ngữ cảnh gặp phải:** (vd: `/sales/quick-sale`, modal tạo đơn...)
- **Mô tả & Cách tái hiện:**
  - Hiện tại: ...
  - Mong muốn: ...
- **Cách Vaso đã tự fix tạm / vĩnh viễn:** (nêu file đã sửa & tóm tắt thay đổi)
- **Trạng thái:** `Open` | `Fixed Locally (Pending Send)` | `Sent Upstream (YYYY-MM-DD)` | `Resolved Upstream` | `Won't Fix Upstream`
```

---

## Danh sách Feedback đang theo dõi

### [FB-001] `Table` (`micro/table.tsx`) — Tắt hover trên `thead`, nâng độ phân tầng `thead`, thêm zebra striping & cột actions width-fit (`Option 1`)
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/micro/table.tsx` (`Table`, `TableHeader`, `TableRow`, `TableHead`, `TableCell`, `HeadlessDataTable`)
- **Phân loại:** `UX/A11y` | `Styling/Token`
- **Mức độ:** `Medium`
- **Màn hình / Ngữ cảnh gặp phải:** Toàn bộ bảng dữ liệu & bảng hàng thiếu tại `/purchasing/orders`
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `TableRow` gắn `hover:bg-neutral-50` dùng chung cho cả `thead` nên rê chuột vào tiêu đề cột bị đổi màu; nền `thead` (`bg-neutral-100/80`) quá sát nền dòng; `tbody` thiếu zebra striping `odd`/`even`; cột thao tác cuối không tự co sát nội dung và phải đặt text `"Thao tác"` dễ bị trôi lọt thỏm khi cột giãn rộng.
  - Mong muốn: `thead` giữ nguyên màu khi hover và đậm hơn 1 nấc nhẹ; `tbody` có `odd`/`even` dịu mắt + hover nổi bật hơn dòng chẵn; hỗ trợ `data-column="actions"` với vách ngăn phân vùng dọc (`Option 1`) và tự động width-fit gọn sát nội dung khi là cột cuối.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - `TableHeader` / `TableHead`: dùng `sticky top-0 z-20 bg-neutral-200` kết hợp `border-b border-neutral-300 bg-neutral-200 font-bold text-neutral-800` tạo phân tầng sắc nét, đồng nhất toàn hàng header.
  - `TableRow`: cô lập zebra striping & hover chỉ trong `tbody` qua `[tbody>&]:odd:bg-white [tbody>&]:even:bg-neutral-50/70 [tbody>&]:data-[stripe=odd]:bg-white [tbody>&]:data-[stripe=even]:bg-neutral-50/70 [tbody>&]:hover:bg-primary-50/60` (kèm `data-stripe` trong `HeadlessDataTable`), đảm bảo `thead` tuyệt đối không bị tô trắng hay đổi màu khi hover.
  - `TableHead` / `TableCell`: bỏ nền riêng gây hộp xám nổi trên `th[data-column=actions]`, giữ vách ngăn dọc `border-l` và tự động co width-fit qua `data-[column=actions]:w-px data-[column=actions]:border-l data-[column=actions]:text-right` (kèm `data-[column=actions]:whitespace-nowrap` trên `TableCell`) trên bố cục native `<table>` (đồng bộ với `[FB-006]`).
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-002] `TablePreset` (`macro/table-preset.tsx`) — Bổ sung macro vỏ bố cục bảng thuần slot (header, thead, body/empty, pagination bám đáy)
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/macro/table-preset.tsx` (`TablePreset`, `TablePresetProps`)
- **Phân loại:** `DX/API` | `UX/A11y`
- **Mức độ:** `Medium`
- **Màn hình / Ngữ cảnh gặp phải:** `/purchasing/orders` (bảng hàng thiếu cần đặt mua, bảng danh sách đơn mua hàng, và 2 bảng chi tiết trong drawer)
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `@gladvn` chỉ có các primitive `Table`/`TableHeader`/`TableBody` ở `micro/table.tsx` (hoặc `HeadlessDataTable` tính sâu cột/dòng qua TanStack Table), khiến mỗi màn hình phải tự lặp lại khung `Card` + `CardHeader` (title/description/action căn đáy) + `<Table>` + chuyển đổi nhánh `empty` + gắn `PaginationPreset` rời bên ngoài. Khi bảng ít dòng trong khung có chiều cao cố định hoặc full-viewport, phân trang dễ bị trôi lên trên nếu không tự cấu hình flex container.
  - Mong muốn: Có một macro `TablePreset` đóng vai trò vỏ bố cục bảng thuần slot (không tính sâu cột/dòng bên trong), với vỏ ngoài `flex flex-col` (không ép cứng `flex-1`/`h-full` — nhường consumer quyết định chiều cao qua `className`), phần thân `tbody` giãn `flex-1 min-h-0` cuộn dọc để `pagination` luôn bám đáy khung bảng ngay cả khi ít dòng, header căn `items-end`, và hỗ trợ chuyển đổi `body`/`empty` kèm single-`className` + `data-slot`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Tạo mới `gladvn/components/macro/table-preset.tsx` gọn nhẹ thuần JSX slot: `title`/`description`/`action` (`data-slot="table-preset-header"`, `items-end`), `head` (render trực tiếp vào `<Table>`, consumer tự truyền `<TableHeader><TableRow>...</TableRow></TableHeader>`), `{empty || children}` (render trực tiếp vào `<Table>`, consumer tự truyền `<TableBody>...</TableBody>`), và `{pagination}` (render trực tiếp ở cuối khung `flex-col` mà không bọc `div` hay áp CSS giả định trước). Delegation `onClick` và tùy biến styling dùng chuẩn HTML/Tailwind `className` của container thay vì prop thừa.
  - Áp dụng đồng bộ `TablePreset` cho toàn bộ 28 view/subcomponent (57 bảng dữ liệu, ngoại trừ 2 bảng mẫu in `[data-print-slip="true"]`), giữ nguyên 100% `data-testid`, event delegation và hành vi tương tác.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-003] `ListingTemplate` (`macro/listing-template.tsx`) & `Tabs` (`micro/tabs.tsx`) — Neo thanh `tabs` cấp trang vào `<header>`, bổ sung slot `banner` và chuẩn hóa `TabsTrigger` / `variant="pill"` `h-8`
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/macro/listing-template.tsx` (`ListingTemplate`, `ListingTemplateProps`), `gladvn/components/micro/tabs.tsx` (`TabsList`, `TabsTrigger`, `tabsListVariants`)
- **Phân loại:** `UX/A11y` | `DX/API` | `Styling/Token`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** `/sales-orders`, `/sales/quick-sale`, `/master/items`, `/purchasing/orders`
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `ListingTemplate` đặt slot `tabs` trôi lơ lửng trong nền xám (`bg-neutral-50`) bên dưới đường kẻ `<header>`, làm thanh tab bị tách rời khỏi vùng điều hướng đầu trang và không khớp đường kẻ đáy; đồng thời chưa có slot `banner` riêng cho alert/feedback nên một số view lạm dụng `tabs` để nhét `AlertPreset`. Ở `TabsTrigger`, `focus-visible:bg-neutral-100/80` + `border-b-2 border-transparent` gây cảm giác hộp xám nhòe khi bấm, còn `variant="pill"` thiếu chiều cao `h-8` nên lệch hàng với `Input` / `SelectPreset` trên toolbar.
  - Mong muốn: Thanh `tabs` cấp trang nằm gọn trong `<header>` nền trắng phía dưới tiêu đề để vạch active `2px` ăn khít 1px border đáy header; bổ sung slot `banner` riêng trong workspace canvas; `TabsTrigger` dùng focus underline sạch sẽ (không đóng khung hộp chữ nhật) và `variant="pill"` chuẩn `h-8` khớp `Input`/`SelectPreset`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - `ListingTemplate`: gom hàng tiêu đề/actions và `{tabs}` (`data-slot="listing-tabs"`, bỏ `border-b` kép qua `**:data-[slot=tabs-list]:border-b-0`) vào chung `<header className="shrink-0 border-b border-neutral-200 bg-white">`; bổ sung prop `banner?: React.ReactNode` (`data-slot="listing-banner"`) phía trên khối workspace/card.
  - `Tabs` (`micro/tabs.tsx`): loại bỏ `border-b-2 border-transparent`, `rounded-t-sm` và `focus-visible:bg-neutral-100/80` / `focus-visible:ring-2` đóng khung chữ nhật trên `TabsTrigger`, thay bằng `focus-visible:text-primary-700 focus-visible:underline focus-visible:decoration-primary-600/60 focus-visible:underline-offset-4` (`group-data-[variant=pill]/tabs-list:focus-visible:no-underline`), căn vạch đáy `-bottom-px`, chỉnh spacing `px-2 py-2.5` và chuẩn hóa `variant="pill"` `h-8` (`px-3 py-0 text-xs`).
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-004] `TablePreset` (`macro/table-preset.tsx`) — Bổ sung slot `filter` nằm giữa `table-preset-header` và `<Table>`
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/macro/table-preset.tsx` (`TablePreset`, `TablePresetProps`)
- **Phân loại:** `DX/API` | `UX/A11y`
- **Mức độ:** `Medium`
- **Màn hình / Ngữ cảnh gặp phải:** Các bảng độc lập trong tab / drawer / trang nhiều bảng cần thanh tìm kiếm & bộ lọc gắn liền trong cùng khung viền bảng.
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `TablePreset` mới có `title`/`description`/`action` và `pagination`, chưa có slot `filter`, khiến các bảng có bộ lọc cục bộ phải tự bọc `<div>` ngoài hoặc tự viết container `border-b bg-neutral-50/50 px-4 py-3`.
  - Mong muốn: Có prop `filter?: React.ReactNode` render gọn trong `data-slot="table-preset-filter"` ngay giữa header và `<Table>`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Bổ sung `filter?: React.ReactNode` vào `TablePresetProps` và render `<div data-slot="table-preset-filter" className="shrink-0 border-b border-neutral-200 bg-neutral-50/50 px-4 py-3 min-w-0">{filter}</div>` trước `<Table>`.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-005] `TableEmptyPreset` (`macro/table-empty-preset.tsx`) — Loại bỏ và hợp nhất hoàn toàn về `EmptyPreset` (`macro/empty-preset.tsx`)
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/macro/empty-preset.tsx`, `gladvn/components/macro/table-preset.tsx`, `gladvn/components/micro/table.tsx`, `gladvn/preset.ts`
- **Phân loại:** `Bug` | `DX/API`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** Toàn bộ bảng dùng `TablePreset` (`empty`) và `VirtualTableBody` / `HeadlessDataTable` (`emptyContent`)
- **Mô tả & Cách tái hiện:**
  - Trước đây: `TablePreset` render `{empty}` ở ngoài `<Table>` (bên trong `<div data-slot="table-preset">`), nhưng `TableEmptyPreset` lại trả về `<TableRow><TableEmpty>` (`<tr><td>`) và yêu cầu `colSpan`, khiến DOM sai chuẩn HTML (`<div><tr><td>`) và trùng lặp 95% với `EmptyPreset` sau khi tách khỏi `<tr><td>`.
  - Mong muốn: Dùng thống nhất 1 component `EmptyPreset` duy nhất (nới `title: React.ReactNode`), để `TablePreset` và `TableEmpty` tự triệt tiêu viền nét đứt lồng nhau (`*:data-[slot=empty]:border-0 *:data-[slot=empty]:rounded-none`), và bỏ prop biến thể `compact`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Nâng `EmptyPresetProps.title` thành `React.ReactNode` tại `gladvn/components/macro/empty-preset.tsx`.
  - Thêm `*:data-[slot=empty]:border-0 *:data-[slot=empty]:rounded-none` trên `TablePreset` và `TableEmpty`.
  - Xóa `gladvn/components/macro/table-empty-preset.tsx` + export trong `gladvn/preset.ts`; migrate toàn bộ 28 view (60 điểm gọi) sang `<EmptyPreset data-testid="..." ... />` (bỏ `compact`).
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-006] `Table` & `TablePreset` (`micro/table.tsx`, `macro/table-preset.tsx`) — Cố định `thead` và chỉ cuộn vùng `tbody` bằng Native `<table>` + Overlay `ScrollArea` (offset scrollbar theo `--table-header-h`)
- **Ngày ghi nhận:** 2026-12-03
- **File / Component:** `gladvn/components/micro/table.tsx`, `gladvn/components/macro/table-preset.tsx`
- **Phân loại:** `UX/A11y` | `DX/API` | `Styling/Token`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** Toàn bộ bảng dữ liệu ERP nhiều cột (`/sales-orders`, `/purchasing/orders`, `/master/items`, `/master/customers`, `/finance/cash-cod`, `/sales/quick-sale`, ...)
- **Mô tả & Cách tái hiện:**
  - Hiện tại (upstream `caheo-v2`): `Table` chỉ bọc `<table className="flex-1 ...">` trong `<div className="overflow-x-auto">`, chưa hỗ trợ cố định `<thead>` để chỉ cuộn vùng `<tbody>` khi bảng có nhiều dòng trong khung cố định / full-viewport.
  - Thử nghiệm trung gian (đã loại bỏ, khuyến nghị upstream tránh): Vaso từng chuyển `Table` sang `display: grid` + `grid-cols-subgrid` + `overflow-y-auto [scrollbar-gutter:stable]` (commit `4d3f1957`) để tách cuộn riêng `<tbody>`, nhưng gặp 3 nhược điểm: (1) trên Windows sinh rãnh trống cố định cạnh góc trên-phải `<thead>`, (2) thanh cuộn dọc bị đẩy ra mép phải ngoài cùng khi bảng cuộn ngang, và (3) 10 màn hình phải hardcode lặp lại `**:data-[slot=table]:grid-cols-[...]!` theo từng cột/quyền.
  - Mong muốn: Giữ native `<table>` (`border-separate border-spacing-0`) với `<thead>` `sticky top-0` đặt trong `@base-ui/react/scroll-area` (overlay scrollbar, `0px` layout gutter) và dịch thanh scrollbar dọc xuống ngay dưới `<thead>` (`--table-header-h`) để thanh cuộn chỉ xuất hiện ở vùng `<tbody>`, không cắt ngang header, thẳng cột 100%, và luôn bám mép khung nhìn khi cuộn ngang.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - `gladvn/components/micro/table.tsx`: bọc `<table className="w-full min-w-full border-separate border-spacing-0 ...">` bên trong `ScrollAreaPrimitive.Root/Viewport/Content`, đo chiều cao `TableHeader` qua `ResizeObserver` vào CSS variable `--table-header-h` và đặt `style={{ top: "var(--table-header-h, 0px)" }}` cho `ScrollAreaPrimitive.Scrollbar orientation="vertical"`. Chuyển `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableEmpty`, `VirtualTableBody`, và `HeadlessDataTable` sang HTML table semantics thuần (kết nối `VirtualTableBody` với `ScrollArea` viewport qua `TableScrollContext`, dùng `flex-auto min-h-0` chống collapse trong container `height: auto`).
  - `gladvn/components/macro/table-preset.tsx`: gỡ bỏ hack `grid-rows-[minmax(0,1fr)]`, dùng `flex-auto min-h-0` (và `flex-none` khi `empty`).
  - Gỡ bỏ `**:data-[slot=table]:grid-cols-[...]!` thừa ở 10 view tiêu thụ (giữ `gridCols`/`gridTrack` ở dạng `@deprecated` optional để không breaking TypeScript).
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-007] `ComboboxPreset` (`macro/combobox-preset.tsx`) — Bổ sung `aria-label` cho `ComboboxTrigger` và `ComboboxClear` đạt WCAG 2.1 AA `button-name`
- **Ngày ghi nhận:** 2026-12-04
- **File / Component:** `gladvn/components/macro/combobox-preset.tsx` (`ComboboxPresetInner`, `ComboboxTrigger`, `ComboboxClear`)
- **Phân loại:** `UX/A11y`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** Các trang form có `<ComboboxPreset>` khi chạy `@axe-core/playwright` (vd: `/purchasing/orders/new`, `/transactions/purchase-receipt/new`)
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `ComboboxTrigger` và `ComboboxClear` trong `ComboboxPresetInner` render `<button>` chỉ chứa icon, thiếu `aria-label` nên bị axe-core báo lỗi critical `button-name` ("Buttons must have discernible text").
  - Mong muốn: `ComboboxTrigger` tự động nhận `aria-label` có nghĩa suy ra từ prop `label` (hoặc fallback `"Mở danh sách lựa chọn"`), và `ComboboxClear` có `aria-label="Xóa lựa chọn"`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Truyền `triggerAriaLabel` từ `ComboboxPreset` xuống `ComboboxPresetInner` và gắn `aria-label={triggerAriaLabel ?? "Mở danh sách lựa chọn"}` lên `<ComboboxTrigger>`, đồng thời gắn `aria-label="Xóa lựa chọn"` lên `<ComboboxClear>`.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-008] `TablePreset` (`macro/table-preset.tsx`) — Bổ sung `titleAs`, `tabs` và `isFetching` để dùng trực tiếp làm khung trang bảng hợp nhất
- **Ngày ghi nhận:** 2026-12-04
- **File / Component:** `gladvn/components/macro/table-preset.tsx` (`TablePreset`, `TablePresetProps`)
- **Phân loại:** `DX/API` | `UX/A11y`
- **Mức độ:** `Medium`
- **Màn hình / Ngữ cảnh gặp phải:** `/sales-orders`, `/master/customers`, `/physical-inventory`, `/transaction-edit`, `/master/items`, `/users`
- **Mô tả & Cách tái hiện:**
  - Hiện tại: Khi màn hình danh sách chỉ có 1 bảng chính (bỏ `ListingTemplate` để không bị 2 tầng hộp header + filter chồng nhau), `TablePreset` luôn render `<h2>`, chưa có slot `tabs` cho trang chuyển chế độ, và chưa tự render thanh tiến trình fetching `listing-fetching-indicator`.
  - Mong muốn: Hỗ trợ `titleAs?: "h1" | "h2"`, `tabs?: React.ReactNode` (đặt giữa header và filter, triệt tiêu border kép của `tabs-list`), và `isFetching?: boolean`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Thêm 3 prop tùy chọn `titleAs = "h2"`, `tabs`, và `isFetching = false` vào `TablePresetProps` trong `gladvn/components/macro/table-preset.tsx`, giữ nguyên 100% tương thích ngược.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-009] `ComboboxPreset` (`macro/combobox-preset.tsx`) — Sửa `nested-interactive` và `button-name` trên `MultiSelectCombobox` đạt WCAG 2.1 AA
- **Ngày ghi nhận:** 2026-12-04
- **File / Component:** `gladvn/components/macro/combobox-preset.tsx` (`MultiSelectCombobox`, `ComboboxTag`)
- **Phân loại:** `UX/A11y`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** Mọi form dùng `<ComboboxPreset multiple />` khi kiểm tra bàn phím / `@axe-core/playwright`
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `MultiSelectCombobox` bọc `ComboboxTag` (chứa `<span role="button" tabIndex={0}>` để xóa thẻ) bên trong `<PopoverTrigger>` (`<button>`), gây vi phạm WCAG `nested-interactive`; đồng thời ô input `role="combobox"` và nút xóa từ khóa tìm kiếm bên trong popover thiếu `aria-label` (vi phạm `aria-input-field-name` và `button-name`).
  - Mong muốn: Tách `<PopoverTrigger>` khỏi danh sách thẻ (không lồng interactive control vào `<button>`), dùng `<button type="button">` chuẩn cho nút xóa thẻ trên `ComboboxTag`, và gắn `aria-label` đầy đủ cho trigger, ô input tìm kiếm `role="combobox"`, lẫn nút xóa từ khóa tìm kiếm.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Tách `<PopoverTrigger>` thành lớp trigger anh em bên trong khung `data-slot="combobox-multiselect-field"` (`relative`), đặt vùng thẻ `tagsContainerRef` thành anh em với `pointer-events-none` (riêng nút `<button type="button" data-action="remove-tag">` trong `ComboboxTag` dùng `pointer-events-auto`), gắn `aria-label={triggerAriaLabel}` + `<span className="sr-only">` cho `<PopoverTrigger>`, gắn `aria-label` cho ô input tìm kiếm `role="combobox"`, và gắn `aria-label="Xóa từ khóa tìm kiếm"` cho nút xóa search.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-010] `Table` (`micro/table.tsx`) — Bổ sung `tabIndex={0}` trên `table-viewport` đạt WCAG 2.1 AA `scrollable-region-focusable`
- **Ngày ghi nhận:** 2026-12-05
- **File / Component:** `gladvn/components/micro/table.tsx` (`Table`)
- **Phân loại:** `UX/A11y`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** `/sales/quick-sale` ở viewport `1024x768` (và mọi bảng rỗng có tràn ngang khi chưa có phần tử con focusable bên trong)
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `<ScrollAreaPrimitive.Viewport data-slot="table-viewport">` không truyền `tabIndex={0}` nên Base UI đặt mặc định `tabindex="-1"`, dù đã khai báo `focus-visible:ring-2`. Khi bảng rỗng (`EmptyPreset`) và cuộn ngang, `@axe-core/playwright` báo lỗi nghiêm trọng `scrollable-region-focusable` ("Scrollable region must have keyboard access").
  - Mong muốn: Đặt `tabIndex={0}` trên `<ScrollAreaPrimitive.Viewport data-slot="table-viewport">` để người dùng bàn phím có thể cuộn ngang/dọc mọi bảng dữ liệu theo chuẩn WCAG 2.1 AA 2.1.1.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Thêm `tabIndex={0}` vào `<ScrollAreaPrimitive.Viewport data-slot="table-viewport">` trong `gladvn/components/micro/table.tsx`.
- **Trạng thái:** `Fixed Locally (Pending Send)`

### [FB-011] `Button` (`micro/button.tsx`) — Đổi `transition-all` sang `transition-colors` để tránh lỗi WCAG `color-contrast` khi nút chuyển từ `disabled` sang enabled
- **Ngày ghi nhận:** 2026-12-05
- **File / Component:** `gladvn/components/micro/button.tsx` (`buttonVariants`)
- **Phân loại:** `UX/A11y`
- **Mức độ:** `High`
- **Màn hình / Ngữ cảnh gặp phải:** `/purchasing/orders/$po_no/receive` (nút `btn-submit-receive-po-rp` khi dữ liệu đơn mua hàng tải xong và gỡ `disabled`)
- **Mô tả & Cách tái hiện:**
  - Hiện tại: `buttonVariants` dùng `transition-all` kết hợp `disabled:opacity-60`. Khi `disabled` chuyển từ `true` sang `false` sau khi query hoàn tất, `opacity` trượt dần từ `0.6` lên `1.0` trong 150ms, khiến công cụ kiểm tra WCAG (`@axe-core/playwright`) đo màu nền bị pha nhạt (`#d78d71`, tỷ lệ `2.64:1` < `4.5:1`) trên nút đã bật.
  - Mong muốn: Dùng `transition-colors` để chỉ chuyển mượt màu/viền khi hover, còn `opacity` khôi phục tức thì về `1.0` ngay khi nút hết `disabled`.
- **Cách Vaso đã tự fix tạm / vĩnh viễn:**
  - Đổi `transition-all` thành `transition-colors` trong `buttonVariants` tại `gladvn/components/micro/button.tsx`.
- **Trạng thái:** `Fixed Locally (Pending Send)`
