import { X } from "lucide-react";
import { GpAppIcon } from "./android-frame-utils";
import { SCROLL_HIDE } from "./preview-format";

type Props = {
  appName: string;
  description: string;
  appIconUrl?: string;
  onClose: () => void;
};

export function AndroidDescriptionModal({
  appName,
  description,
  appIconUrl,
  onClose,
}: Props) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-[26px] bg-black/40 p-2 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92%] w-full flex-col rounded-[12px] bg-white shadow-lg dark:bg-[#1F1F1F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start gap-2 p-2.5 pb-2 shadow-[0px_0px_10px_0px_#0000004D]">
          <GpAppIcon appIconUrl={appIconUrl} />
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="truncate text-[10px] font-bold uppercase text-[#202124] dark:text-[#E8EAED]">
              {appName}
            </p>
            <p className="text-[8px] text-[#5F6368] dark:text-[#9AA0A6]">
              Description
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="shrink-0 text-[#5F6368] hover:text-[#202124] dark:text-[#9AA0A6] dark:hover:text-[#E8EAED]"
          >
            <X className="size-3" />
          </button>
        </div>

        <div className={`min-h-0 flex-1 overflow-y-auto p-2.5 ${SCROLL_HIDE}`}>
          <p className="whitespace-pre-line text-[7px] leading-[1.45] text-[#202124] dark:text-[#9AA0A6]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
