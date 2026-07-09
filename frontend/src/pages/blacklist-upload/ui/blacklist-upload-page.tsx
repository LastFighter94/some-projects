import {
  useImportBlacklistMutation,
  useUploadBlacklistMutation,
} from "@/features/blacklist-upload/model/mutations";
import { useNotifyStore } from "@/shared/model/notify.store";
import { Dropzone } from "@/shared/ui/dropzone/dropzone";
import { FilesTable } from "@/shared/ui/files-table/files-table";
import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";
import { Textarea } from "@/shared/ui/kit/textarea";
import { Ban, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type BlacklistResponse = {
  created: number;
  updated: number;
  skipped: number;
  total: number;
  errors: string[];
};

function formatNotifyPayload(data: BlacklistResponse) {
  const stats = `Created: ${data.created}, updated: ${data.updated}, skipped: ${data.skipped}. Total: ${data.total}`;
  const hasErrors = data.errors?.length > 0;

  if (hasErrors) {
    const errorsList = data.errors.join("\n");
    const message = `${stats}\n\nErrors (${data.errors.length}):\n${errorsList}`;
    return { title: "Upload errors", message, type: "error" as const };
  }

  return { title: "Success", message: stats, type: "success" as const };
}

export default function BlacklistUploadPage() {
  const navigate = useNavigate();
  const show = useNotifyStore((s) => s.show);
  const [file, setFile] = useState<File | null>(null);
  const [domainsText, setDomainsText] = useState("");

  const uploadMutation = useUploadBlacklistMutation();
  const importMutation = useImportBlacklistMutation();

  const files = file ? [{ id: "0", name: file.name }] : [];

  const domainsFromTextarea = domainsText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const handleUploadFile = () => {
    if (!file) return;

    uploadMutation.mutate(file, {
      onSuccess: (data) => {
        setFile(null);
        show(formatNotifyPayload(data));
      },
    });
  };

  const handleImportFromList = () => {
    if (domainsFromTextarea.length === 0) return;

    importMutation.mutate(domainsFromTextarea, {
      onSuccess: (data) => {
        setDomainsText("");
        show(formatNotifyPayload(data));
      },
    });
  };

  const isPending = uploadMutation.isPending || importMutation.isPending;
  const error = uploadMutation.error ?? importMutation.error;

  return (
    <div className="h-full flex flex-col gap-y-[10px]">
      <div className="flex justify-start items-center shrink-0 gap-5">
        <Button className="w-max" variant="pagination" onClick={() => navigate("/download")}>
          <ChevronLeft />
          Back
        </Button>
        <Text size="xl" weight="semibold">
          Blacklist upload
        </Text>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2 min-h-0">
          <Dropzone
            label="TXT file with domains (one per line)"
            accept=".txt"
            icon={<Ban className="h-4 w-4" />}
            className="bg-white border-[2px] border-dashed border-border rounded-lg shrink-0"
            onFiles={(picked) => setFile(picked[0] ?? null)}
          />
          <FilesTable
            className="h-max"
            fill
            title="File:"
            files={files}
            onRemove={() => setFile(null)}
          />
          <Button
            variant={"default"}
            className="ml-auto w-max"
            disabled={!file || isPending}
            onClick={handleUploadFile}
          >
            {uploadMutation.isPending ? "Uploading..." : "Upload"}
          </Button>
        </div>

        <div className="flex flex-col gap-2 min-h-0 pr-[3px]">
          <Textarea
            placeholder={"domain1.com\ndomain2.net\n..."}
            value={domainsText}
            onChange={(e) => setDomainsText(e.target.value)}
            className="h-[161px] min-h-[161px] resize-vertical rounded-lg border-1 border-border bg-white"
          />
          <Button
            className="ml-auto w-max"
            disabled={domainsFromTextarea.length === 0 || isPending}
            onClick={handleImportFromList}
          >
            {importMutation.isPending ? "Adding..." : "Add from list"}
          </Button>
        </div>
      </div>

      {error && <div className="shrink-0 text-sm text-destructive">Upload error</div>}
    </div>
  );
}
