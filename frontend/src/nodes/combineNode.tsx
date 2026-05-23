import { Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./base-node";
import { Label } from "@/components/ui/label";
import { useNodeField } from "@/hooks/use-node-field";
import { GitMerge, Plus, Maximize2 } from "lucide-react";
import { VariableInput } from "./variable-input";

export function CombineNode({ id, data, selected }: NodeProps) {
  const [delimiter, setDelimiter] = useNodeField<string>(id, "delimiter", (data?.delimiter as string) || "\n");
  const [textA, setTextA] = useNodeField<string>(id, "textA", (data?.textA as string) || "");
  const [textB, setTextB] = useNodeField<string>(id, "textB", (data?.textB as string) || "");

  return (
    <BaseNode
      id={id}
      title="Combine Text"
      icon={<GitMerge className="size-4" />}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-textA`,
          style: { top: "33%" },
          label: "Text A",
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-textB`,
          style: { top: "66%" },
          label: "Text B",
        },
        { type: "source", position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Combines two text inputs with an optional delimiter.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">
            Text A
          </Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
              Text
            </span>
          </div>
        </div>
        <VariableInput
          id={id}
          handleId={`${id}-textA`}
          value={textA}
          onChange={(val) => setTextA(val)}
          placeholder="Enter text or use {{variable}}"
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">
            Text B
          </Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
              Text
            </span>
          </div>
        </div>
        <VariableInput
          id={id}
          handleId={`${id}-textB`}
          value={textB}
          onChange={(val) => setTextB(val)}
          placeholder="Enter text or use {{variable}}"
        />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">Delimiter</Label>
        <input
          type="text"
          className="w-full rounded border border-indigo-100 bg-indigo-50/30 px-2 py-1 text-xs text-indigo-900 outline-none focus:border-indigo-300"
          value={delimiter === "\n" ? "\\n" : delimiter}
          onChange={(e) => {
            const val = e.target.value;
            setDelimiter(val === "\\n" ? "\n" : val);
          }}
        />
      </div>
    </BaseNode>
  );
}
