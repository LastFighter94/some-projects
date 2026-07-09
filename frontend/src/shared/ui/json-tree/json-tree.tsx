import { cn } from "@/shared/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/shared/ui/kit/collapsible";
import { ChevronRight } from "lucide-react";

export type JsonTreeProps = {
  value: unknown;
  /** Root depth is 0; nodes with depth < defaultExpandDepth start expanded. */
  defaultExpandDepth?: number;
  className?: string;
};

export function JsonTree({ value, defaultExpandDepth = 2, className }: JsonTreeProps) {
  return (
    <div
      className={cn(
        "bg-muted rounded-md p-3 overflow-auto max-h-[min(50vh,28rem)] text-xs font-mono leading-relaxed",
        className,
      )}
    >
      <JsonNode value={value} depth={0} defaultExpandDepth={defaultExpandDepth} ancestors={[]} />
    </div>
  );
}

type JsonNodeProps = {
  value: unknown;
  depth: number;
  defaultExpandDepth: number;
  /** Objects/arrays strictly above this node on the current path (detects real cycles only). */
  ancestors: object[];
};

function JsonNode({ value, depth, defaultExpandDepth, ancestors }: JsonNodeProps) {
  if (value === null) {
    return <span className="text-muted-foreground">null</span>;
  }

  if (value === undefined) {
    return <span className="text-muted-foreground">undefined</span>;
  }

  const t = typeof value;

  if (t === "boolean") {
    return <span className="text-violet-700">{value ? "true" : "false"}</span>;
  }

  if (t === "number") {
    return <span className="text-sky-700">{String(value)}</span>;
  }

  if (typeof value === "string") {
    const str = value;
    return (
      <span className="text-emerald-800 break-words whitespace-pre-wrap">&quot;{str}&quot;</span>
    );
  }

  if (t !== "object") {
    return <span>{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    return (
      <JsonArrayNode
        arr={value}
        depth={depth}
        defaultExpandDepth={defaultExpandDepth}
        ancestors={ancestors}
      />
    );
  }

  return (
    <JsonObjectNode
      obj={value as Record<string, unknown>}
      depth={depth}
      defaultExpandDepth={defaultExpandDepth}
      ancestors={ancestors}
    />
  );
}

function JsonArrayNode({
  arr,
  depth,
  defaultExpandDepth,
  ancestors,
}: {
  arr: unknown[];
  depth: number;
  defaultExpandDepth: number;
  ancestors: object[];
}) {
  if (ancestors.includes(arr)) {
    return <span className="text-destructive">[Circular]</span>;
  }

  const path = [...ancestors, arr];

  if (arr.length === 0) {
    return <span className="text-muted-foreground">[]</span>;
  }

  const defaultOpen = depth < defaultExpandDepth;

  return (
    <Collapsible defaultOpen={defaultOpen} className="group/json-array">
      <CollapsibleTrigger
        type="button"
        className={cn(
          "flex w-full items-start gap-1 rounded-sm py-0.5 text-left outline-none",
          "hover:bg-muted-foreground/10 focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <ChevronRight className="size-3.5 shrink-0 mt-0.5 transition-transform group-data-[state=open]/json-array:rotate-90 text-muted-foreground" />
        <span className="text-muted-foreground">
          [{arr.length}]{" "}
          <span className="font-normal text-[10px] uppercase tracking-wide opacity-70">array</span>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="data-[state=closed]:animate-none">
        <div
          style={{ paddingLeft: Math.min(depth + 1, 12) * 12 }}
          className="border-l border-border/60 pl-2 mt-1 space-y-1"
        >
          {arr.map((item, index) => (
            <div key={index} className="flex gap-2 break-words">
              <span className="text-muted-foreground shrink-0 select-none">{index}:</span>
              <div className="min-w-0 flex-1">
                <JsonNode
                  value={item}
                  depth={depth + 1}
                  defaultExpandDepth={defaultExpandDepth}
                  ancestors={path}
                />
              </div>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function JsonObjectNode({
  obj,
  depth,
  defaultExpandDepth,
  ancestors,
}: {
  obj: Record<string, unknown>;
  depth: number;
  defaultExpandDepth: number;
  ancestors: object[];
}) {
  if (ancestors.includes(obj)) {
    return <span className="text-destructive">[Circular]</span>;
  }

  const path = [...ancestors, obj];

  const keys = Object.keys(obj);

  if (keys.length === 0) {
    return <span className="text-muted-foreground">{"{}"}</span>;
  }

  const defaultOpen = depth < defaultExpandDepth;

  return (
    <Collapsible defaultOpen={defaultOpen} className="group/json-object">
      <CollapsibleTrigger
        type="button"
        className={cn(
          "flex w-full items-start gap-1 rounded-sm py-0.5 text-left outline-none",
          "hover:bg-muted-foreground/10 focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <ChevronRight className="size-3.5 shrink-0 mt-0.5 transition-transform group-data-[state=open]/json-object:rotate-90 text-muted-foreground" />
        <span className="text-muted-foreground">
          {"{"}
          {keys.length}
          {" keys}"}
          {" }"}
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="data-[state=closed]:animate-none">
        <div
          style={{ paddingLeft: Math.min(depth + 1, 12) * 12 }}
          className="border-l border-border/60 pl-2 mt-1 space-y-1"
        >
          {keys.map((key) => (
            <div key={key} className="flex flex-wrap gap-x-2 gap-y-0.5 items-baseline">
              <span className="text-amber-900/90 shrink-0">&quot;{key}&quot;:</span>
              <div className="min-w-0 flex-1">
                <JsonNode
                  value={obj[key]}
                  depth={depth + 1}
                  defaultExpandDepth={defaultExpandDepth}
                  ancestors={path}
                />
              </div>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
