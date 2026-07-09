import { Trash2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button/button";
import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/kit/table";

type FileItem = {
  id: string;
  name: string;
};

type Props = {
  title?: string;
  files: FileItem[];
  onRemove?: (id: string) => void;
  className?: string;
  fill?: boolean;
};

export function FilesTable({
  title = "Total files",
  files,
  onRemove,
  className,
  fill = false,
}: Props) {
  return (
    <Card
      className={cn(
        "w-full py-0 gap-0 border-1",
        fill ? "h-full flex flex-col" : "h-max",
        className,
      )}
    >
      <CardHeader className="py-2 px-4">
        <CardTitle className="text-base font-semibold px-0">
          {title} {files.length}
        </CardTitle>
      </CardHeader>

      <CardContent className={cn("p-0", fill && "flex-1 min-h-0 flex flex-col")}>
        <div className={cn(fill ? "flex-1 min-h-0 overflow-y-auto rounded-br-[12px]" : "")}>
          <Table>
            <TableBody className="border-1">
              {files.length === 0 ? (
                <TableRow className="border-0">
                  <TableCell className="px-4 py-3 text-sm text-muted-foreground border-0">
                    No files
                  </TableCell>
                  <TableCell className="w-14 px-2 py-3 border-0" />
                </TableRow>
              ) : (
                files.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell className="px-4 py-2 text-sm">{f.name}</TableCell>

                    <TableCell className="w-14 px-2 py-1.5 text-center">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-7.5 w-7.5"
                        onClick={() => onRemove?.(f.id)}
                        aria-label="Delete file"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
