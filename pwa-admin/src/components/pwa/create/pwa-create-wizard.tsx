import { cn } from "@/lib/utils";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import type { PwaCreateStep } from "@/store/use-pwa-create-store";
import { Step1Domain } from "./steps/step1-domain";
import { Step2Tracker } from "./steps/step2-tracker";
import { Step3Template } from "./steps/step3-template";
import { Step4Content } from "./steps/step4-content";
const STEPS: { step: PwaCreateStep; label: string }[] = [
  { step: 1, label: "Домен" },
  { step: 2, label: "Трекер" },
  { step: 3, label: "Шаблон" },
  { step: 4, label: "Контент" },
];

function Stepper({ current }: { current: PwaCreateStep }) {
  return (
    <nav className="flex h-14 items-center">
      {STEPS.map(({ step, label }, i) => {
        const isActive = step === current;
        const isDone = step < current;
        const isSeparatorComplete = step === current - 1 || isDone;

        return (
          <div key={step} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center dark:bg-muted rounded-full text-xs font-semibold transition-colors",
                  isActive || isDone
                    ? "dark:bg-[#4D70FA] bg-[#4D70FA] text-white"
                    : "bg-[#F4F6F9] text-[#737373]",
                )}
              >
                {step}
              </div>
              <span
                className={cn(
                  "text-sm font-normal transition-colors",
                  isActive || isDone ? "text-[#4D70FA]" : "text-[#737373]",
                )}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-2 h-0.5 w-[60px] shrink-0",
                  isSeparatorComplete
                    ? "bg-primary"
                    : "bg-border dark:bg-muted",
                )}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

function StepContent({ step }: { step: PwaCreateStep }) {
  switch (step) {
    case 1:
      return <Step1Domain hideTitle={false} />;
    case 2:
      return <Step2Tracker />;
    case 3:
      return <Step3Template />;
    case 4:
      return <Step4Content />;
  }
}

export function PwaCreateWizard() {
  const currentStep = usePwaCreateStore((s) => s.currentStep);
  return (
    <div className="flex flex-col gap-8">
      <Stepper current={currentStep} />
      <StepContent step={currentStep} />
    </div>
  );
}
