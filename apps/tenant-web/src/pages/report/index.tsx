import { Button } from "@digital-asset/ui/components/button";
import {
  DataTable,
  DataTableAction,
  DataTableFooter,
  DataTableHeader,
  DataTablePagination,
  DataTableRowLimit,
  DataTableSkeleton,
} from "@digital-asset/ui/components/data-table";
import { DeleteDialog } from "@digital-asset/ui/components/delete-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@digital-asset/ui/components/dropdown-menu";
import { Tag } from "@digital-asset/ui/components/tag";
import { TypographyH3 } from "@digital-asset/ui/components/typography";
import { Link, useNavigate } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/table-core";
// import { useDeleteReport, useReports } from "api/report";
import { StatusFilter } from "components/status-filter";
import { SearchInputFilter } from "components/search-input-filter";
import dayjs from "dayjs";
import { useDeleteModal } from "hooks/use-delete-modal";
import { MoreHorizontal, PlusIcon } from "lucide-react";
import { Suspense, useCallback, useMemo, useState } from "react";
import { generateCSV } from "utils/generate-csv";
import { generateExcel } from "utils/generate-excel";
import { generatePDF, type PdfColumn } from "utils/generate-pdf";

const MOCK_REPORTS_DATA = {
  data: [
    {
      id: "1",
      title: "Q4 2024 Financial Report",
      status: "PUBLISHED",
      category: "Financial",
      createdAt: new Date("2024-10-01"),
      updatedAt: new Date("2024-12-31"),
    },
    {
      id: "2",
      title: "Annual Sustainability Report 2024",
      status: "DRAFT",
      category: "Sustainability",
      createdAt: new Date("2024-11-15"),
      updatedAt: new Date("2025-01-15"),
    },
    {
      id: "3",
      title: "Petronas Operations Overview",
      status: "PUBLISHED",
      category: "Operations",
      createdAt: new Date("2024-09-20"),
      updatedAt: new Date("2024-12-20"),
    },
    {
      id: "4",
      title: "Risk Assessment Report 2024",
      status: "ARCHIVED",
      category: "Risk Management",
      createdAt: new Date("2024-08-10"),
      updatedAt: new Date("2024-11-30"),
    },
    {
      id: "5",
      title: "Monthly Performance Dashboard",
      status: "PUBLISHED",
      category: "Performance",
      createdAt: new Date("2025-01-01"),
      updatedAt: new Date("2025-01-20"),
    },
    {
      id: "6",
      title: "Compliance Audit Report",
      status: "DRAFT",
      category: "Compliance",
      createdAt: new Date("2024-12-05"),
      updatedAt: new Date("2025-01-18"),
    },
  ],
  pagination: {
    nextCursor: "next-page-cursor",
    prevCursor: null,
  },
};

// Mock hooks
const useReports = () => ({
  data: MOCK_REPORTS_DATA,
  isLoading: false,
  error: null,
});

const useDeleteReport = () => ({
  mutate: (id: string | string[]) => {
    console.log("Mock delete report(s):", id);
    // Mock deletion - in real scenario this would trigger a refetch
  },
  isLoading: false,
  error: null,
});

type ReportRow = NonNullable<
  ReturnType<typeof useReports>["data"]
>["data"][number];

const reportColumns = ({
  onDelete,
  onDuplicate,
}: {
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}): ColumnDef<ReportRow>[] => [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const title = row.getValue<string>("title");
      const id = row.original.id;

      return (
        <Link
          to="/report/form/$id"
          params={{ id }}
          className="hover:underline"
          preload={false}
        >
          {title}
        </Link>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ getValue }) => {
      const category = getValue<string>();
      return <span className="text-sm">{category}</span>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue<string>();
      const getVariant = (): "success" | "error" | "info" => {
        switch (status) {
          case "PUBLISHED":
            return "success";
          case "DRAFT":
            return "info";
          case "ARCHIVED":
            return "error";
          default:
            return "info";
        }
      };
      return (
        <Tag type="bullet" variant={getVariant()}>
          {status}
        </Tag>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ getValue }) => dayjs(getValue<Date>()).format("D MMM YYYY"),
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated",
    cell: ({ getValue }) => dayjs(getValue<Date>()).format("D MMM YYYY"),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const id = row.original.id;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {
                onDuplicate(id);
              }}
            >
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                onDelete(id);
              }}
              className="text-red-600 focus:text-red-600"
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const BULK_EXPORT_COLUMNS: PdfColumn<ReportRow>[] = [
  {
    header: "Title",
    accessor: (row) => row.title,
  },
  {
    header: "Category",
    accessor: (row) => row.category,
  },
  {
    header: "Status",
    accessor: (row) => row.status,
  },
  {
    header: "Created At",
    accessor: (row) => dayjs(row.createdAt).format("D MMM YYYY"),
  },
  {
    header: "Last Updated",
    accessor: (row) => dayjs(row.updatedAt).format("D MMM YYYY"),
  },
];

