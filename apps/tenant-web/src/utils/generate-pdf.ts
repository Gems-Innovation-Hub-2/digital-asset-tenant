import jsPDF from "jspdf";
import autoTable, { type UserOptions } from "jspdf-autotable";

export interface PdfColumn<T> {
  header: string;
  accessor: (row: T) => string | number | null | undefined;
}

export interface ExportPdfOptions<T> {
  fileName: string;
  title?: string;
  columns: PdfColumn<T>[];
  data: T[];
  orientation?: "portrait" | "landscape";
}

export function generatePDF<T>({
  fileName,
  title,
  columns,
  data,
  orientation = "portrait",
}: ExportPdfOptions<T>): void {
  const doc = new jsPDF({
    orientation,
    unit: "pt",
  });

  if (title) {
    doc.setFontSize(14);
    doc.text(title, 40, 40);
  }

  const startY = title ? 60 : 40;

  const head = [columns.map((col) => col.header)];
  const body = data.map((row) =>
    columns.map((col) => String(col.accessor(row) ?? "")),
  );

  autoTable(doc, {
    theme: "grid",
    head,
    body,
    startY,
    styles: {
      fontSize: 10,
    },
  } as UserOptions);

  doc.save(`${fileName}.pdf`);
}
