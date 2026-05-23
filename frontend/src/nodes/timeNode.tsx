import { useEffect } from "react";
import { Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./base-node";
import { useStore } from "@/store";
import { useNodeField } from "@/hooks/use-node-field";
import { Clock } from "lucide-react";

export function TimeNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const timeValue = useStore(
    (s) => (s.nodes.find((n) => n.id === id)?.data?.timeValue as string) || "",
  );
  const [format, setFormat] = useNodeField<string>(
    id,
    "format",
    (data?.format as string) || "ISO",
  );

  useEffect(() => {
    const updateTime = () => {
      const now =
        format === "ISO"
          ? new Date().toISOString()
          : format === "Unix"
            ? String(Math.floor(Date.now() / 1000))
            : new Date().toLocaleString();
      updateNodeField(id, "timeValue", now);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [format, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Time"
      icon={<Clock className="size-4" />}
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700 break-words">
        Outputs the current time. No input needed.
      </div>
      <div className="flex items-center justify-between rounded border border-indigo-100 bg-indigo-50/30 px-2 py-1.5">
        <span className="text-xs font-medium text-indigo-700">{timeValue}</span>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-indigo-900">Format</span>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
            Dropdown
          </span>
        </div>
        <div className="flex gap-1">
          {["ISO", "Locale", "Unix"].map((f) => (
            <button
              key={f}
              className={`flex-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
                format === f
                  ? "bg-indigo-600 text-white"
                  : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
              }`}
              onClick={() => setFormat(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </BaseNode>
  );
}
