import { Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./base-node";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNodeField } from "@/hooks/use-node-field";
import { ArrowRightLeft, Lightbulb } from "lucide-react";

export function InputNode({ id, data, selected }: NodeProps) {
  const [currName, setCurrName] = useNodeField<string>(
    id,
    "inputName",
    (data?.inputName as string) || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useNodeField<string>(
    id,
    "inputType",
    (data?.inputType as string) || "Text",
  );

  const suggestionBox = (
    <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2.5 text-xs text-indigo-900">
      <div className="flex gap-2">
        <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-indigo-500" />
        <p>
          <span className="font-semibold text-indigo-700">Suggestion:</span>{" "}
          Give the node a distinct name
        </p>
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Input"
      description="Pass data of different types into your workflow"
      infoBox={suggestionBox}
      icon={<ArrowRightLeft className="size-4" />}
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}
      selected={selected}
      className="w-80"
    >
      <input
        type="text"
        className="nodrag w-full rounded-md bg-indigo-100/60 px-3 py-2 text-center text-[13px] font-medium text-indigo-800 outline-none border border-transparent focus:border-indigo-300"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />

      <div className="space-y-1.5 ">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold text-slate-700">Type</Label>
          <span className="rounded bg-indigo-100/60 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
            Dropdown
          </span>
        </div>
        <div className="nodrag">
          <Select
            value={inputType}
            onValueChange={(v) => v !== null && setInputType(v)}
          >
            <SelectTrigger
              id={`${id}-type`}
              className="h-8 w-full text-xs bg-white"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Text">Text</SelectItem>
              <SelectItem value="File">File</SelectItem>
              <SelectItem value="Image">Image</SelectItem>
              <SelectItem value="Audio">Audio</SelectItem>
              <SelectItem value="Video">Video</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </BaseNode>
  );
}
