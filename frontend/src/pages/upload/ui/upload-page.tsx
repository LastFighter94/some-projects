import { UploadAdditionalFiles } from "@/widgets/upload-additional/ui/UploadAdditionalFiles";
import { UploadHeader } from "@/widgets/upload-header/ui/UploadHeader";

const DownloadPage = () => {
  return (
    <div className="h-full grid grid-rows-[auto_1fr] gap-y-[10px]">
      <UploadHeader />
      <UploadAdditionalFiles />
    </div>
  );
};

export default DownloadPage;
