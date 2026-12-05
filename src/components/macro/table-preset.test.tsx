import * as React from "react";

import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../micro/table";
import { EmptyPreset } from "./empty-preset";
import { TablePreset } from "./table-preset";

describe("TablePreset", () => {
  it("renders unified Page Shell slots: header (h1/h2), tabs, banner, filter, fetching, table, pagination", async () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <TablePreset
        ref={ref}
        data-testid="table-orders"
        title="Orders"
        titleAs="h1"
        description="Manage customer orders"
        action={<button type="button">Create order</button>}
        tabs={<div data-testid="slot-tabs">Tabs</div>}
        banner={<div data-testid="slot-banner">Notice</div>}
        filter={<div data-testid="slot-filter">Filter bar</div>}
        isFetching
        striped
        head={
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead data-column="actions">Actions</TableHead>
            </TableRow>
          </TableHeader>
        }
        pagination={<div data-testid="slot-pagination">Page 1 of 3</div>}
      >
        <TableBody>
          <TableRow>
            <TableCell>ORD-001</TableCell>
            <TableCell data-column="actions">View</TableCell>
          </TableRow>
        </TableBody>
      </TablePreset>,
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(screen.getByTestId("table-orders")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Orders" })).toBeInTheDocument();
    expect(screen.getByText("Manage customer orders")).toBeInTheDocument();
    expect(screen.getByTestId("slot-tabs")).toBeInTheDocument();
    expect(screen.getByTestId("slot-banner")).toBeInTheDocument();
    expect(screen.getByTestId("slot-filter")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Updating table data" })).toBeInTheDocument();
    expect(screen.getByText("ORD-001")).toBeInTheDocument();
    expect(screen.getByTestId("slot-pagination")).toBeInTheDocument();

    const viewport = container.querySelector("[data-slot='table-viewport']");
    expect(viewport).toHaveAttribute("tabindex", "0");
    expect(viewport).toHaveAttribute("data-striped", "");
  });

  it("defaults titleAs to h2 and renders empty state outside native table with stripped borders", async () => {
    const { container } = render(
      <TablePreset
        title="Invoices"
        head={
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
            </TableRow>
          </TableHeader>
        }
        empty={
          <EmptyPreset
            data-testid="empty-state"
            title={<span>No invoices yet</span>}
            description="Create your first invoice."
          />
        }
      >
        <TableBody>
          <TableRow>
            <TableCell>Should not render</TableCell>
          </TableRow>
        </TableBody>
      </TablePreset>,
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(screen.getByRole("heading", { level: 2, name: "Invoices" })).toBeInTheDocument();
    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.queryByText("Should not render")).not.toBeInTheDocument();

    const emptySlot = container.querySelector("[data-slot='table-preset-empty']");
    expect(emptySlot?.closest("table")).toBeNull();
    expect(emptySlot).toHaveClass("*:data-[slot=empty]:border-0");
  });
});
