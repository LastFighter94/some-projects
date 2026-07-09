import { useUploadDomainsMutation } from "@/features/upload-flow-features/model/mutations";
import { useUploadStore } from "@/features/upload-flow-features/model/store";
import { useNotifyStore } from "@/shared/model/notify.store";
import { Dropzone } from "@/shared/ui/dropzone/dropzone";
import { FilesTable } from "@/shared/ui/files-table/files-table";
import { Button } from "@/shared/ui/kit/button";
import { Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

// TODO: доделать кнопки отправки данных (думаю даже вынести в отдельную можно)
export function UploadSubmit() {
  const navigate = useNavigate();
  const batch = useUploadStore((s) => s.mainFiles);
  const linked = useUploadStore((s) => s.additionalFiles);
  const resetAll = useUploadStore((s) => s.reset);
  const show = useNotifyStore((s) => s.show);

  const { mutate, isPending, error } = useUploadDomainsMutation();

  return (
    <div className="flex items-center justify-end gap-3 h-100[px]">
      <Button
        variant={"secondary"}
        disabled={(!batch && !linked) || isPending}
        onClick={() => resetAll()}
      >
        Cancel
      </Button>

      <Button
        disabled={(batch.length === 0 && linked.length === 0) || isPending}
        onClick={() => {
          if (!batch) return;

          mutate(
            { batch, linked_domains: linked },
            {
              onSuccess: (uploadResult) => {
                resetAll();
                show({
                  title: uploadResult.processing_mode === "async" ? "Processing" : "Success",
                  message:
                    uploadResult.message ||
                    (uploadResult.processing_mode === "async"
                      ? "Files accepted, processing in background."
                      : "Files uploaded."),
                  type: "success",
                });
                navigate(`/download/history/${uploadResult.upload_id}`);
              },
            },
          );
        }}
      >
        {isPending ? "Uploading..." : "Next"}
      </Button>

      {error && <div className="text-sm text-destructive">Upload error</div>}
    </div>
  );
}

export const UploadAdditionalFiles = () => {
  const additionalFiles = useUploadStore((s) => s.additionalFiles);
  const addAdditionalFiles = useUploadStore((s) => s.addAdditionalFiles);
  const removeAdditionalFile = useUploadStore((s) => s.removeAdditionalFile);

  const files = additionalFiles.map((f, idx) => ({
    id: String(idx),
    name: f.name,
  }));

  return (
    <div className="flex flex-col gap-y-[10px] flex-1 min-h-0">
      <div className="shrink-0">
        <Dropzone
          label="Linked domains files"
          icon={<Download className="h-4 w-4" />}
          className="bg-white h-13.5 border-[2px] border-dashed border-border rounded-lg"
          onFiles={addAdditionalFiles}
          multiple
        />
      </div>

      <FilesTable
        className="flex-1 min-h-0"
        title="Total files:"
        files={files}
        onRemove={(id) => removeAdditionalFile(Number(id))}
        fill
      />

      <div className="shrink-0 mt-[10px]">
        <UploadSubmit />
      </div>
    </div>
  );
};
