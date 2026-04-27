import * as React from "react";
import { Upload, Trash2, ZoomIn } from "lucide-react";
import { Button } from "./button";

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes.toString()} B`;

  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb).toString()} KB`;

  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
};

export interface UploadedFileItemProps {
  file:
    | File
    | {
        fileName: string;
        fileSize: number;
        fileExtension: string;
        url?: string | undefined | null;
        defaultImage: string;
      };
  onRemove: () => void;
  onClickImage: () => void;
}

function UploadedFileItem({
  file,
  onRemove,
  onClickImage,
}: UploadedFileItemProps) {
  const isLocalFile = file instanceof File;

  const fileName = isLocalFile
    ? file.name.replace(/\.[^/.]+$/, "")
    : file.fileName;

  const fileExtension = isLocalFile
    ? file.name.split(".").pop()?.toUpperCase()
    : file.fileExtension.toUpperCase();

  const fileSize = isLocalFile
    ? formatFileSize(file.size)
    : formatFileSize(file.fileSize);

  const fileSrc = isLocalFile
    ? URL.createObjectURL(file)
    : (file.url ?? file.defaultImage);

  return (
    <div className="border border-border rounded-lg p-2 flex gap-2">
      <div className="w-18 h-14 bg-muted rounded-sm overflow-hidden relative group cursor-pointer">
        <img
          src={fileSrc}
          alt={fileName}
          className="w-full h-full object-cover"
        />
        <div
          onClick={onClickImage}
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ZoomIn className="h-5 w-5 text-white" />
        </div>
      </div>
      <div className="flex-1 flex justify-between items-center">
        <div className="min-w-0 flex flex-col gap-1">
          <p className="text-sm font-medium truncate max-w-64">{fileName}</p>
          <p className="text-xs text-muted-foreground">
            {fileExtension ?? "Unknown"} • {fileSize}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 hover:text-red-500"
          onClick={onRemove}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export interface DropzoneProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  inputId: string;
  onFilesSelect?: (files: FileList | null) => void;
  children: React.ReactNode;
}

function Dropzone({
  inputId,
  onFilesSelect,
  children,
  ...inputProps
}: DropzoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files.length > 0) {
      onFilesSelect?.(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  return (
    <label
      htmlFor={inputId}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={[
        "border-2 border-dashed rounded-md p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors",
        isDragging ? "border-primary bg-primary/5" : "border-border",
      ].join(" ")}
    >
      <div className="mb-2 bg-muted rounded-full p-3">
        <Upload className="h-5 w-5 text-muted-foreground" />
      </div>

      {children}

      <input
        id={inputId}
        type="file"
        className="hidden"
        onChange={(e) => onFilesSelect?.(e.target.files)}
        {...inputProps}
      />
    </label>
  );
}

Dropzone.Title = function DropzoneTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return <p className="text-sm font-medium">{children}</p>;
};

Dropzone.Description = function DropzoneDescription({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-1 text-sm text-muted-foreground inline-flex items-center gap-1">
      {children}
    </div>
  );
};

Dropzone.Action = function DropzoneAction({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="text-primary font-medium hover:underline">{children}</span>
  );
};

Dropzone.FileItem = UploadedFileItem;

export { Dropzone };
