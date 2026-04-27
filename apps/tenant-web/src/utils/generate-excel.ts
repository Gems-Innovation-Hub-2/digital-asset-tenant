import * as XLSX from "xlsx";

export interface ExcelColumn<T> {
  header: string;
  accessor: (row: T) => string | number | boolean | Date | null | undefined;
}

export interface ExportExcelOptions<T> {
  fileName: string;
  sheetName?: string;
  data: T[];
  columns: ExcelColumn<T>[];
}

export function generateExcel<T>({
  fileName,
  sheetName = "Sheet1",
  data,
  columns,
}: ExportExcelOptions<T>): void {
  const rows = data.map((row) =>
    Object.fromEntries(
      columns.map((col) => [col.header, col.accessor(row) ?? ""]),
    ),
  );

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}
