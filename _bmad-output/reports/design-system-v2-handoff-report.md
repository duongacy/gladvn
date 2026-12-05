# `@gladvn` Design System v2 (Scale-First OKLCH) — Batch 4.2 Handoff Report & Consumer Migration Guide

- **Plan Reference:** [`_bmad-output/plans/design-system-v2-scale-first-refactor.md`](../plans/design-system-v2-scale-first-refactor.md)
- **Baseline:** `main` (`v0.2.72`)
- **Commit Range:** `08ac34d` → Batch 4.2 Handoff Commit (local commits only; not pushed)
- **Scope:** `src/styles/*`, 54 Micro Components (`src/components/micro/*`), 26 Macro Presets (`src/components/macro/*`), 6 Blocks (`src/components/blocks/*`), Showcase App (`app/*`), React 19 Compiler setup, and Unit Tests.

---

## 1. Executive Summary & Verification Snapshot

All 31 batches of the Design System v2 Scale-First refactoring plan—plus a post-implementation review pass fixing 8 defects across 20 files, `ComboboxPreset` client-side vs. async search refinement, and `TablePreset` test `act(...)` cleanup—are complete.

| Gate / Check | Result | Evidence |
|---|---|---|
| Legacy v1 semantic tokens (`bg-background`, `text-foreground`, `border-border`, `sidebar-*`, `chart-[1-5]`, etc.) | **0 hits** | Static grep across `src/**` & `app/**` |
| `ring-offset-*` usage | **0 hits** | Static grep across `src/**` & `app/**` |
| 3-Layer boundary violations (`micro` importing `macro`/`blocks`) | **0 hits** | Static grep across `src/components/micro/**` |
| Self-contained border/divide/ring colors & explicit `dark:` | **100% audited** | Zero `@layer base` global border reset in `src/styles/gladvn.css` |
| Unused `@radix-ui/react-dialog` dependency | **Removed** | Removed from `drawer.tsx`, `package.json`, `pnpm-lock.yaml` |
| React 19 Compiler (`babel-plugin-react-compiler`) | **0 CompileErrors / bailouts** | Active in `vite.config.ts` & `vite.config.app.ts` |
| TypeScript (`pnpm typecheck`) | **PASS (0 errors)** | Verified on clean committed state |
| Linter (`pnpm lint` / `oxlint`) | **PASS (0 errors)** | Verified on clean committed state |
| Unit Tests (`pnpm test` / `vitest run`) | **PASS (46 files / 244 tests)** | Verified including `table-preset.test.tsx` (0 `act(...)` warnings) & `combobox-preset.test.tsx` (12/12 pass) |
| App Build (`pnpm build:app`) & Library Build (`vite build`) | **PASS** | Verified with React Compiler & `vite-plugin-dts` |

---

## 2. 100% Component Audit Table

### 2.1 Micro Components (54 / 54 Audited)

All 54 files in `src/components/micro/` uphold the Dumb Micro Contract (`0` macro/block/router/query/schema imports, `0` legacy semantic tokens, `0` `ring-offset-*`, `0` hardcoded root `w-full`, explicit Light + `dark:` scale classes where styled).

