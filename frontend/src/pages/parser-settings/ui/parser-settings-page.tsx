import { useMemo, useState } from "react";
import { ChevronLeft, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { formatParserLogLine } from "@/entities/parser/lib/format-log-line";
import { listParsers, getAllParserLogs } from "@/entities/parser/model/parser.api";
import type { ParserLinkFormValues } from "@/features/parser-link/model/types";
import { ParserLinkFormDialog } from "@/features/parser-link/ui/ParserLinkFormDialog";
import {
  useCreateParserMutation,
  useDeleteParserMutation,
  useToggleParserEnabledMutation,
  useUpdateParserMutation,
} from "@/features/parser/model/mutations";
import { ParserParsersPanel } from "@/widgets/parser-parsers-panel/ui/ParserParsersPanel";
import { ParserLogPanel } from "@/widgets/parser-log-panel/ui/ParserLogPanel";
import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";

const LIST_LIMIT = 500;
const LOG_LIMIT = 500;

export default function ParserSettingsPage() {
  const navigate = useNavigate();
  const [addOpen, setAddOpen] = useState(false);
  const [addDialogKey, setAddDialogKey] = useState(0);

  const parsersQuery = useQuery({
    queryKey: ["parsers", "list", LIST_LIMIT],
    queryFn: () => listParsers({ limit: LIST_LIMIT, offset: 0 }),
  });

  const logsQuery = useQuery({
    queryKey: ["parsers", "logs", LOG_LIMIT],
    queryFn: () => getAllParserLogs({ limit: LOG_LIMIT, offset: 0 }),
  });

  const createMutation = useCreateParserMutation();
  const updateMutation = useUpdateParserMutation();
  const deleteMutation = useDeleteParserMutation();
  const toggleMutation = useToggleParserEnabledMutation();

  const logLines = useMemo(() => {
    const logs = logsQuery.data?.logs ?? [];
    return [...logs].reverse().map(formatParserLogLine);
  }, [logsQuery.data?.logs]);

  const parsers = parsersQuery.data?.parsers ?? [];

  const handleAdd = async (values: ParserLinkFormValues) => {
    await createMutation.mutateAsync(values);
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-[10px]">
      <div className="flex shrink-0 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          <Button
            className="w-max shrink-0"
            variant="pagination"
            onClick={() => navigate("/modules")}
          >
            <ChevronLeft />
            Back
          </Button>
          <Text size="xl" weight="semibold" className="truncate">
            Automatic parser
          </Text>
        </div>
        <Button
          variant="secondary"
          size="default"
          className="shrink-0"
          onClick={() => {
            setAddDialogKey((k) => k + 1);
            setAddOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add link
        </Button>
      </div>

      <ParserLinkFormDialog
        key={`add-${addDialogKey}`}
        open={addOpen}
        onOpenChange={setAddOpen}
        title="Add link"
        isPending={createMutation.isPending}
        onSave={handleAdd}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
        <ParserParsersPanel
          items={parsers}
          isLoading={parsersQuery.isPending}
          togglePendingId={toggleMutation.isPending ? toggleMutation.variables?.id : null}
          deletePendingId={deleteMutation.isPending ? deleteMutation.variables?.id : null}
          updatePending={updateMutation.isPending}
          onToggle={(id, enabled) => toggleMutation.mutate({ id, enabled })}
          onDelete={async (id) => {
            await deleteMutation.mutateAsync({ id });
          }}
          onUpdateLink={async (id, values) => {
            await updateMutation.mutateAsync({ id, values });
          }}
        />
        <ParserLogPanel lines={logLines} isLoading={logsQuery.isPending} />
      </div>
    </div>
  );
}
