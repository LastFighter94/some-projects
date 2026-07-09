import { Loader } from "@/shared/ui/loader/loader";

export function GridLoadingOverlay() {
  return (
    <div className="flex h-full items-center justify-center gap-2 text-sm text-muted-foreground">
      <Loader size={16} />
      <span>Loading...</span>
    </div>
  );
}

export function GridNoRowsOverlay() {
  return (
    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
      No rows found
    </div>
  );
}
