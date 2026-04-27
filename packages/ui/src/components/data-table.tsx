import * as React from "react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  ChevronDown,
  FileOutput,
  FileSpreadsheet,
  FileText,
  Shredder,
} from "lucide-react";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { Skeleton } from "./skeleton";
import { parseAsString, useQueryState } from "nuqs";
import { Field, FieldLabel } from "./field";

type WithId = {
  id: string;
};

type DataTableProps<TData extends WithId, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  onRowSelectionChange?: (ids: string[]) => void;
};

const DEFAULT_PAGE_SIZES = [10, 25, 50, 100];

export function DataTable<TData extends WithId, TValue>({
  data,
  columns,
  onRowSelectionChange,
}: Readonly<DataTableProps<TData, TValue>>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const checkboxColumn: ColumnDef<TData> = {
    id: "select",
    header: ({ table }) => {
      const allSelected = table.getIsAllPageRowsSelected();
      const someSelected = table.getIsSomePageRowsSelected();
      return (
        <div className="w-10 pl-2">
          <Checkbox
            checked={allSelected || someSelected}
            indeterminate={someSelected && !allSelected}
            onCheckedChange={(value) => {
              table.toggleAllPageRowsSelected(value);
            }}
            aria-label="Select all"
          />
        </div>
      );
    },
    cell: ({ row }) => (
      <div className="w-10 pl-2">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => {
            row.toggleSelected(value);
          }}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
    size: 40,
  };

  const handleRowSelectionChange = React.useCallback(
    (
      updater:
        | Record<string, boolean>
        | ((prev: Record<string, boolean>) => Record<string, boolean>),
    ) => {
      setRowSelection((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;

        return next;
      });
    },
    [],
  );

  const table = useReactTable({
    data,
    columns: [checkboxColumn, ...columns],
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: handleRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const selectedRows = table.getSelectedRowModel().rows;

  const selectedIds = React.useMemo(
    () => selectedRows.map((row) => row.original.id),
    [selectedRows],
  );

  React.useEffect(() => {
    onRowSelectionChange?.(selectedIds);
  }, [selectedIds, onRowSelectionChange]);

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader className="bg-table-header text-table-header-foreground">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

type DataTableActionProps = {
  onBulkDelete: () => void;
  onExportExcel?: () => void;
  onExportCSV?: () => void;
  onExportPDF?: () => void;
};

export const DataTableAction = ({
  onBulkDelete,
  onExportCSV,
  onExportExcel,
  onExportPDF,
}: DataTableActionProps) => {
  return (
    <Field className="w-26">
      <FieldLabel>Bulk Actions</FieldLabel>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="outline">
            Action
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={onBulkDelete}>
            <Shredder />
            Delete
          </DropdownMenuItem>
          {onExportPDF && (
            <DropdownMenuItem onClick={onExportPDF}>
              <FileText />
              Export PDF
            </DropdownMenuItem>
          )}
          {onExportExcel && (
            <DropdownMenuItem onClick={onExportExcel}>
              <FileSpreadsheet />
              Export Excel
            </DropdownMenuItem>
          )}
          {onExportCSV && (
            <DropdownMenuItem onClick={onExportCSV}>
              <FileOutput />
              Export CSV
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </Field>
  );
};

export const DataTableHeader = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <div className="flex items-center py-4 gap-4">{children}</div>;
};

const pageSizeParser = parseAsString.withDefault("10");

type DataTableRowLimitProps = {
  sizeOptions?: number[];
};

export const DataTableRowLimit = ({
  sizeOptions = DEFAULT_PAGE_SIZES,
}: DataTableRowLimitProps) => {
  const [pageSize, setPageSize] = useQueryState("pageSize", pageSizeParser);

  const handlePageSizeChange = (value: string | null) => {
    if (value) setPageSize(value);
  };

  return (
    <div className="flex flex-1 items-center gap-3">
      <span className="text-sm font-medium">Rows per page</span>
      <Select value={pageSize} onValueChange={handlePageSizeChange}>
        <SelectTrigger>
          <SelectValue placeholder="Limit" />
        </SelectTrigger>
        <SelectContent>
          {sizeOptions.map((size) => (
            <SelectItem key={size} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export const DataTableFooter = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="flex items-center justify-between py-4">{children}</div>
  );
};

const prevCursorParser = parseAsString;
const nextCursorParser = parseAsString;
const directionParser = parseAsString;

type DataTablePaginationProps = {
  previousCursor: string | null | undefined;
  nextCursor: string | null | undefined;
};

export const DataTablePagination = ({
  previousCursor,
  nextCursor,
}: DataTablePaginationProps) => {
  const [, setPreviousCursor] = useQueryState(
    "previousCursor",
    prevCursorParser,
  );
  const [, setNextCursor] = useQueryState("nextCursor", nextCursorParser);
  const [, setDirection] = useQueryState("direction", directionParser);

  const handleNext = () => {
    if (!nextCursor) return;

    setNextCursor(nextCursor);
    setPreviousCursor(null);
    setDirection("next");
  };

  const handlePrevious = () => {
    if (!previousCursor) return;

    setPreviousCursor(previousCursor);
    setNextCursor(null);
    setDirection("prev");
  };

  return (
    <Pagination className="flex-1 justify-end px-0 mx-0">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={handlePrevious}
            aria-disabled={!previousCursor}
            className={!previousCursor ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>

        <PaginationItem>
          <PaginationNext
            onClick={handleNext}
            aria-disabled={!nextCursor}
            className={!nextCursor ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export function DataTableSkeleton({ total = 2 }: Readonly<{ total?: number }>) {
  const rows = new Array<number>(total);
  return (
    <div className="w-full animate-in fade-in duration-200">
      <div className="flex items-center py-4 gap-4">
        <Button
          variant="outline"
          className="w-[384px] flex justify-start"
          disabled
        >
          <Skeleton className="h-5 w-26 rounded-md" />
        </Button>
        <Button variant="outline" disabled>
          <Skeleton className="h-4 w-16 mr-2" />
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="h-2">
              <TableHead>
                <Skeleton className="h-4 w-6" />
              </TableHead>
              <TableHead>
                <Skeleton className="h-4 w-24" />
              </TableHead>
              <TableHead>
                <Skeleton className="h-4 w-32" />
              </TableHead>
              <TableHead>
                <Skeleton className="h-4 w-20" />
              </TableHead>
              <TableHead>
                <Skeleton className="h-4 w-28" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((item) => (
              <TableRow key={item} className="h-13">
                <TableCell>
                  <Skeleton className="h-5 w-6" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-28" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between py-4">
        <div className="flex flex-1 items-center gap-3">
          <Skeleton className="h-4 w-24" />
          <Button variant="outline" disabled>
            <Skeleton className="h-4 w-4" />
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
        <div className="flex-1 flex justify-end gap-2">
          <Skeleton className="h-6 w-24 rounded-md" />
          <Skeleton className="h-6 w-24 rounded-md" />
        </div>
      </div>
    </div>
  );
}