| # | File (`src/components/micro/`) | Batch | Explicit `dark:` & Borders | Legacy / `ring-offset` | Key v2 Changes & Targeted Fixes |
|---:|---|---:|---|---|---|
| 1 | `accordion.tsx` | 1.7 | Explicit Light + `dark:` | 0 / 0 | Scale-First tokens, explicit `border-neutral-200 dark:border-neutral-800`, single focus ring |
| 2 | `alert.tsx` | 1.6, Review | Explicit Light + `dark:` | 0 / 0 | Fixed `useRender({ ref })` compiler error, added `@container/alert`, grid icon-to-first-line alignment, soft tint borders across all 7 colors incl. `tertiary` |
| 3 | `aspect-ratio.tsx` | 1.2 | Layout-only (uncolored) | 0 / 0 | Audited clean; pure geometry wrapper |
| 4 | `avatar.tsx` | 1.7 | Explicit Light + `dark:` | 0 / 0 | Scale-First fallback/ring tokens, explicit `ring-neutral-200 dark:ring-neutral-800` |
| 5 | `badge.tsx` | 1.1 | Explicit Light + `dark:` | 0 / 0 | Fixed `useRender({ ref })` compiler error; 8×11 scale variants (`solid`, `soft`, `outline`) across all colors incl. `tertiary`, flat (0 shadow) |
| 6 | `breadcrumb.tsx` | 1.5 | Explicit Light + `dark:` | 0 / 0 | Fixed `useRender({ ref })` compiler error; Scale-First text/hover colors |
| 7 | `button.tsx` | 1.1 | Explicit Light + `dark:` | 0 / 0 | **FB-011:** `transition-all` → `transition-colors` (instant opacity recovery on enable); flat surface (no `shadow-2xs`), single focus ring, WCAG AA contrast across all 7 colors incl. `tertiary` |
| 8 | `calendar.tsx` | 1.11 | Explicit Light + `dark:` | 0 / 0 | Scale-First day/selected/range/today tokens, explicit `dark:` states |
| 9 | `card.tsx` | 1.2, Review | Explicit Light + `dark:` | 0 / 0 | Flat surface (`0` shadow), explicit `ring-1 ring-neutral-200 dark:ring-neutral-800`, `:where()` contextual sizing; `CardContent` / `CardFooter` drop top padding only when preceded by `CardHeader` / `CardContent` |
| 10 | `carousel.tsx` | 1.11 | Explicit Light + `dark:` | 0 / 0 | Scale-First controls & borders, explicit `dark:` states |
| 11 | `chart.tsx` | 1.11 | Explicit Light + `dark:` | 0 / 0 | Removed `--chart-1..5` legacy dependency; Scale-First tooltip overlay (`shadow-lg`, explicit `dark:` ring) |
| 12 | `checkbox.tsx` | 1.4 | Explicit Light + `dark:` | 0 / 0 | Removed static `shadow-2xs`, single focus ring, explicit checked/invalid/disabled Light + `dark:` borders |
| 13 | `collapsible.tsx` | 1.2 | Structural (uncolored) | 0 / 0 | Audited clean; pure headless wrapper |
| 14 | `combobox.tsx` | 1.10, Review | Explicit Light + `dark:` | 0 / 0 | **FB-007:** Default overridable `aria-label` on `ComboboxDropdownIcon` (`"Toggle options"`) & `ComboboxClear` (`"Clear selection"`); `:where()` contextual sizing on `ComboboxChip`; floating popup `min-w-(--anchor-width) max-w-[calc(100vw-2rem)]` |
| 15 | `command.tsx` | 1.10, Review | Explicit Light + `dark:` | 0 / 0 | Scale-First overlay/item/separator colors, `:where()` contextual sizing on `CommandItem` / `CommandInput` |
| 16 | `confirm.tsx` | 1.8, Review | Explicit Light + `dark:` | 0 / 0 | Mobile-safe `w-[calc(100%-2rem)] max-w-[calc(100%-2rem)]`, `*:min-w-0`, backdrop `bg-neutral-950/35 dark:bg-black/60 backdrop-blur-xs`, `max-h-[calc(100dvh-2rem)]` scroll safety |
| 17 | `context-menu.tsx` | 1.9 | Explicit Light + `dark:` | 0 / 0 | Scale-First floating menu surface, highlight, separator, and destructive item states |
| 18 | `dialog.tsx` | 1.8 | Explicit Light + `dark:` | 0 / 0 | Mobile-safe `w-[calc(100%-2rem)] max-w-[calc(100%-2rem)]`, `flex flex-col min-w-0 *:min-w-0`, `max-h-[calc(100dvh-2rem)]` scroll safety, explicit Light + `dark:` overlay & ring |
| 19 | `direction.tsx` | 1.2 | Context-only (unstyled) | 0 / 0 | Audited clean; pure provider |
| 20 | `drawer.tsx` | 1.8 | Explicit Light + `dark:` | 0 / 0 | Removed unused `@radix-ui/react-dialog` import; Scale-First surface, handle, and explicit borders |
| 21 | `dropdown-menu.tsx` | 1.9 | Explicit Light + `dark:` | 0 / 0 | Scale-First floating menu surface, highlight, separator, and destructive item states |
| 22 | `empty.tsx` | 1.6 | Explicit Light + `dark:` | 0 / 0 | Paired `border-dashed` with explicit `border-neutral-200 dark:border-neutral-800` |
| 23 | `field.tsx` | 1.3 | Explicit Light + `dark:` | 0 / 0 | Changed `min-w-fit` → `min-w-0` (prevents 2–3 column Grid/Flex overflow on Desktop & Mobile); preserved `sm/md/lg` vertical gaps |
| 24 | `hover-card.tsx` | 1.9 | Explicit Light + `dark:` | 0 / 0 | Scale-First floating overlay surface (`shadow-lg`, explicit Light + `dark:` ring) |
| 25 | `input.tsx` | 1.3, Review | Explicit Light + `dark:` | 0 / 0 | Flat input, single focus ring, WCAG AA placeholder contrast (`placeholder:text-neutral-500 dark:placeholder:text-neutral-400`) |
| 26 | `input-group.tsx` | 1.3, Review | Explicit Light + `dark:` | 0 / 0 | Removed excess vertical addon padding; balanced square `InputGroupButton` (`self-center rounded-md`) preventing D-clipped focus rings; WCAG AA placeholder contrast |
| 27 | `input-otp.tsx` | 1.4 | Explicit Light + `dark:` | 0 / 0 | Wrapped `[data-slot=otp]` sizing in `:where(...)` so consumers can override to `>= 44px` (`size-12`); single focus ring |
| 28 | `item.tsx` | 1.7 | Explicit Light + `dark:` | 0 / 0 | Scale-First variants, explicit `dark:` borders & hover backgrounds |
| 29 | `kbd.tsx` | 1.1 | Explicit Light + `dark:` | 0 / 0 | Scale-First subtle surface (`bg-neutral-100 dark:bg-neutral-800`) + explicit hairline border |
| 30 | `label.tsx` | 1.3 | Explicit Light + `dark:` | 0 / 0 | Scale-First `text-neutral-900 dark:text-neutral-100` & disabled opacity |
| 31 | `menubar.tsx` | 1.9 | Explicit Light + `dark:` | 0 / 0 | Scale-First bar/menu surfaces, explicit Light + `dark:` borders & active states |
| 32 | `navigation-menu.tsx` | 1.10 | Explicit Light + `dark:` | 0 / 0 | Scale-First trigger/viewport/indicator states, single focus ring |
| 33 | `pagination.tsx` | 1.5 | Explicit Light + `dark:` | 0 / 0 | Scale-First active/hover/disabled states, explicit borders |
| 34 | `popover.tsx` | 1.9 | Explicit Light + `dark:` | 0 / 0 | Scale-First floating overlay (`shadow-lg`, explicit Light + `dark:` ring) |
| 35 | `progress.tsx` | 1.6 | Explicit Light + `dark:` | 0 / 0 | Scale-First track (`bg-neutral-100 dark:bg-neutral-800`) & color indicators |
| 36 | `radio-group.tsx` | 1.4 | Explicit Light + `dark:` | 0 / 0 | Flat radio control, single focus ring, explicit Light + `dark:` borders |
| 37 | `resizable.tsx` | 1.11 | Explicit Light + `dark:` | 0 / 0 | Scale-First handle & divider colors, single focus ring |
| 38 | `scroll-area.tsx` | 1.7 | Explicit Light + `dark:` | 0 / 0 | **FB-010:** Added `tabIndex={0}` on `ScrollAreaPrimitive.Viewport` (WCAG 2.1.1 `scrollable-region-focusable`); Scale-First thumb colors |
| 39 | `select.tsx` | 1.10, Review | Explicit Light + `dark:` | 0 / 0 | `SelectContent` `min-w-(--anchor-width) max-w-[calc(100vw-2rem)]`, `min-w-0 truncate` on trigger/value, removed static `shadow-2xs`, WCAG AA placeholder contrast |
| 40 | `separator.tsx` | 1.1 | Explicit Light + `dark:` | 0 / 0 | Explicit `bg-neutral-200 dark:bg-neutral-800` |
| 41 | `sheet.tsx` | 1.8 | Explicit Light + `dark:` | 0 / 0 | Wrapped default `w-3/4` side width in `:where(...)` so consumer `w-full` works on `375px` mobile; Scale-First overlay & explicit borders |
| 42 | `sidebar.tsx` | 1.11 | Explicit Light + `dark:` | 0 / 0 | Removed all 8 `--sidebar-*` legacy tokens; explicit `neutral-*` / `primary-*` Light + `dark:` surfaces, borders, and active states |
| 43 | `skeleton.tsx` | 1.6 | Explicit Light + `dark:` | 0 / 0 | Explicit `bg-neutral-100 dark:bg-neutral-800` |
| 44 | `slider.tsx` | 1.4 | Explicit Light + `dark:` | 0 / 0 | Scale-First track/range/thumb with explicit Light + `dark:` borders & single focus ring |
| 45 | `sonner.tsx` | 1.6 | Explicit Light + `dark:` | 0 / 0 | Scale-First toast surface, borders, descriptions, and action buttons |
| 46 | `spinner.tsx` | 1.1 | Inherits `text-current` | 0 / 0 | Uses `text-current` + `motion-reduce:animate-none` + `role="status"` |
| 47 | `switch.tsx` | 1.4 | Explicit Light + `dark:` | 0 / 0 | Scale-First track/thumb, single focus ring, flat elevation |
| 48 | `table.tsx` | 1.7, Review | Explicit Light + `dark:` | 0 / 0 | **FB-001/FB-006/FB-010:** Pure native `<table>` (`border-separate border-spacing-0`, no `ScrollArea`/`ResizeObserver`), `tabIndex={0}` on `table-container`, `tbody`-isolated hover & opt-in `striped` (`:where()` specificity so hover wins), opaque dark sticky header `dark:bg-neutral-800`, `data-column="actions"` width-fit + left divider |
| 49 | `tabs.tsx` | 1.5 | Explicit Light + `dark:` | 0 / 0 | **FB-003/FB-011:** Concentric radius (`h-8 rounded-lg p-1` + `rounded-sm`), fixed `font-medium` (zero weight shift), flat active ring (`0` shadow), `transition-colors`, unified single focus ring |
| 50 | `textarea.tsx` | 1.3, Review | Explicit Light + `dark:` | 0 / 0 | Flat surface, single focus ring, WCAG AA placeholder contrast (`placeholder:text-neutral-500 dark:placeholder:text-neutral-400`) |
| 51 | `theme-provider.tsx` | 1.2 | Theme scope wrapper | 0 / 0 | Audited clean; applies `.dark` class cleanly for scoped portals |
| 52 | `toggle.tsx` | 1.5 | Explicit Light + `dark:` | 0 / 0 | Scale-First default/outline/pressed states, fixed `font-medium`, single focus ring |
| 53 | `toggle-group.tsx` | 1.5 | Delegates to `toggle.tsx` | 0 / 0 | Reuses `toggleVariants` (explicit Light + `dark:` borders) with clean joined-border overrides |
| 54 | `tooltip.tsx` | 1.8 | Explicit Light + `dark:` | 0 / 0 | Scale-First floating tooltip surface (`shadow-md`, explicit Light + `dark:` ring) |

