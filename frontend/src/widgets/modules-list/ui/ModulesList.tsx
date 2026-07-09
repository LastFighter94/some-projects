import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";

type ModuleItem = {
  id: string;
  title: string;
  subtitle?: string;
  path: string;
};

const MODULES: ModuleItem[] = [
  {
    id: "parser",
    title: "Automatic parser",
    subtitle: "Settings & schedule",
    path: "/modules/parser-settings",
  },
  {
    id: "auction",
    title: "Auction",
    subtitle: "Sources, runs & matches",
    path: "/modules/auction",
  },
];

export function ModulesList() {
  const navigate = useNavigate();

  return (
    <Card className="min-h-0 flex-1 py-0 gap-0">
      <CardContent className="h-full min-h-0 p-0">
        <div className="h-full min-h-0 overflow-auto rounded-xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Module</TableHead>
                <TableHead className="w-14 px-2 text-right" />
              </TableRow>
            </TableHeader>

            <TableBody className="border-t">
              {MODULES.map((mod) => (
                <TableRow key={mod.id}>
                  <TableCell className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{mod.title}</span>
                      {mod.subtitle ? (
                        <span className="text-xs text-muted-foreground">{mod.subtitle}</span>
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell className="w-14 px-2 py-2 text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground hover:text-foreground"
                      aria-label={`Open ${mod.title}`}
                      onClick={() => navigate(mod.path)}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
