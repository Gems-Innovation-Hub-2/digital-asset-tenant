export interface CsvColumn<T> {
  header: string;
  accessor: (row: T) => string | number | boolean | Date | null | undefined;
}

export interface ExportCsvOptions<T> {
  fileName: string;
  data: T[];
  columns: CsvColumn<T>[];
  delimiter?: string;
}

export function generateCSV<T>({
  fileName,
  data,
  columns,
  delimiter = ",",
}: ExportCsvOptions<T>) {
  if (!data.length) return;

  const headerRow = columns.map((col) => col.header).join(delimiter);

  const bodyRows = data.map((row) =>
    columns
      .map((col) => {
        const val = col.accessor(row) ?? "";
        if (
          typeof val === "string" &&
          (val.includes(delimiter) || val.includes('"'))
        ) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      })
      .join(delimiter),
  );

  const csvContent = [headerRow, ...bodyRows].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `${fileName}.csv`);
  link.click();
  URL.revokeObjectURL(link.href);
}
