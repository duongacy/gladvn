import React, { useCallback, useState } from "react";

import { useI18n } from "~app/components/dev-context";
import {
  ConfigurableShowcase,
  DocsH3,
  DocsP,
  ShowcaseDocs,
} from "~app/components/showcase";

import { PlusIcon, SearchIcon } from "lucide-react";
import { EmptyPreset } from "@/components/macro/empty-preset";
import { PaginationPreset } from "@/components/macro/pagination-preset";
import { TablePreset } from "@/components/macro/table-preset";
import { Badge } from "@/components/micro/badge";
import { Button } from "@/components/micro/button";
import { Input } from "@/components/micro/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/micro/tabs";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/micro/table";

type SortDirection = "asc" | "desc" | "none";

const DUMMY_DATA = [
  { id: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { id: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  {
    id: "INV003",
    status: "Unpaid",
    method: "Bank Transfer",
    amount: "$350.00",
  },
];

function useTableExamples() {
  const t = useI18n();
  const [invoiceSort, setInvoiceSort] = useState<SortDirection>("asc");
  const [statusTab, setStatusTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const handleInvoiceSort = useCallback((dir: SortDirection) => {
    setInvoiceSort(dir);
  }, []);

  const handleStatusTabChange = useCallback((next: string) => {
    setStatusTab(next);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
      setPage(1);
    },
    [],
  );

  const sortedData = [...DUMMY_DATA].sort((a, b) => {
    if (invoiceSort === "none") return 0;
    const compare = a.id.localeCompare(b.id);
    return invoiceSort === "asc" ? compare : -compare;
  });

  const filteredData = sortedData.filter((item) => {
    const matchesTab =
      statusTab === "all" || item.status.toLowerCase() === statusTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.method.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case "Paid":
        return <Badge variant="soft" color="success">Paid</Badge>;
      case "Pending":
        return <Badge variant="soft" color="warning">Pending</Badge>;
      default:
        return <Badge variant="soft" color="destructive">Unpaid</Badge>;
    }
  };

  return React.useMemo(
    () => [
      {
        title: t("TablePreset — Khung trang chuẩn", "TablePreset — Unified Page Shell"),
        description: t(
          "Khung bảng dữ liệu hoàn chỉnh gồm tiêu đề, tabs, thanh lọc, sticky header, overlay ScrollArea và phân trang cố định đáy.",
          "Unified data table Page Shell with header, tabs, filter toolbar, sticky header, overlay ScrollArea, and anchored pagination.",
        ),
        macroCode: `<TablePreset
  className="w-full h-[26rem]"
  title="Invoices"
  description="Manage recent billing statements and payment status."
  action={
    <Button size="sm">
      <PlusIcon aria-hidden="true" />
      New Invoice
    </Button>
  }
  tabs={
    <Tabs value={statusTab} onValueChange={handleStatusTabChange}>
      <TabsList variant="line">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="paid">Paid</TabsTrigger>
        <TabsTrigger value="pending">Pending</TabsTrigger>
      </TabsList>
    </Tabs>
  }
  filter={
    <div className="flex items-center gap-2">
      <Input
        size="sm"
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Filter invoice or method..."
        className="max-w-xs"
      />
    </div>
  }
  head={
    <TableHeader>
      <TableRow>
        <TableHead className="w-28">Invoice</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Method</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
  }
  empty={
    filteredData.length === 0 ? (
      <EmptyPreset
        icon={<SearchIcon className="size-4 text-neutral-500 dark:text-neutral-400" />}
        title="No matching invoices"
        description="Try adjusting your tab or search filter."
      />
    ) : undefined
  }
  pagination={
    <PaginationPreset
      currentPage={page}
      totalPages={3}
      onPageChange={setPage}
      size="sm"
    />
  }
>
  <TableBody>
    {filteredData.map((item) => (
      <TableRow key={item.id}>
        <TableCell className="font-medium">{item.id}</TableCell>
        <TableCell>{renderStatusBadge(item.status)}</TableCell>
        <TableCell>{item.method}</TableCell>
        <TableCell className="text-right font-mono tabular-nums">
          {item.amount}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</TablePreset>`,
        macroPreview: (
          <TablePreset
            className="w-full h-[26rem]"
            title="Invoices"
            description="Manage recent billing statements and payment status."
            action={
              <Button size="sm">
                <PlusIcon aria-hidden="true" />
                New Invoice
              </Button>
            }
            tabs={
              <Tabs value={statusTab} onValueChange={handleStatusTabChange}>
                <TabsList variant="line">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="paid">Paid</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                </TabsList>
              </Tabs>
            }
            filter={
              <div className="flex items-center gap-2">
                <Input
                  size="sm"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Filter invoice or method..."
                  className="max-w-xs"
                />
              </div>
            }
            head={
              <TableHeader>
                <TableRow>
                  <TableHead className="w-28">Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
            }
            empty={
              filteredData.length === 0 ? (
                <EmptyPreset
                  icon={<SearchIcon className="size-4 text-neutral-500 dark:text-neutral-400" />}
                  title="No matching invoices"
                  description="Try adjusting your tab or search filter."
                />
              ) : undefined
            }
            pagination={
              <PaginationPreset
                currentPage={page}
                totalPages={3}
                onPageChange={setPage}
                size="sm"
              />
            }
          >
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{renderStatusBadge(item.status)}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell className="text-right font-mono tabular-nums">
                    {item.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </TablePreset>
        ),
      },
      {
        title: "Default",
        description: t(
          "Bảng tiêu chuẩn có chú thích.",
          "Standard table with caption.",
        ),
        microCode: `<Table>
  <TableCaption>
    A list of your recent invoices.
  </TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">
        INV001
      </TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">
        $250.00
      </TableCell>
    </TableRow>
    <TableRow>
      <TableCell className="font-medium">
        INV002
      </TableCell>
      <TableCell>Pending</TableCell>
      <TableCell>PayPal</TableCell>
      <TableCell className="text-right">
        $150.00
      </TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell className="text-right">
        $2,500.00
      </TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
        microPreview: (
          <Table>
            <TableCaption>A list of your recent invoices.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-25">Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">INV001</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell>Credit Card</TableCell>
                <TableCell className="text-right">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">INV002</TableCell>
                <TableCell>Pending</TableCell>
                <TableCell>PayPal</TableCell>
                <TableCell className="text-right">$150.00</TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Total</TableCell>
                <TableCell className="text-right">$2,500.00</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        ),
      },
      {
        title: "Sortable",
        description: t(
          "Bảng có tính năng sắp xếp dữ liệu. Thử click vào cột Invoice!",
          "Table with data sorting functionality. Try clicking on the Invoice column!",
        ),
        microCode: `const [invoiceSort, setInvoiceSort] = React.useState<"asc" | "desc" | "none">("asc")
const handleInvoiceSort = React.useCallback((dir: SortDirection) => {
  setInvoiceSort(dir);
}, []);

return (
<Table>
  <TableHeader>
    <TableRow>
      <TableHead 
        className="w-25"
        sortDirection={invoiceSort}
        sortOptions={["asc", "desc"]}
        onSort={handleInvoiceSort}
      >
        Invoice
      </TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {sortedData.map((item) => (
      <TableRow key={item.id}>
        <TableCell className="font-medium">{item.id}</TableCell>
        <TableCell>{item.status}</TableCell>
        <TableCell>{item.method}</TableCell>
        <TableCell className="text-right">{item.amount}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
)`,
        microPreview: (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="w-25"
                  sortDirection={invoiceSort}
                  sortOptions={["asc", "desc"]}
                  onSort={handleInvoiceSort}
                >
                  Invoice
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.status}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell className="text-right">{item.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ),
      },
    ],
    [
      t,
      invoiceSort,
      sortedData,
      filteredData,
      statusTab,
      searchQuery,
      page,
      handleInvoiceSort,
      handleStatusTabChange,
      handleSearchChange,
    ],
  );
}

export default function TableShowcase() {
  const t = useI18n();
  const examples = useTableExamples();

  return (
    <ConfigurableShowcase
      title="Table"
      description={t("Bảng dữ liệu responsive.", "Responsive data table.")}
      guideline={
        <ShowcaseDocs>
          <DocsH3>Table</DocsH3>
          <DocsP>
            {t(
              "Sử dụng để hiển thị dữ liệu dạng bảng.",
              "Use to display data in a tabular format.",
            )}
          </DocsP>
        </ShowcaseDocs>
      }
      examples={examples}
    />
  );
}
