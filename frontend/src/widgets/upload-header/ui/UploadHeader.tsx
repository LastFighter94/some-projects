import { useUploadStore } from "@/features/upload-flow-features/model/store";
import { Dropzone } from "@/shared/ui/dropzone/dropzone";
import { FilesTable } from "@/shared/ui/files-table/files-table";
import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";
import { Ban, Download, History } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const UploadHeader = () => {
  const navigate = useNavigate();
  const mainFiles = useUploadStore((s) => s.mainFiles);
  const addMainFiles = useUploadStore((s) => s.addMainFiles);
  const removeMainFile = useUploadStore((s) => s.removeMainFile);

  const files = mainFiles.map((f, idx) => ({
    id: String(idx),
    name: f.name,
  }));

  return (
    <div className="flex flex-col gap-2 bg-transparent">
      <div className="flex justify-between items-center">
        <Text size="xl" weight="semibold">
          Upload
        </Text>
        <div className="flex items-center gap-2">
          <Button onClick={() => navigate("/download/history")} variant="outline" size="default">
            <History /> History
          </Button>
          <Button onClick={() => navigate("/download/blacklist")} variant="default" size="default">
            <Ban /> Blacklist upload
          </Button>
        </div>
      </div>

      <Dropzone
        label="Batch files"
        multiple
        icon={<Download className="h-4 w-4" />}
        className="bg-white border-[2px] border-dashed border-border rounded-lg"
        onFiles={(picked) => {
          addMainFiles(picked);
        }}
      />

      <FilesTable
        title="Total files:"
        files={files}
        onRemove={(id) => {
          const idx = Number(id);
          if (Number.isFinite(idx)) removeMainFile(idx);
        }}
      />
    </div>
  );
};
