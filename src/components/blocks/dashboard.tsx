import * as React from "react";

import {
  BarChart3Icon,
  BellIcon,
  HomeIcon,
  LayoutDashboardIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";

import { DatePicker } from "../macro/date-picker";
import { ProgressPreset } from "../macro/progress-preset";
import { Avatar, AvatarFallback, AvatarImage } from "../micro/avatar";
import { Badge } from "../micro/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../micro/breadcrumb";
import { Button } from "../micro/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../micro/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../micro/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../micro/hover-card";
import { Input } from "../micro/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../micro/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../micro/table";

const RECENT_SALES = [
  {
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "$1,999.00",
    status: "success" as const,
  },
  {
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "$39.00",
    status: "pending" as const,
  },
  {
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "$299.00",
    status: "success" as const,
  },
  {
    name: "William Kim",
    email: "will@email.com",
    amount: "$99.00",
    status: "failed" as const,
  },
];

function renderSaleStatusBadge(status: "success" | "pending" | "failed") {
  switch (status) {
    case "success":
      return (
        <Badge variant="soft" color="success">
          Paid
        </Badge>
      );
    case "pending":
      return (
        <Badge variant="outline" color="warning">
          Pending
        </Badge>
      );
    case "failed":
      return (
        <Badge variant="soft" color="destructive">
          Failed
        </Badge>
      );
  }
}

function SidebarContent() {
  return (
    <>
      <div className="flex h-16 items-center border-b border-neutral-200 px-6 dark:border-neutral-800">
        <LayoutDashboardIcon
          aria-hidden="true"
          className="mr-2 size-5 text-primary-600 dark:text-primary-400"
        />
        <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          Gladvn App
        </span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        <Button
          type="button"
          variant="soft"
          color="primary"
          className="w-full justify-start"
        >
          <HomeIcon aria-hidden="true" /> Overview
        </Button>
        <Button
          type="button"
          variant="ghost"
          color="secondary"
          className="w-full justify-start"
        >
          <BarChart3Icon aria-hidden="true" /> Analytics
        </Button>
        <Button
          type="button"
          variant="ghost"
          color="secondary"
          className="w-full justify-start"
        >
          <UsersIcon aria-hidden="true" /> Customers
        </Button>
        <Button
          type="button"
          variant="ghost"
          color="secondary"
          className="w-full justify-start"
        >
          <SettingsIcon aria-hidden="true" /> Settings
        </Button>
      </nav>
    </>
  );
}

export default function DashboardBlock() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());

  return (
    <div className="flex min-h-screen w-full bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <aside className="hidden w-64 flex-col border-r border-neutral-200 bg-white md:flex dark:border-neutral-800 dark:bg-neutral-900">
        <SidebarContent />
      </aside>

      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center gap-4 border-b border-neutral-200 bg-white px-4 md:px-6 dark:border-neutral-800 dark:bg-neutral-900">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  color="secondary"
                  iconOnly
                  aria-label="Open navigation menu"
                  className="md:hidden"
                >
                  <MenuIcon aria-hidden="true" />
                </Button>
              }
            />
            <SheetContent side="left" className="w-64 p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
              </SheetHeader>
              <SidebarContent />
            </SheetContent>
          </Sheet>

          <div className="hidden flex-1 sm:flex">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Overview</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex flex-1 justify-end sm:flex-none">
            <div className="relative w-full max-w-sm sm:w-64">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2.5 size-4 text-neutral-400 dark:text-neutral-500"
              />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-full bg-neutral-50 pl-9 dark:bg-neutral-800/60"
              />
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            color="secondary"
            iconOnly
            aria-label="Notifications"
            className="relative shrink-0"
          >
            <BellIcon aria-hidden="true" />
            <span className="absolute top-1 right-1 size-2 rounded-full border-2 border-white bg-destructive-600 dark:border-neutral-900 dark:bg-destructive-500" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  aria-label="Account menu"
                  className="shrink-0 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25"
                />
              }
            >
              <Avatar className="size-8 cursor-pointer ring-2 ring-primary-500/20 transition-colors hover:ring-primary-500/50 dark:ring-primary-400/25">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                Dashboard
              </h2>
              <p className="mt-1 text-neutral-500 dark:text-neutral-400">
                Here&apos;s an overview of your business today.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <DatePicker mode="single" value={date} onValueChange={setDate} />
              <Button type="button" color="primary">
                Download Report
              </Button>
            </div>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Revenue</CardDescription>
                <CardTitle className="text-2xl">$45,231.89</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-success-600 dark:text-success-400">
                    +20.1%
                  </span>{" "}
                  from last month
                </p>
                <ProgressPreset
                  value={85}
                  size="sm"
                  label="Monthly Goal"
                  showValue
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Subscriptions</CardDescription>
                <CardTitle className="text-2xl">+2350</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-success-600 dark:text-success-400">
                    +180.1%
                  </span>{" "}
                  from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Sales</CardDescription>
                <CardTitle className="text-2xl">+12,234</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-success-600 dark:text-success-400">
                    +19%
                  </span>{" "}
                  from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Active Now</CardDescription>
                <CardTitle className="text-2xl">+573</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-destructive-600 dark:text-destructive-400">
                    -24
                  </span>{" "}
                  since last hour
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="flex h-88 items-center justify-center rounded-b-xl border-t border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-800/30">
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Chart placeholder
                </p>
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
                <CardDescription>
                  You made 265 sales this month.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {RECENT_SALES.map((sale) => (
                      <TableRow key={sale.email}>
                        <TableCell>
                          <HoverCard>
                            <HoverCardTrigger
                              render={
                                <div className="flex cursor-pointer items-center gap-3">
                                  <Avatar className="size-8">
                                    <AvatarFallback>
                                      {sale.name.substring(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-0.5">
                                    <p className="text-sm leading-none font-medium text-neutral-900 dark:text-neutral-100">
                                      {sale.name}
                                    </p>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                      {sale.email}
                                    </p>
                                  </div>
                                </div>
                              }
                            />
                            <HoverCardContent className="w-80">
                              <div className="flex justify-between space-x-4">
                                <Avatar>
                                  <AvatarFallback>
                                    {sale.name.substring(0, 2).toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="space-y-1">
                                  <h4 className="text-sm font-semibold">
                                    @{sale.name.toLowerCase().replace(" ", "")}
                                  </h4>
                                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                                    Premium customer since 2023.
                                  </p>
                                  <div className="flex items-center pt-2">
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                      Last active 2 hours ago
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </HoverCardContent>
                          </HoverCard>
                        </TableCell>
                        <TableCell>
                          {renderSaleStatusBadge(sale.status)}
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">
                          {sale.amount}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
