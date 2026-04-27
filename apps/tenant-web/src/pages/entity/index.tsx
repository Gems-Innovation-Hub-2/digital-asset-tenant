import type { ColumnDef } from "@tanstack/table-core";
import {
  DataTable,
  DataTableAction,
  DataTableFooter,
  DataTableHeader,
  DataTablePagination,
  DataTableRowLimit,
  DataTableSkeleton,
} from "@digital-asset/ui/components/data-table";
import { TypographyH3 } from "@digital-asset/ui/components/typography";
import { useDeleteEntity, useEntities } from "api/entity";
import dayjs from "dayjs";
import { Button } from "@digital-asset/ui/components/button";
import { MoreHorizontal, PlusIcon } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@digital-asset/ui/components/dropdown-menu";
import { useDeleteModal } from "hooks/use-delete-modal";
import { DeleteDialog } from "@digital-asset/ui/components/delete-dialog";
import { Suspense, useCallback, useMemo, useState } from "react";
import { Tag } from "@digital-asset/ui/components/tag";
import { StatusFilter } from "components/status-filter";
import { SearchInputFilter } from "components/search-input-filter";
import { generateCSV } from "utils/generate-csv";
import { generateExcel } from "utils/generate-excel";
import { generatePDF, type PdfColumn } from "utils/generate-pdf";

type EntityRow = NonNullable<
  ReturnType<typeof useEntities>["data"]
>["data"][number];

const entityColumns = ({
  onDelete,
  onDuplicate,
}: {
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}): ColumnDef<EntityRow>[] => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const name = row.getValue<string>("name");
      const id = row.original.id;

      return (
        <Link
          to="/entity/form/$id"
          params={{ id }}
          className="hover:underline"
          preload={false}
        >
          {name}
        </Link>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue<string>();
      return (
        <Tag type="bullet" variant={status === "ACTIVE" ? "success" : "error"}>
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

const BULK_EXPORT_COLUMNS: PdfColumn<EntityRow>[] = [
  {
    header: "Name",
    accessor: (row) => row.name,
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
  columns: ColumnDef<EntityRow>[];
  onRowSelectionChange: (selectedIds: string[]) => void;
}) => {
  const { data } = useEntities();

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
  const { data } = useEntities();
  const selectedRows = useMemo(() => {
    return data.data.filter((entity) => selectedIds.includes(entity.id));
  }, [data, selectedIds]);

  const onExportPDF = () => {
    generatePDF({
      data: selectedRows,
      fileName: "entities",
      title: "Entities",
      columns: BULK_EXPORT_COLUMNS,
    });
  };

  const onExportExcel = () => {
    generateExcel({
      fileName: "entities",
      sheetName: "Entities",
      data: selectedRows,
      columns: BULK_EXPORT_COLUMNS,
    });
  };

  const onExportCSV = () => {
    generateCSV({
      fileName: "entities",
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

export const EntityPage = () => {
  const navigate = useNavigate();
  const { selectedItem, onCancel, setSelectedItem } = useDeleteModal();
  const { mutate: deleteEntity } = useDeleteEntity();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const onClickCreate = async () => {
    await navigate({ to: "/entity/form" });
  };

  const onConfirmDelete = () => {
    if (selectedItem) {
      deleteEntity(selectedItem);
      setSelectedItem(null);
    }
  };

  const onDelete = useCallback(
    (id: string) => {
      setSelectedItem(id);
    },
    [setSelectedItem],
  );

  const onBulkDelete = () => {
    setSelectedItem(selectedIds);
  };

  const onDuplicate = useCallback(
    (id: string) => {
      navigate({
        to: "/entity/form/$id",
        params: { id },
        search: { duplicate: "true" },
      });
    },
    [navigate],
  );

  const onRowSelectionChange = useCallback((selectedIds: string[]) => {
    setSelectedIds(selectedIds);
  }, []);

  const columns = useMemo(() => {
    return entityColumns({
      onDelete: onDelete,
      onDuplicate: onDuplicate,
    });
  }, [onDelete, onDuplicate]);

  return (
    <div>
      <div className="flex flex-col flex-1 gap-4">
        <div className="flex items-center justify-between">
          <TypographyH3>Entity</TypographyH3>
          <Button onClick={onClickCreate}>
            <PlusIcon />
            Create Entity
          </Button>
        </div>
        <DataTableHeader>
          <SearchInputFilter placeholder="e.g. Petronas" />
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
