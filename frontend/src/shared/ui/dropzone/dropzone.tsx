import * as React from "react";
import { cn } from "@/shared/lib/utils";

type Props = {
  label: string;
  icon?: React.ReactNode;
  className?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
};

function filterByAccept(files: File[], accept?: string) {
  if (!accept) return files;

  const rules = accept
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return files.filter((file) => {
    return rules.some((r) => {
      if (r === "*/*") return true;
      if (r.endsWith("/*")) {
        const group = r.slice(0, -2);
        return file.type.startsWith(group + "/");
      }
      if (r.startsWith(".")) {
        return file.name.toLowerCase().endsWith(r.toLowerCase());
      }
      return file.type === r;
    });
  });
}

export function Dropzone({ label, icon, className, accept, multiple, disabled, onFiles }: Props) {
  const inputId = React.useId();
  const [isDragActive, setIsDragActive] = React.useState(false);

  const handleFiles = React.useCallback(
    (files: File[]) => {
      const filtered = filterByAccept(files, accept);
      if (!filtered.length) return;

      onFiles(multiple ? filtered : [filtered[0]]);
    },
    [accept, multiple, onFiles],
  );

  return (
    <div className={cn("w-full", className)}>
      <input
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length) handleFiles(files);
          e.currentTarget.value = "";
        }}
      />

      <label
        htmlFor={inputId}
        className={cn(
          "flex h-13.5 w-full items-center justify-center gap-2 rounded-md",
          "bg-transparent",
          "text-sm font-medium text-foreground",
          "transition-colors",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-muted",
          isDragActive && !disabled && "bg-muted",
        )}
        onDragEnter={(e) => {
          if (disabled) return;
          e.preventDefault();
          e.stopPropagation();
          setIsDragActive(true);
        }}
        onDragOver={(e) => {
          if (disabled) return;
          e.preventDefault();
          e.stopPropagation();
          // важно: чтобы drop разрешился
          if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
          setIsDragActive(true);
        }}
        onDragLeave={(e) => {
          if (disabled) return;
          e.preventDefault();
          e.stopPropagation();
          setIsDragActive(false);
        }}
        onDrop={(e) => {
          if (disabled) return;
          e.preventDefault();
          e.stopPropagation();
          setIsDragActive(false);

          const files = Array.from(e.dataTransfer.files ?? []);
          if (files.length) handleFiles(files);
        }}
      >
        {icon}
        <span className="select-none">{isDragActive ? "Drop file" : label}</span>
      </label>
    </div>
  );
}
