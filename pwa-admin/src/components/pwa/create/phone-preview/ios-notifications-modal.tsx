type Props = {
  appName: string;
  onClose: () => void;
};

const SECONDARY_BTN_CLS =
  "w-full cursor-pointer rounded-[10px] bg-[#E8E8ED] py-1.5 text-[8px] font-medium leading-tight text-[#0A0A0A] dark:bg-[#3A3A3C] dark:text-white";

const PRIMARY_BTN_CLS =
  "w-full cursor-pointer rounded-[10px] bg-[#007AFF] py-1.5 text-[8px] font-semibold leading-tight text-white";

export function IosNotificationsModal({ appName, onClose }: Props) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-[29px] bg-black/25 p-3 backdrop-blur-[2px] dark:bg-black/50 "
      onClick={onClose}
    >
      <div
        className="w-full max-w-[168px] rounded-[14px] bg-white px-2.5 pb-2.5 pt-3 shadow-lg dark:bg-[#1C1C1E] border border-[#FFFFFF] dark:border-[#323232]"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="ios-notifications-title"
      >
        <div className="flex flex-col gap-1 px-1">
          <h2
            id="ios-notifications-title"
            className="text-[9px] font-bold leading-[1.25] text-[#0A0A0A] dark:text-white"
          >
            {appName} Would Like to Send You Notifications
          </h2>
          <p className="mt-1.5 text-[7px] leading-[1.35] text-[#8E8E93]">
            Notifications may include alerts, sounds, and icon badges. These can
            be configured in Settings.
          </p>
        </div>

        <div className="mt-2.5 flex flex-col gap-1">
          <button type="button" className={SECONDARY_BTN_CLS} onClick={onClose}>
            Allow
          </button>
          <button type="button" className={SECONDARY_BTN_CLS} onClick={onClose}>
            Allow in Scheduled Summary
          </button>
          <button type="button" className={PRIMARY_BTN_CLS} onClick={onClose}>
            Don&apos;t Allow
          </button>
        </div>
      </div>
    </div>
  );
}