const TableComponent = ({
  columns,
  onRowSelectionChange,
}: {
  columns: ColumnDef<ReportRow>[];
  onRowSelectionChange: (selectedIds: string[]) => void;
}) => {
  const { data } = useReports();

  return (
    <>
      <DataTable
        columns={columns}
        data={data.data}
        onRowSelectionChange={onRowSelectionChange}
      />
      <DataTableFooter>
        <DataTableRowLimit />
        <DataTablePagination
          nextCursor={data.pagination.nextCursor}
          previousCursor={data.pagination.prevCursor}
        />
      </DataTableFooter>
    </>
  );
};

const TableAction = ({
  selectedIds,
  onBulkDelete,
}: {
  selectedIds: string[];
  onBulkDelete: () => void;
}) => {
  const { data } = useReports();
  const selectedRows = useMemo(() => {
    return data.data.filter((report) => selectedIds.includes(report.id));
  }, [data, selectedIds]);

  const onExportPDF = () => {
    console.log("Mock export PDF for:", selectedRows);
    generatePDF({
      data: selectedRows,
      fileName: "reports",
      title: "Reports",
      columns: BULK_EXPORT_COLUMNS,
    });
  };

  const onExportExcel = () => {
    console.log("Mock export Excel for:", selectedRows);
    generateExcel({
      fileName: "reports",
      sheetName: "Reports",
      data: selectedRows,
      columns: BULK_EXPORT_COLUMNS,
    });
  };

  const onExportCSV = () => {
    console.log("Mock export CSV for:", selectedRows);
    generateCSV({
      fileName: "reports",
      data: selectedRows,
      columns: BULK_EXPORT_COLUMNS,
    });
  };

  return (
    <DataTableAction
      onBulkDelete={onBulkDelete}
      onExportPDF={onExportPDF}
      onExportExcel={onExportExcel}
      onExportCSV={onExportCSV}
    />
  );
};

export const ReportPage = () => {
  const navigate = useNavigate();
  const { selectedItem, onCancel, setSelectedItem } = useDeleteModal();
  const { mutate: deleteReport } = useDeleteReport();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const onClickCreate = async () => {
    console.log("Mock: Navigate to create report");
    await navigate({ to: "/report/form" });
  };

  const onConfirmDelete = () => {
    if (selectedItem) {
      console.log("Mock: Confirm delete for:", selectedItem);
      deleteReport(selectedItem);
      setSelectedItem(null);
    }
  };

  const onDelete = useCallback(
    (id: string) => {
      console.log("Mock: Delete report:", id);
      setSelectedItem(id);
    },
    [setSelectedItem],
  );

  const onBulkDelete = () => {
    console.log("Mock: Bulk delete reports:", selectedIds);
    setSelectedItem(selectedIds);
  };

  const onDuplicate = useCallback(
    (id: string) => {
      console.log("Mock: Duplicate report:", id);
      navigate({
        to: "/report/form/$id",
        params: { id },
        search: { duplicate: "true" },
      });
    },
    [navigate],
  );

  const onRowSelectionChange = useCallback((selectedIds: string[]) => {
    console.log("Mock: Row selection changed:", selectedIds);
    setSelectedIds(selectedIds);
  }, []);

  const columns = useMemo(() => {
    return reportColumns({
      onDelete: onDelete,
      onDuplicate: onDuplicate,
    });
  }, [onDelete, onDuplicate]);

  return (
    <div>
      <div className="flex flex-col flex-1 gap-4">
        <div className="flex items-center justify-between">
          <TypographyH3>Reports</TypographyH3>
          <Button onClick={onClickCreate}>
            <PlusIcon />
            Create Report
          </Button>
        </div>
        <DataTableHeader>
          <SearchInputFilter placeholder="e.g. Financial Report" />
          <StatusFilter />
          {selectedIds.length > 0 && (
            <TableAction
              onBulkDelete={onBulkDelete}
              selectedIds={selectedIds}
            />
          )}
        </DataTableHeader>
        <Suspense fallback={<DataTableSkeleton />}>
          <TableComponent
            onRowSelectionChange={onRowSelectionChange}
            columns={columns}
          />
        </Suspense>
      </div>
      <DeleteDialog
        onCancel={onCancel}
        onDelete={onConfirmDelete}
        open={!!selectedItem}
      />
    </div>
  );
};
