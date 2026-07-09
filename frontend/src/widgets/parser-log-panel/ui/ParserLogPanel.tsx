import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";

type Props = {
  lines: string[];
  isLoading?: boolean;
};

export function ParserLogPanel({ lines, isLoading }: Props) {
  return (
    <Card className="flex min-h-0 flex-1 flex-col gap-0 py-0">
      <CardHeader className="border-b py-4">
        <CardTitle className="text-base">Log</CardTitle>
      </CardHeader>
      <CardContent className="min-h-0 flex-1 overflow-auto p-4">
        {isLoading ? (
          <p className="text-muted-foreground text-sm">Loading...</p>
        ) : lines.length === 0 ? (
          <p className="text-muted-foreground text-sm">No entries yet.</p>
        ) : (
          <pre className="text-muted-foreground font-mono text-xs leading-relaxed whitespace-pre-wrap">
            {lines.join("\n")}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}
