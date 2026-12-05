import * as React from "react";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PasswordInputPreset } from "./password-input-preset";

describe("PasswordInputPreset", () => {
  it("renders password input masked by default and toggles visibility", async () => {
    const user = userEvent.setup();
    render(
      <PasswordInputPreset
        label="Password"
        placeholder="Enter password"
        data-testid="input-password"
        toggleTestId="btn-toggle-password"
      />,
    );

    const input = screen.getByTestId("input-password");
    const toggleBtn = screen.getByTestId("btn-toggle-password");

    expect(input).toHaveAttribute("type", "password");
    expect(toggleBtn).toHaveAttribute("aria-label", "Show password");
    expect(toggleBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(toggleBtn);
    expect(input).toHaveAttribute("type", "text");
    expect(toggleBtn).toHaveAttribute("aria-label", "Hide password");
    expect(toggleBtn).toHaveAttribute("aria-pressed", "true");

    await user.click(toggleBtn);
    expect(input).toHaveAttribute("type", "password");
  });

  it("forwards ref, name, onBlur, and supports custom aria labels", async () => {
    const user = userEvent.setup();
    const ref = React.createRef<HTMLInputElement>();
    const onBlur = vi.fn();

    render(
      <PasswordInputPreset
        ref={ref}
        name="secret"
        label="Secret"
        onBlur={onBlur}
        showPasswordAriaLabel="Reveal secret"
        hidePasswordAriaLabel="Conceal secret"
        errorMessage="Password is required"
        data-testid="input-secret"
      />,
    );

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current).toHaveAttribute("name", "secret");
    expect(ref.current).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Password is required")).toBeInTheDocument();

    const toggleBtn = screen.getByRole("button", { name: "Reveal secret" });
    await user.click(toggleBtn);
    expect(
      screen.getByRole("button", { name: "Conceal secret" }),
    ).toBeInTheDocument();

    await user.click(screen.getByTestId("input-secret"));
    await user.tab();
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it("disables both input and toggle button when disabled", () => {
    render(
      <PasswordInputPreset
        label="Locked Password"
        disabled
        data-testid="input-locked"
        toggleTestId="btn-locked-toggle"
      />,
    );

    expect(screen.getByTestId("input-locked")).toBeDisabled();
    expect(screen.getByTestId("btn-locked-toggle")).toBeDisabled();
  });
});
