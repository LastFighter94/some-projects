import { X } from "lucide-react";

type Props = {
  appName: string;
  tagline: string;
  appIconUrl?: string;
  onClose: () => void;
};

function ShareIcon() {
  return (
    <svg
      width="8"
      height="9"
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block shrink-0 align-middle"
    >
      <path
        d="M8.19001 4.16001C7.97462 4.16001 7.80001 4.33462 7.80001 4.55001C7.80001 4.76541 7.97462 4.94001 8.19001 4.94001V4.55001V4.16001ZM3.51001 4.94001C3.72541 4.94001 3.90001 4.76541 3.90001 4.55001C3.90001 4.33462 3.72541 4.16001 3.51001 4.16001V4.55001V4.94001ZM5.46001 8.71001C5.46001 8.92541 5.63462 9.10001 5.85001 9.10001C6.06541 9.10001 6.24001 8.92541 6.24001 8.71001H5.85001H5.46001ZM6.12579 0.114243C5.97348 -0.0380615 5.72655 -0.0380615 5.57424 0.114243L3.0923 2.59619C2.93999 2.74849 2.93999 2.99543 3.0923 3.14773C3.2446 3.30004 3.49154 3.30004 3.64384 3.14773L5.85001 0.941558L8.05619 3.14773C8.20849 3.30004 8.45543 3.30004 8.60773 3.14773C8.76004 2.99543 8.76004 2.74849 8.60773 2.59619L6.12579 0.114243ZM11.31 6.63001H10.92V11.31H11.31H11.7V6.63001H11.31ZM9.23001 13.39V13H2.47001V13.39V13.78H9.23001V13.39ZM0.390015 11.31H0.780015V6.63001H0.390015H1.46031e-05V11.31H0.390015ZM8.19001 4.55001V4.94001H9.23001V4.55001V4.16001H8.19001V4.55001ZM2.47001 4.55001V4.94001H3.51001V4.55001V4.16001H2.47001V4.55001ZM2.47001 13.39V13C1.53665 13 0.780015 12.2434 0.780015 11.31H0.390015H1.46031e-05C1.46031e-05 12.6742 1.10587 13.78 2.47001 13.78V13.39ZM11.31 11.31H10.92C10.92 12.2434 10.1634 13 9.23001 13V13.39V13.78C10.5942 13.78 11.7 12.6742 11.7 11.31H11.31ZM11.31 6.63001H11.7C11.7 5.26587 10.5942 4.16001 9.23001 4.16001V4.55001V4.94001C10.1634 4.94001 10.92 5.69665 10.92 6.63001H11.31ZM0.390015 6.63001H0.780015C0.780015 5.69665 1.53665 4.94001 2.47001 4.94001V4.55001V4.16001C1.10587 4.16001 1.46031e-05 5.26587 1.46031e-05 6.63001H0.390015ZM5.85001 8.71001H6.24001L6.24001 0.390015L5.85001 0.390015L5.46001 0.390015L5.46001 8.71001H5.85001Z"
        fill="#0A84EA"
      />
    </svg>
  );
}

function PlusBadge() {
  return (
    <svg
      width="9"
      height="8"
      viewBox="0 0 14 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block shrink-0 align-middle"
    >
      <rect
        x="0.262236"
        y="0.262236"
        width="12.7621"
        height="11.7132"
        rx="2.1853"
        stroke="#0A84EA"
        strokeWidth="0.524472"
      />
      <path
        d="M9.27359 5.32058C9.55887 5.32058 9.79014 5.55185 9.79014 5.83714C9.79014 6.12242 9.55887 6.35369 9.27359 6.35369H4.36268C4.0774 6.35369 3.84613 6.12242 3.84613 5.83714C3.84613 5.55185 4.0774 5.32058 4.36269 5.32058H9.27359ZM6.82111 2.79718C7.12538 2.79718 7.37204 3.04384 7.37204 3.3481V8.53992C7.37204 8.84418 7.12538 9.09084 6.82111 9.09084C6.51685 9.09084 6.27019 8.84418 6.27019 8.53992V3.3481C6.27019 3.04384 6.51685 2.79718 6.82111 2.79718Z"
        fill="#0A84EA"
      />
    </svg>
  );
}

function AppIcon({
  appIconUrl,
  size = "md",
}: {
  appIconUrl?: string;
  size?: "md" | "sm" | "xs";
}) {
  const box =
    size === "sm"
      ? "size-4 rounded-[4px]"
      : size === "xs"
        ? "size-3.5 rounded-[4px]"
        : "size-9 rounded-[10px]";
  const label =
    size === "sm" ? "text-[5px]" : size === "xs" ? "text-[4px]" : "text-sm";

  if (appIconUrl) {
    return (
      <img src={appIconUrl} alt="" className={`${box} shrink-0 object-cover`} />
    );
  }

  return (
    <div
      className={`flex ${box} shrink-0 items-center justify-center bg-black`}
    >
      <span className={`${label} font-bold text-[#7CFFB2]`}>PWA</span>
    </div>
  );
}

export function IosInstallPopup({
  appName,
  tagline,
  appIconUrl,
  onClose,
}: Props) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-[29px] bg-black/25 p-2.5 backdrop-blur-[2px] dark:bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full rounded-[14px] bg-white p-2.5 shadow-lg dark:bg-[#1C1C1E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-1">
          <h4 className="text-[10px] font-bold leading-tight text-[#0A0A0A] dark:text-white">
            Installing the app
          </h4>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="shrink-0 text-[#8E8E93] hover:text-[#0A0A0A] dark:hover:text-white"
          >
            <X className="size-3" />
          </button>
        </div>
        <div className="my-2 border-t border-[#E5E5E5] dark:border-[#38383A]" />

        <div className="mt-2 flex items-center gap-2">
          <AppIcon appIconUrl={appIconUrl} />
          <div className="min-w-0">
            <p className="truncate text-[9px] font-bold text-[#0A0A0A] dark:text-white">
              {appName}
            </p>
            <p className="line-clamp-2 text-[7px] leading-snug text-[#8E8E93]">
              {tagline}
            </p>
          </div>
        </div>

        <div className="my-2 border-t border-[#E5E5E5] dark:border-[#38383A]" />

        <ol className="space-y-2 text-[7px] leading-[1.45] text-[#0A0A0A] dark:text-[#E5E5EA]">
          <li className="flex flex-wrap items-center gap-1">
            <span>1. Tap</span>
            <ShareIcon />
            <span>in the menu bar.</span>
          </li>
          <li className="flex flex-wrap items-center gap-0.5">
            <span>2. Scroll down the list of options, then tap </span>
            <span className="inline-flex items-center gap-0.5">
              Add to Home Screen.
              <PlusBadge />
            </span>
          </li>
          <li className="flex flex-wrap items-center gap-1">
            <span>3. Find the icon</span>
            <AppIcon appIconUrl={appIconUrl} size="xs" />
            <span>on the home screen.</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
