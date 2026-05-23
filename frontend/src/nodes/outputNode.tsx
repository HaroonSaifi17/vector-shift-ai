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
import { ArrowLeftRight, Wand2, Plus, Maximize2 } from "lucide-react";
import { VariableInput } from "./variable-input";

export function OutputNode({ id, data, selected }: NodeProps) {
  const [currName, setCurrName] = useNodeField<string>(
    id,
    "outputName",
    (data?.outputName as string) || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useNodeField<string>(
    id,
    "outputType",
    (data?.outputType as string) || "Text",
  );
  const [outputValue, setOutputValue] = useNodeField<string>(
    id,
    "outputValue",
    (data?.outputValue as string) || "",
  );
  const [formatOutput, setFormatOutput] = useNodeField<boolean>(
    id,
    "formatOutput",
    (data?.formatOutput as boolean) || false,
  );

  const toggleFormatOutput = () => setFormatOutput(!formatOutput);

  return (
    <BaseNode
      id={id}
      title="Output"
      description="Output data of different types from your workflow."
      icon={<ArrowLeftRight className="size-4" />}
      handles={[{ type: "target", position: Position.Left, id: `${id}-value` }]}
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
            value={outputType}
            onValueChange={(v) => v !== null && setOutputType(v)}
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
      <div className="space-y-1.5 ">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold text-slate-700">
            Output *
          </Label>
          <div className="flex items-center gap-2 text-slate-400">
            <Wand2 className="size-3.5 hover:text-indigo-500 cursor-pointer transition-colors" />
            <Plus className="size-3.5 hover:text-indigo-500 cursor-pointer transition-colors" />
            <Maximize2 className="size-3.5 hover:text-indigo-500 cursor-pointer transition-colors" />
            <span className="rounded bg-indigo-100/60 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 ml-1">
              Text
            </span>
          </div>
        </div>
        <VariableInput
          id={id}
          handleId={`${id}-value`}
          value={outputValue}
          onChange={(val) => setOutputValue(val)}
          placeholder='Type "{{" to utilize variables'
          minHeight="min-h-8"
        />
      </div>
      <div className="flex items-center justify-between ">
        <Label className="text-xs font-semibold text-slate-700">
          Format output
        </Label>
        <div
          className="flex items-center gap-2 nodrag"
          onClick={toggleFormatOutput}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleFormatOutput();
            }
          }}
          role="switch"
          aria-checked={formatOutput}
          tabIndex={0}
          style={{ cursor: "pointer" }}
        >
          <span className="text-xs font-medium text-slate-600">
            {formatOutput ? "Yes" : "No"}
          </span>
          <div
            className={`flex h-4 w-8 items-center rounded-full p-0.5 transition-colors ${formatOutput ? "bg-indigo-600" : "bg-slate-300"}`}
          >
            <div
              className={`h-3 w-3 rounded-full bg-white transition-transform ${formatOutput ? "translate-x-4" : "translate-x-0"}`}
            ></div>
          </div>
        </div>
      </div>
    </BaseNode>
  );
}
