import React from "react";

import { LinkIcon, SearchIcon } from "lucide-react";
import { useDevContext, useI18n } from "~app/components/dev-context";
import {
  ConfigurableShowcase,
  DocsP,
  ShowcaseDocs,
} from "~app/components/showcase";

import { InputPreset } from "@/components/macro/input-preset";
import { PasswordInputPreset } from "@/components/macro/password-input-preset";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/micro/field";
import { Input } from "@/components/micro/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/micro/input-group";

function useInputExamples() {
  const t = useI18n();
  const { size: globalSize } = useDevContext();

  return React.useMemo(
    () => [
      {
        title: t("Cơ bản", "Primitive"),
        description: t(
          "Thẻ input đơn giản không có nhãn.",
          "Simple input tag without a label.",
        ),
        microCode: `<Input size="md" placeholder="Enter email address..." className="w-full" />`,
        microPreview: (
          <Input
            size={globalSize}
            placeholder="Enter email address..."
            className="w-full"
          />
        ),
      },
      {
        title: t("Tiêu chuẩn", "Standard"),
        description: t(
          "Trường nhập văn bản hoàn chỉnh có nhãn và mô tả.",
          "Complete text input field with label and description.",
        ),
        macroCode: `<InputPreset
  size="md"
  label="Username"
  description="This will be your public display name."
  placeholder="johndoe"
  className="w-full"
/>`,
        macroPreview: (
          <InputPreset
            size={globalSize}
            label="Username"
            description="This will be your public display name."
            placeholder="johndoe"
            className="w-full"
          />
        ),
        microCode: `<Field size="md" className="w-full">
  <FieldLabel htmlFor="tf-input">Email</FieldLabel>
  <FieldDescription>
    We will never share your email.
  </FieldDescription>
  <FieldContent>
    <Input
      id="tf-input"
      size="md"
      placeholder="you@example.com"
    />
  </FieldContent>
</Field>`,
        microPreview: (
          <Field size={globalSize} className="w-full">
            <FieldLabel htmlFor="tf-input">Email</FieldLabel>
            <FieldDescription>We will never share your email.</FieldDescription>
            <FieldContent>
              <Input
                id="tf-input"
                size={globalSize}
                placeholder="you@example.com"
              />
            </FieldContent>
          </Field>
        ),
      },
      {
        title: t("Lỗi xác thực", "Validation Error"),
        description: t(
          "Hiển thị thông báo lỗi và viền đỏ báo hiệu khi có lỗi.",
          "Display error message and red border on error.",
        ),
        macroCode: `<InputPreset
  size="md"
  label="Password"
  type="password"
  placeholder="Enter password..."
  errorMessage="Password must contain at least 8 characters."
  className="w-full"
/>`,
        macroPreview: (
          <InputPreset
            size={globalSize}
            label="Password"
            type="password"
            placeholder="Enter password..."
            errorMessage="Password must contain at least 8 characters."
            className="w-full"
          />
        ),
        microCode: `<Field size="md" className="w-full">
  <FieldLabel htmlFor="tf-error">Username</FieldLabel>
  <FieldContent>
    <Input
      id="tf-error"
      size="md"
      defaultValue="admin!@#"
      aria-invalid="true"
    />
  </FieldContent>
  <FieldError>
    Username cannot contain special characters.
  </FieldError>
</Field>`,
        microPreview: (
          <Field size={globalSize} className="w-full">
            <FieldLabel htmlFor="tf-error">Username</FieldLabel>
            <FieldContent>
              <Input
                id="tf-error"
                size={globalSize}
                defaultValue="admin!@#"
                aria-invalid="true"
              />
            </FieldContent>
            <FieldError>Username cannot contain special characters.</FieldError>
          </Field>
        ),
      },
      {
        title: t("Với Tiền tố / Hậu tố", "With Adornments"),
        description: t(
          "Hỗ trợ các thành phần gắn thêm vào đầu hoặc cuối ô nhập liệu.",
          "Supports components attached to the beginning or end of the input.",
        ),
        macroCode: `<InputPreset
  size="md"
  label="Website URL"
  type="url"
  placeholder="example"
  startAdornment="https://"
  endAdornment=".com"
  className="w-full"
/>`,
        macroPreview: (
          <InputPreset
            size={globalSize}
            label="Website URL"
            type="url"
            placeholder="example"
            startAdornment="https://"
            endAdornment=".com"
            className="w-full"
          />
        ),
        microCode: `<Field size="md" className="w-full">
  <FieldLabel htmlFor="tf-group">Profile Page</FieldLabel>
  <FieldContent>
    <InputGroup size="md">
      <InputGroupAddon>
        <LinkIcon className="size-4 text-neutral-500 dark:text-neutral-400" />
      </InputGroupAddon>
      <InputGroupAddon>
        <InputGroupText>github.com/</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput id="tf-group" placeholder="username" />
    </InputGroup>
  </FieldContent>
</Field>`,
        microPreview: (
          <Field size={globalSize} className="w-full">
            <FieldLabel htmlFor="tf-group">Profile Page</FieldLabel>
            <FieldContent>
              <InputGroup size={globalSize}>
                <InputGroupAddon>
                  <LinkIcon className="size-4 text-neutral-500 dark:text-neutral-400" />
                </InputGroupAddon>
                <InputGroupAddon>
                  <InputGroupText>github.com/</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="tf-group" placeholder="username" />
              </InputGroup>
            </FieldContent>
          </Field>
        ),
      },
      {
        title: t("Thực tế sử dụng", "Real-world Snippets"),
        description: t(
          "Tuỳ biến Label với ReactNode để tạo các nhãn phức tạp.",
          "Customize Label with ReactNode to create complex labels.",
        ),
        macroCode: `<div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
  <InputPreset
    label={
      <span className="flex items-center gap-2">
        API Key <span className="rounded bg-destructive-100 dark:bg-destructive-950/60 px-1.5 py-0.5 text-xs font-semibold text-destructive-700 dark:text-destructive-300 uppercase">Secure</span>
      </span>
    }
    type="password"
    description="Never share this key with anyone."
    defaultValue="sk_test_1234567890abcdef"
    className="w-full"
  />

  <InputPreset
    label="Quick Search"
    placeholder="Type keyword..."
    startAdornment={<SearchIcon className="size-4" />}
    endAdornment={
      <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 px-1.5 font-mono text-xs font-medium text-neutral-500 dark:text-neutral-400">
        <span className="text-xs">⌘</span>K
      </kbd>
    }
    className="w-full"
  />
</div>`,
        macroPreview: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <InputPreset
              size={globalSize}
              label={
                <span className="flex items-center gap-2">
                  API Key{" "}
                  <span className="rounded bg-destructive-100 dark:bg-destructive-950/60 px-1.5 py-0.5 text-xs font-semibold text-destructive-700 dark:text-destructive-300 uppercase">
                    Secure
                  </span>
                </span>
              }
              type="password"
              description="Never share this key with anyone."
              defaultValue="sk_test_1234567890abcdef"
              className="w-full"
            />

            <InputPreset
              size={globalSize}
              label="Quick Search"
              placeholder="Type keyword..."
              startAdornment={<SearchIcon className="size-4" />}
              endAdornment={
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 px-1.5 font-mono text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <span className="text-xs">⌘</span>K
                </kbd>
              }
              className="w-full"
            />
          </div>
        ),
      },
      {
        title: t("Mật khẩu (PasswordInputPreset)", "Password (PasswordInputPreset)"),
        description: t(
          "Ô nhập mật khẩu tích hợp nút ẩn/hiện chuẩn a11y và hỗ trợ forwardRef/data-testid.",
          "Password input with built-in accessible show/hide toggle, forwardRef, and data-testid.",
        ),
        macroCode: `<PasswordInputPreset
  size="md"
  label="Password"
  description="Use at least 8 characters."
  placeholder="Enter your password..."
  toggleTestId="btn-toggle-password"
  className="w-full"
/>`,
        macroPreview: (
          <PasswordInputPreset
            size={globalSize}
            label="Password"
            description="Use at least 8 characters."
            placeholder="Enter your password..."
            toggleTestId="btn-toggle-password"
            className="w-full"
          />
        ),
      },
      {
        title: t("Input Kiểu Tệp", "File Input"),
        description: t(
          "Input có hỗ trợ style gốc cho type file.",
          "Input supports native styling for type file.",
        ),
        microCode: `<Input size="md" type="file" className="w-full pt-0.5" />`,
        microPreview: (
          <Input size={globalSize} type="file" className="w-full pt-0.5" />
        ),
      },
      {
        title: t("Khóa", "Disabled"),
        description: t(
          "Trạng thái không thể tương tác.",
          "State that cannot be interacted with.",
        ),
        macroCode: `<InputPreset
  size="md"
  label="Project Name"
  description="Project name cannot be changed after creation."
  defaultValue="my-awesome-project"
  disabled
  className="w-full"
/>`,
        macroPreview: (
          <InputPreset
            size={globalSize}
            label="Project Name"
            description="Project name cannot be changed after creation."
            defaultValue="my-awesome-project"
            disabled
            className="w-full"
          />
        ),
        microCode: `<Input size="md" disabled defaultValue="Read-only" className="w-full" />`,
        microPreview: (
          <Input
            size={globalSize}
            disabled
            defaultValue="Read-only"
            className="w-full"
          />
        ),
      },
    ],
    [t, globalSize],
  );
}

export default function InputShowcase() {
  const t = useI18n();
  const examples = useInputExamples();

  return (
    <ConfigurableShowcase
      title="Input"
      description={t(
        "Trường nhập văn bản cho phép người dùng điền dữ liệu.",
        "Text input field that allows users to enter data.",
      )}
      guideline={
        <ShowcaseDocs>
          <DocsP>
            {t(
              "Sử dụng Input cho các dữ liệu văn bản ngắn như tên, email, mật khẩu.",
              "Use Input for short text data like name, email, password.",
            )}
          </DocsP>
        </ShowcaseDocs>
      }
      examples={examples}
    />
  );
}
