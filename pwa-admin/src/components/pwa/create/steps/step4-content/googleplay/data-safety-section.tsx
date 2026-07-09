import { CloudUpload, Lock, Share2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";

export function DataSafetySection() {
  const { step4, setStep4 } = usePwaCreateStore();
  const ds = step4.googleplay.dataSafety;

  function toggle(enabled: boolean) {
    setStep4({
      googleplay: { ...step4.googleplay, dataSafety: { enabled } },
    });
  }

  return (
    <div className="flex w-[600px] flex-col gap-4 rounded-xl border border-input bg-background p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-semibold text-foreground">Data Safety</h3>
        <span className="rounded-lg border border-input px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
          Опционально
        </span>
        <Switch
          checked={ds.enabled}
          onCheckedChange={toggle}
          className="ml-auto"
        />
      </div>

      {ds.enabled && (
        <>
          <Separator className="shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

          <p className="text-sm text-muted-foreground">
            Блок отображается в заранее подготовленном виде — редактирование не
            требуется
          </p>

          {/* Preview container */}
          <div className="flex items-center justify-center rounded-lg border border-input bg-[#F4F6F9] dark:bg-muted p-8 shadow-xs">
            {/* Inner card */}
            <div className="w-[337px] rounded-lg border border-input bg-background p-4 shadow-sm">
              <div className="flex flex-col gap-4">
                {/* Row 1 */}
                <div className="flex items-start gap-3">
                  <Share2 className="mt-0.5 size-4 shrink-0 text-[#444]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-muted-foreground">
                      Data is not transferred to third parties.
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Learn more about{" "}
                      <span className="underline">
                        how developers claim to transfer data
                      </span>{" "}
                      ...
                    </span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex items-start gap-3">
                  <CloudUpload className="mt-0.5 size-4 shrink-0 text-[#444]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-muted-foreground">
                      This application may collect the following types of data:
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Location, Personal Information, and 5 more
                    </span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 size-4 shrink-0 text-[#444]" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Data is encrypted during transmission.
                  </span>
                </div>

                <span className="text-sm font-medium text-[#01875f]">
                  Read more
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
