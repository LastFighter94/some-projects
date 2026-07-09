import { Button } from "@/shared/ui/kit/button";

export function RouterErrorPage() {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="text-lg md:text-xl font-medium mb-4">
        Oops, something went wrong.
        <br />
        Reload the page, or try again later
      </p>
      <Button
        type="button"
        onClick={handleReload}
        className="mt-2 inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        Reload
      </Button>
    </div>
  );
}