---

### 2.2 Macro Presets (26 / 26 Audited — 24 Existing + 2 New)

All 26 files in `src/components/macro/` compose exclusively from `src/components/micro/*` (plus `@base-ui/react/scroll-area` inside `table-preset.tsx` per plan Section III.10 & FB-006), with `0` legacy tokens, `0` `ring-offset-*`, and `0` hardcoded root `w-full`.

| # | File (`src/components/macro/`) | Batch | Status | Legacy / `ring-offset` | Key v2 Upgrades & API Additions |
|---:|---|---:|---|---|---|
| 1 | `accordion-preset.tsx` | 2.1 | Migrated | 0 / 0 | Explicit `dark:` border/divider utilities |
| 2 | `alert-preset.tsx` | 2.1 | Migrated | 0 / 0 | Composes v2 `Alert` with all 7 colors incl. `tertiary` |
| 3 | `avatar-preset.tsx` | 2.1 | Migrated | 0 / 0 | Explicit Light + `dark:` status indicator ring colors |
| 4 | `breadcrumb-preset.tsx` | 2.1 | Audited | 0 / 0 | Pure composition over v2 `Breadcrumb` |
| 5 | `card-preset.tsx` | 2.1 | Audited | 0 / 0 | Pure composition over v2 flat `Card` |
| 6 | `carousel-preset.tsx` | 2.6 | Migrated | 0 / 0 | Scale-First layout & controls composition |
| 7 | `checkbox-preset.tsx` | 2.3 | Migrated | 0 / 0 | Scale-First description/error tokens |
| 8 | `combobox-preset.tsx` | 2.4, Review, 4.2 | Upgraded | 0 / 0 | **FB-007/FB-009:** Retains native Base UI `ComboboxChips`/`ComboboxChip` (no `nested-interactive`); aligns `items` to string values for Base UI equality/index stability; forwards `size` to `<Combobox>`; discriminates `defaultValue` (`string \| null` vs `string[]`); adds `triggerAriaLabel`, `clearAriaLabel`, `inputAriaLabel`, `loadingPlaceholder`, `name`, `onBlur`, `data-testid`, `ref`, `filter`; prevents leaking raw async UUIDs; defaults to client-side filtering when uncontrolled and `filter={null}` when `inputValue`/`onInputValueChange` is supplied |
| 9 | `command-preset.tsx` | 2.5 | Migrated | 0 / 0 | Scale-First dialog/command overlay tokens & explicit `dark:` borders |
| 10 | `confirm-preset.tsx` | 2.5 | Upgraded | 0 / 0 | Forwards `ref`, `data-testid` (with `-yes`/`-no` button testids), `type="button"` on footer buttons |
| 11 | `date-picker.tsx` | 2.4, Review | Refactored | 0 / 0 | Replaced `useEffect` sync with `handleOpenChange`; added `type="button"` on footer buttons (prevents accidental `<form>` submit); added `locale`, `labels`, `ref`, `name`, `onBlur`, `data-testid`; WCAG AA placeholder contrast |
| 12 | `dialog-preset.tsx` | 2.5 | Migrated | 0 / 0 | Mobile-safe scrollable layout, Scale-First borders & explicit `dark:` |
| 13 | `empty-preset.tsx` | 2.5 | Upgraded | 0 / 0 | **FB-005:** Widened `title` from `string` → `React.ReactNode`; forwards `ref` & `data-testid`; replaces `TableEmptyPreset` |
| 14 | `field-preset.tsx` | 2.2 | Audited | 0 / 0 | Inherits `min-w-0` grid-safe `Field` |
| 15 | `input-otp-preset.tsx` | 2.2 | Refactored | 0 / 0 | Hoisted default JSX outside component (React 19 Compiler clean) |
| 16 | `input-preset.tsx` | 2.2 | Migrated | 0 / 0 | Scale-First adornment/border tokens |
| 17 | `pagination-preset.tsx` | 2.6 | Migrated | 0 / 0 | Scale-First button/summary tokens |
| 18 | `password-input-preset.tsx` | 2.2 | **NEW** | 0 / 0 | Password field with show/hide toggle (`type="button"`, `aria-pressed`), `forwardRef`, `toggleTestId`, `showPasswordAriaLabel`, `hidePasswordAriaLabel`, `defaultVisible`, adornments; exported in `macro/index.ts`, `preset.ts`, `index.ts` |
| 19 | `progress-preset.tsx` | 2.3 | Audited | 0 / 0 | Pure composition over v2 `Progress` |
| 20 | `radio-group-preset.tsx` | 2.3 | Migrated | 0 / 0 | Scale-First option card/label tokens with explicit `dark:` |
| 21 | `select-preset.tsx` | 2.4 | Upgraded | 0 / 0 | Added `prefix` / `leadingIcon` trigger slot; forwards `ref`, `name`, `onBlur`, `data-testid` |
| 22 | `slider-preset.tsx` | 2.3 | Audited | 0 / 0 | Pure composition over v2 `Slider` |
| 23 | `switch-preset.tsx` | 2.3 | Audited | 0 / 0 | Pure composition over v2 `Switch` |
| 24 | `table-preset.tsx` | 2.5 | **NEW** | 0 / 0 | **FB-002/FB-004/FB-005/FB-006/FB-008/FB-010:** Unified data table container & single-table Page Shell (`title`, `description`, `action`, `titleAs`, `tabs`, `banner`, `filter`, `isFetching`, `fetchingAriaLabel`, `head`, `children`, `empty`, `pagination`, `striped`); overlay `ScrollArea` (`tabIndex={0}`) + sticky `<thead>` + `ResizeObserver` (`--table-header-h`); strips nested `EmptyPreset` border; exported in `macro/index.ts`, `preset.ts`, `index.ts` |
| 25 | `tabs-preset.tsx` | 2.6 | Migrated | 0 / 0 | Inherits concentric `h-8` v2 `Tabs` with zero weight shift |
| 26 | `textarea-preset.tsx` | 2.2 | Audited | 0 / 0 | Pure composition over v2 `Textarea` + `FieldPreset` |

