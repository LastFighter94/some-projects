import { useCallback, useState } from "react";
import { Copy, FileSpreadsheet, FileText } from "lucide-react";

import { Button } from "@/shared/ui/kit/button";
import { useNotifyStore } from "@/shared/model/notify.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { downloadFileFromUrl, fmtFilenameTimestamp } from "@/shared/lib/download-file";
import type { DropcatchExportFormat } from "@/entities/dropcatch/model/api";

type DropcatchExportButtonsProps = {
  buildUrl: (format: DropcatchExportFormat) => string;
  fileName: string;
};

export function DropcatchExportButtons({ buildUrl, fileName }: DropcatchExportButtonsProps) {
  const [downloadingFormat, setDownloadingFormat] = useState<DropcatchExportFormat | null>(null);
  const [isCopying, setIsCopying] = useState(false);

  const copyExportUrl = useCallback(async () => {
    if (isCopying) return;
    setIsCopying(true);
    try {
      const url = buildUrl("txt");
      await navigator.clipboard.writeText(url);
      useNotifyStore.getState().show({ type: "success", title: "Link copied", message: url });
    } catch (e) {
      useNotifyStore
        .getState()
        .show({ type: "error", title: "Failed to copy", message: getErrorMessage(e) });
    } finally {
      setIsCopying(false);
    }
  }, [buildUrl, isCopying]);

  const downloadExport = useCallback(
    async (format: DropcatchExportFormat) => {
      if (downloadingFormat) return;
      setDownloadingFormat(format);
      try {
        const url = buildUrl(format);
        await downloadFileFromUrl(url, `${fileName} ${fmtFilenameTimestamp()}.${format}`);
      } catch (e) {
        useNotifyStore
          .getState()
          .show({ type: "error", title: "Download failed", message: getErrorMessage(e) });
      } finally {
        setDownloadingFormat(null);
      }
    },
    [buildUrl, downloadingFormat, fileName],
  );

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="h-10.5 px-3 bg-white border-black/25 rounded-sm text-[14px]"
        title="Download .txt"
        disabled={downloadingFormat !== null}
        onClick={() => void downloadExport("txt")}
      >
        <FileText className="h-4 w-4 mr-2" />
        {downloadingFormat === "txt" ? "Downloading…" : "Download .txt"}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="h-10.5 px-3 bg-white border-black/25 rounded-sm text-[14px]"
        title="Download .csv"
        disabled={downloadingFormat !== null}
        onClick={() => void downloadExport("csv")}
      >
        <FileSpreadsheet className="h-4 w-4 mr-2" />
        {downloadingFormat === "csv" ? "Downloading…" : "Download .csv"}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="h-10.5 px-3 bg-white border-black/25 rounded-sm text-[14px]"
        title="Copy link"
        disabled={downloadingFormat !== null || isCopying}
        onClick={() => void copyExportUrl()}
      >
        <Copy className="h-4 w-4 mr-2" />
        {isCopying ? "Copying…" : "Link"}
      </Button>
    </>
  );
}
