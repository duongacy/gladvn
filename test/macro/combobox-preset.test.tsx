import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ComboboxPreset } from "@/components/macro/combobox-preset";
import { ThemeProvider } from "@/components/micro/theme-provider";

const SAMPLE_OPTIONS = [
  { value: "hanoi", label: "Hanoi" },
  { value: "tokyo", label: "Tokyo" },
  { value: "seoul", label: "Seoul" },
];

describe("ComboboxPreset", () => {
  it("links label, description, and errorMessage via aria-describedby and aria-invalid", () => {
    render(
      <ComboboxPreset
        id="city-combo"
        label="City"
        description="Select destination city"
        errorMessage="City is required"
        options={SAMPLE_OPTIONS}
      />,
    );

    const input = screen.getByLabelText("City");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "city-combo-description city-combo-error",
    );
    expect(screen.getByText("Select destination city")).toBeInTheDocument();
    expect(screen.getByText("City is required")).toBeInTheDocument();
  });

  it("opens options list and triggers onValueChange in single selection mode", async () => {
    const user = userEvent.setup();
    const handleValueChange = vi.fn();

    render(
      <ComboboxPreset
        label="City"
        options={SAMPLE_OPTIONS}
        onValueChange={handleValueChange}
      />,
    );

    const input = screen.getByLabelText("City");
    await user.click(input);

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Tokyo" })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("option", { name: "Tokyo" }));
    expect(handleValueChange).toHaveBeenCalled();
  });

  it("renders selected chips in multiple mode and preserves scoped theme", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultMode="dark">
        <ComboboxPreset
          label="Cities"
          multiple
          value={["hanoi", "tokyo"]}
          options={SAMPLE_OPTIONS}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText("Hanoi")).toBeInTheDocument();
    expect(screen.getByText("Tokyo")).toBeInTheDocument();

    const input = screen.getByLabelText("Cities");
    await user.click(input);

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Seoul" })).toBeInTheDocument();
    });

    expect(
      screen.getByRole("option", { name: "Seoul" }).closest(".dark"),
    ).toBeInTheDocument();
  });

  it("provides accessible aria-labels without visible label, avoids leaking raw async UUIDs, and resolves label once options load", async () => {
    const uuid = "550e8400-e29b-41d4-a716-446655440000";
    const { rerender } = render(
      <ComboboxPreset
        data-testid="combo-async"
        placeholder="Choose user"
        loadingPlaceholder="Loading user..."
        value={uuid}
        options={[]}
      />,
    );

    const input = screen.getByTestId("combo-async") as HTMLInputElement;
    expect(input).toHaveAttribute("aria-label", "Choose user");
    expect(input).toHaveAttribute("placeholder", "Loading user...");
    expect(input.value).toBe("");
    expect(
      screen.getByRole("button", { name: "Toggle options" }),
    ).toBeInTheDocument();

    rerender(
      <ComboboxPreset
        data-testid="combo-async"
        placeholder="Choose user"
        loadingPlaceholder="Loading user..."
        value={uuid}
        options={[{ value: uuid, label: "Alice Nguyen" }]}
      />,
    );

    await waitFor(() => {
      expect(input.value).toBe("Alice Nguyen");
    });
    expect(input).toHaveAttribute("placeholder", "Choose user");
  });

  it("filters options client-side when uncontrolled and shows emptyText when no match", async () => {
    const user = userEvent.setup();

    render(
      <ComboboxPreset
        label="City"
        emptyText="No matching city."
        options={SAMPLE_OPTIONS}
      />,
    );

    const input = screen.getByLabelText("City");
    await user.click(input);
    await user.type(input, "tok");

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Tokyo" })).toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Hanoi" }),
      ).not.toBeInTheDocument();
    });

    await user.clear(input);
    await user.type(input, "zzzz");

    await waitFor(() => {
      expect(screen.getByText("No matching city.")).toBeInTheDocument();
    });
  });

  it("disables client-side filtering by default when onInputValueChange/inputValue is provided for async search", async () => {
    const user = userEvent.setup();
    const handleInputChange = vi.fn();

    render(
      <ComboboxPreset
        label="Product"
        options={[{ value: "prod-1", label: "Cordless Drill" }]}
        inputValue="SKU-999"
        onInputValueChange={handleInputChange}
      />,
    );

    const input = screen.getByLabelText("Product");
    await user.click(input);

    await waitFor(() => {
      expect(
        screen.getByRole("option", { name: "Cordless Drill" }),
      ).toBeInTheDocument();
    });
  });

  it("respects an explicit custom filter function even with controlled inputValue", async () => {
    const user = userEvent.setup();

    render(
      <ComboboxPreset
        label="City"
        options={SAMPLE_OPTIONS}
        inputValue="hanoi"
        onInputValueChange={vi.fn()}
        filter={(option, query) => option.value === query}
      />,
    );

    const input = screen.getByLabelText("City");
    await user.click(input);

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Hanoi" })).toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Tokyo" }),
      ).not.toBeInTheDocument();
    });
  });

  it("shows all options when reopening after selection in uncontrolled single mode and respects explicit filter={null}", async () => {
    const user = userEvent.setup();

    render(
      <div>
        <ComboboxPreset label="SelectedCity" options={SAMPLE_OPTIONS} />
        <ComboboxPreset
          label="UnfilteredCity"
          options={SAMPLE_OPTIONS}
          filter={null}
        />
      </div>,
    );

    const selectedInput = screen.getByLabelText("SelectedCity");
    await user.click(selectedInput);
    await user.click(await screen.findByRole("option", { name: "Tokyo" }));
    await user.click(selectedInput);

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Hanoi" })).toBeInTheDocument();
      expect(screen.getByRole("option", { name: "Tokyo" })).toBeInTheDocument();
      expect(screen.getByRole("option", { name: "Seoul" })).toBeInTheDocument();
    });

    const unfilteredInput = screen.getByLabelText("UnfilteredCity");
    await user.click(unfilteredInput);
    await user.type(unfilteredInput, "zzz");

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Hanoi" })).toBeInTheDocument();
      expect(screen.getByRole("option", { name: "Tokyo" })).toBeInTheDocument();
    });
  });
});