---

## 3. File-by-File Summary

### 3.1 Tooling, Rules & Styles (Phase 0 & Batch 4.1)
- `.agents/AGENTS.md`: Unlocked Rules 26 & 28 for v2 Scale-First refactor and documented Scale-First + explicit border color laws.
- `package.json`, `pnpm-lock.yaml`: Added `babel-plugin-react-compiler`; removed unused `@radix-ui/react-dialog`.
- `vite.config.ts`, `vite.config.app.ts`: Configured `babel-plugin-react-compiler` via `@rolldown/plugin-babel` + `reactCompilerPreset()`.
- `tsconfig.build.json`: Updated to emit clean library `.d.ts` declarations (`vite-plugin-dts`).
- `src/styles/tokens.css`: Rebuilt into a single `:root` block with `--font-sans`, `--font-mono`, `--radius`, and 8×11 OKLCH color ramps (`neutral`, `secondary`, `primary`, `destructive`, `warning`, `success`, `info`, `tertiary`); removed `.light`/`.dark` blocks, `--sidebar-*`, `--chart-*`, and legacy semantic surface/foreground variables.
- `src/styles/gladvn.css`: Mapped all 8×11 scales and derived radii into `@theme inline`; retained `@custom-variant dark (&:is(.dark *));` and accordion keyframes; removed landing-page animations and global `@layer base` border reset.
- `app/index.css`: Migrated root Light and `.dark` body defaults to `var(--neutral-*)`.

### 3.2 Library Public Entrypoints
- `src/components/macro/index.ts`, `src/preset.ts`, `src/index.ts`: Exported new `PasswordInputPreset` / `PasswordInputPresetProps` and `TablePreset` / `TablePresetProps`.

### 3.3 Micro, Macro & Blocks
- `src/components/micro/*` (54 files; 50 modified, 4 structural/context files audited clean): Migrated across Batches 1.1–1.11 plus post-review fixes on `alert.tsx`, `card.tsx`, `combobox.tsx`, `command.tsx`, `confirm.tsx`, `input.tsx`, `input-group.tsx`, `select.tsx`, `table.tsx`, `textarea.tsx`.
- `src/components/macro/*` (26 files; 17 existing modified, 7 audited clean, 2 newly created: `password-input-preset.tsx` & `table-preset.tsx`): Migrated across Batches 2.1–2.6 plus post-review fixes on `combobox-preset.tsx` and `date-picker.tsx`.
- `src/components/blocks/*` (6 files: `auth-form.tsx`, `auth-recovery.tsx`, `auth-split.tsx`, `dashboard.tsx`, `pricing.tsx`, `settings.tsx`): Migrated in Batch 3.1 to Scale-First v2 classes, explicit `dark:` borders, and `PasswordInputPreset`.

### 3.4 Showcase Application (`app/*`)
- Shell & layout (Batch 3.2): `App.tsx`, `BlockViewer.tsx`, `GladvnLogo.tsx`, `code-highlighter.tsx`, `showcase.tsx`, `layout/Header.tsx`, `layout/Sidebar.tsx`.
- Overview sections (Batches 3.3–3.4): `overview.tsx`, `HeroSection.tsx`, `ArchitectureSection.tsx`, `PrinciplesSection.tsx`, `TragediesSection.tsx`, `ColorPaletteSection.tsx` (displays all 8×11 OKLCH scales), `FeatureGridSection.tsx`, `DashboardPreview.tsx`, `CodeBlock.tsx`, `FooterCTA.tsx`.
- Showcase pages & config (Batches 3.5–3.10, 4.2, Review): Migrated all showcase pages and `app/config/data.ts`, added `PasswordInputPreset` demo (`input.tsx`), `SelectPreset` `prefix` & long-option demo (`select.tsx`), `TablePreset` Page Shell demo (`table.tsx`), and cleaned leftover legacy tokens in `accordion.tsx`, `card.tsx`, `chart.tsx`, `navigation-menu.tsx`, `separator.tsx`, `sidebar.tsx`.

### 3.5 Test Suites
- `src/components/macro/password-input-preset.test.tsx` *(New)*: Show/hide toggle, `aria-pressed`, `toggleTestId`, `forwardRef`, disabled lock.
- `src/components/macro/table-preset.test.tsx` *(New + Batch 4.2 cleanup)*: Unified Page Shell slots (`titleAs`, `tabs`, `banner`, `filter`, `isFetching`, `striped`, `pagination`), `EmptyPreset` outside native `<table>` with stripped dashed border, `tabIndex={0}` on viewport, zero `act(...)` stderr warnings.
- `src/components/micro/badge.test.tsx`: Updated assertions for Scale-First v2 classes & `tertiary`.
- `test/micro/overlays-and-controls.test.tsx`: Verified v2 overlay classes & interactions.
- `test/macro/select-preset.test.tsx`: Verified `prefix`/`leadingIcon`, `ref`, `data-testid`.
- `test/macro/combobox-preset.test.tsx`: Verified a11y labels without visible label, `size` propagation, async UUID `loadingPlaceholder` + resolution in both single and multiple modes, uncontrolled client-side filtering & `emptyText`, controlled/async `filter={null}` default, explicit custom `filter` & `filter={null}`, keyboard `ArrowDown`+`Enter` selection, multiple-mode chip add/remove & `string[]` `defaultValue`, and reopening after selection.
- `test/macro/navigation-and-picker-presets.test.tsx`: Verified `DatePicker` footer `type="button"` does not trigger `<form>` submit, plus `locale` & `labels`.

---

## 4. Consumer Migration Guide (v1 → v2)

### 4.1 Token Architecture Migration (`tokens.css` & `gladvn.css`)

Design System v2 removes implicit `.light`/`.dark` semantic variable overrides and adopts **8 perceptual 11-stop (`50..950`) OKLCH scales** in a single `:root` block: `neutral`, `secondary`, `primary`, `destructive`, `warning`, `success`, `info`, and `tertiary`.

**Brand Customization:** Override the `--primary-50`..`--primary-950` scale (or any other scale) in your consumer CSS **before** importing `@gladvn/styles/gladvn.css`. Anchor step `600` to pass WCAG AA `>= 4.5:1` with white text.

**Deleted v1 Tokens → v2 Scale Equivalents:**

| Removed v1 Class / Token | Scale-First v2 Replacement |
|---|---|
| `bg-background` | `bg-neutral-50 dark:bg-neutral-950` (page canvas) or `bg-white dark:bg-neutral-900` (surface) |
| `bg-card`, `bg-popover` | `bg-white dark:bg-neutral-900` |
| `bg-muted`, `bg-accent` | `bg-neutral-100 dark:bg-neutral-800` (subtle track/hover) |
| `text-foreground`, `text-card-foreground`, `text-popover-foreground` | `text-neutral-900 dark:text-neutral-100` |
| `text-muted-foreground` | `text-neutral-500 dark:text-neutral-400` |
| `border-border`, `border-input` | `border-neutral-200 dark:border-neutral-800` (hover: `hover:border-neutral-300 dark:hover:border-neutral-700`) |
| `divide-border` | `divide-neutral-200 dark:divide-neutral-800` |
| `ring-ring` + `ring-offset-background` | Single focus ring: `focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25` |
| `bg-sidebar*`, `text-sidebar*`, `border-sidebar*` | Explicit `neutral-*` / `primary-*` scale classes |
| `var(--chart-1)`..`var(--chart-5)` | Explicit `var(--primary-600)`, `var(--info-500)`, `var(--success-500)`, `var(--warning-500)`, `var(--tertiary-500)` |

### 4.2 Explicit `dark:` & Self-Contained Border Law

`src/styles/gladvn.css` **no longer injects** `@layer base { *, ::after, ::before { border-color: ... } }`.

- Every consumer element using `border`, `border-t/r/b/l/x/y`, `divide-x/y`, `ring`, or `outline` **must** declare explicit Light and `dark:` color classes (or `border-transparent`), e.g. `border border-neutral-200 dark:border-neutral-800`.
- Static cards and inputs are flat (`0` drop-shadow); reserve shadows for floating overlays (`Dialog`, `Popover`, `DropdownMenu`, `SelectContent`, `Sheet`, `Tooltip`).
- Components never hardcode root `w-full`; pass `w-full` or use parent Auto Layout (`flex flex-col`, `grid`, `flex-1 min-w-0`) at the call site.

### 4.3 `TablePreset` — Unified Data Table & Single-Table Page Shell

`TablePreset` (`@gladvn/components/macro/table-preset` or `@gladvn/preset`) replaces any separate `ListingTemplate` shell for single-table screens and provides sticky `<thead>` + overlay scrollbar offset (`--table-header-h`) while keeping `micro/table.tsx` as a pure native `<table>`.

```tsx
import { TablePreset, EmptyPreset, PaginationPreset } from "@gladvn/preset";
import { TableHeader, TableBody, TableRow, TableHead, TableCell } from "@gladvn/components/micro/table";

<TablePreset
  className="flex-1 min-h-0"
  title="Orders"
  titleAs="h1" // default "h2"
  description="Track and fulfill incoming orders."
  action={<Button>New order</Button>}
  tabs={<TabsPreset ... />}
  banner={hasAlert ? <AlertPreset ... /> : undefined}
  filter={<div className="flex flex-wrap gap-2">...</div>}
  isFetching={query.isFetching}
  striped
  head={
    <TableHeader>
      <TableRow>
        <TableHead>Code</TableHead>
        <TableHead data-column="actions">Actions</TableHead>
      </TableRow>
    </TableHeader>
  }
  empty={
    rows.length === 0 ? (
      <EmptyPreset title="No orders found" description="Try adjusting your filters." />
    ) : undefined
  }
  pagination={<PaginationPreset ... />}
>
  <TableBody>
    {rows.map((row) => (
      <TableRow key={row.id}>
        <TableCell>{row.code}</TableCell>
        <TableCell data-column="actions">...</TableCell>
      </TableRow>
    ))}
  </TableBody>
</TablePreset>
```

**Notes:**
- Always pass `<TableHeader>` to `head` and `<TableBody>` to `children`.
- `data-column="actions"` on `TableHead`/`TableCell` shrinks the column to content width (`w-px whitespace-nowrap text-right`) with an explicit left hairline divider (effective on `table-auto` layouts).
- `empty` renders outside `<table>` and automatically strips `EmptyPreset`'s dashed border (`*:data-[slot=empty]:border-0`).

### 4.4 `PasswordInputPreset`

Replaces manual `InputGroup` + visibility state boilerplate in auth/settings forms:

```tsx
import { PasswordInputPreset } from "@gladvn/preset";

<PasswordInputPreset
  ref={field.ref}
  name="password"
  label="Password"
  placeholder="Enter password"
  toggleTestId="btn-toggle-password"
  showPasswordAriaLabel="Show password"
  hidePasswordAriaLabel="Hide password"
  errorMessage={errors.password?.message}
/>
```

### 4.5 `EmptyPreset` (Replaces `TableEmptyPreset`)

- `title` now accepts `React.ReactNode` (widened from `string`).
- Forwards `ref` and `data-testid` directly to the root `Empty` element.
- Migrate any `<TableEmptyPreset colSpan={...} />` usage to `<EmptyPreset data-testid="empty-state" ... />` passed to `TablePreset`'s `empty` prop.

### 4.6 `ComboboxPreset`

- **WCAG 2.1 AA Labels:** Provides overridable `triggerAriaLabel` (defaults to `Toggle ${label}` or `"Toggle options"`), `clearAriaLabel` (defaults to `"Clear selection"`), and `inputAriaLabel` (falls back to `placeholder` when `label` is omitted).
- **Async ID/UUID Safety:** When `value` is not yet present in `options`, renders `loadingPlaceholder` (default `"Loading..."`) instead of leaking a raw UUID string in the input or chip, and automatically resolves to the option's `label` once `options` load.
- **Client-Side vs. Async Filtering (`filter` prop):**
  - **Uncontrolled (`inputValue` and `onInputValueChange` omitted):** Built-in client-side label filtering is enabled automatically (typing narrows options; reopening after selection still shows all options).
  - **Controlled / Async (`inputValue` or `onInputValueChange` provided):** Defaults to `filter={null}` so server-filtered options (e.g., matched by SKU/phone) are not hidden client-side.
  - **Explicit override:** Pass `filter={null}` or `filter={(option, query) => boolean}` to override either default.

### 4.7 Additional Preset DX Upgrades
- **`SelectPreset`:** Added `prefix` / `leadingIcon` inside the trigger; forwards `ref`, `name`, `onBlur`, `data-testid`; popup uses `min-w-(--anchor-width) max-w-[calc(100vw-2rem)]`.
- **`DatePicker`:** Footer buttons carry `type="button"` (safe inside `<form>`); supports `locale`, `labels` (`placeholderSingle`, `placeholderRange`, `cancel`, `confirm`), `ref`, `name`, `onBlur`, `data-testid`.
- **`ConfirmPreset`:** Forwards `ref`, `data-testid` (confirm/cancel buttons expose `${dataTestId}-yes` and `${dataTestId}-no`), `type="button"` on actions.

---

## 5. `GLADVN-FEEDBACK.md` (`FB-001`..`FB-011`) Triage & Resolution Mapping

| ID | Summary | Disposition | Implementation Location | Notes / v2 Adjustments |
|---|---|---|---|---|
| **FB-001** | `Table`: isolate `thead` hover, zebra striping, `data-column="actions"` | **Adopted** | `src/components/micro/table.tsx` | Hover strictly isolated to `tbody`; opt-in `striped?: boolean` with `:where()` so hover wins; opaque `dark:bg-neutral-800` header; `data-column="actions"` with explicit Light + `dark:` left border |
| **FB-002** | `TablePreset`: pure-slot table shell with anchored pagination | **Adopted** | `src/components/macro/table-preset.tsx` | Unified `flex flex-col` shell (no forced `w-full`/`h-full`), `items-end` header, `empty` swap, anchored bottom `pagination`, full explicit `dark:` |
| **FB-003** | `ListingTemplate` tabs/banner & `Tabs` `h-8` pill + focus | **Partially Adopted (by design)** | `src/components/macro/table-preset.tsx`, `src/components/micro/tabs.tsx` | Absorbed `tabs` & `banner` into `TablePreset` (no separate `ListingTemplate`); standardized `TabsList` to `h-8` concentric `rounded-lg`/`rounded-sm` with `transition-colors`; kept unified single `focus-visible` ring (rejected underline-only focus) |
| **FB-004** | `TablePreset`: add `filter` slot between header & table | **Adopted** | `src/components/macro/table-preset.tsx` | Added `filter?: React.ReactNode` (`data-slot="table-preset-filter"`) with explicit Light + `dark:` borders & surface |
| **FB-005** | Consolidate `TableEmptyPreset` into `EmptyPreset` | **Adopted** | `src/components/macro/empty-preset.tsx`, `src/components/macro/table-preset.tsx` | Widened `EmptyPreset.title` to `React.ReactNode`; `TablePreset` strips nested dashed border via `*:data-[slot=empty]:border-0`; no `TableEmptyPreset` created |
| **FB-006** | Sticky `thead` + overlay `ScrollArea` (`--table-header-h`) | **Adopted (at Macro layer)** | `src/components/macro/table-preset.tsx`, `src/components/micro/table.tsx` | Preserved Dumb Micro boundary (`micro/table.tsx` stays pure native `<table>`); placed `@base-ui/react/scroll-area` + `ResizeObserver` (`--table-header-h`) inside `macro/table-preset.tsx` |
| **FB-007** | `ComboboxPreset` / `Combobox` WCAG `button-name` | **Adopted** | `src/components/micro/combobox.tsx`, `src/components/macro/combobox-preset.tsx` | Neutral English defaults (`"Toggle options"`, `"Clear selection"`) with `triggerAriaLabel`/`clearAriaLabel` i18n override props |
| **FB-008** | `TablePreset`: `titleAs`, `tabs`, `isFetching` | **Adopted** | `src/components/macro/table-preset.tsx` | Added `titleAs?: "h1" \| "h2"` (default `"h2"`), `tabs`, `isFetching`, and overridable `fetchingAriaLabel` (default `"Updating table data"`) |
| **FB-009** | `ComboboxPreset`: fix `nested-interactive` & `aria-input-field-name` | **Adopted** | `src/components/macro/combobox-preset.tsx` | Retained native Base UI `ComboboxChips`/`ComboboxChip`/`ComboboxChipsInput` (zero nested interactive controls) + `inputAriaLabel` fallback + `loadingPlaceholder` async UUID guard |
| **FB-010** | `Table` / `ScrollArea`: `tabIndex={0}` for keyboard scroll | **Adopted** | `src/components/micro/table.tsx`, `src/components/micro/scroll-area.tsx`, `src/components/macro/table-preset.tsx` | Added `tabIndex={0}` and single `focus-visible` ring on `table-container`, `ScrollAreaPrimitive.Viewport`, and `table-viewport` (WCAG 2.1.1 `scrollable-region-focusable`) |
| **FB-011** | `Button`: `transition-all` → `transition-colors` | **Adopted** | `src/components/micro/button.tsx` | Instant opacity restore on `disabled` → enabled transition, eliminating transient WCAG `color-contrast` axe-core failures |
