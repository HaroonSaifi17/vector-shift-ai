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
import { Bot, Wand2, Plus, Maximize2 } from "lucide-react";
import { useNodeField } from "@/hooks/use-node-field";
import { VariableInput } from "./variable-input";

export function LLMNode({ id, data, selected }: NodeProps) {
  const [model, setModel] = useNodeField<string>(
    id,
    "model",
    (data?.model as string) || "gpt-5.4",
  );
  const [system, setSystem] = useNodeField<string>(
    id,
    "system",
    (data?.system as string) || "",
  );
  const [prompt, setPrompt] = useNodeField<string>(
    id,
    "prompt",
    (data?.prompt as string) || "",
  );
  const [usePersonalApiKey, setUsePersonalApiKey] = useNodeField<boolean>(
    id,
    "usePersonalApiKey",
    (data?.usePersonalApiKey as boolean) || false,
  );

  const toggleApiKey = () => setUsePersonalApiKey(!usePersonalApiKey);

  return (
    <BaseNode
      id={id}
      title="OpenAI"
      icon={<Bot className="size-4" />}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-system`,
          style: { top: `${100 / 3}%` },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-prompt`,
          style: { top: `${200 / 3}%` },
        },
        { type: "source", position: Position.Right, id: `${id}-response` },
      ]}
      className="min-w-80"
      selected={selected}
    >
      <div className="rounded bg-indigo-50 px-2 py-1.5 text-center text-xs font-medium text-indigo-700">
        {id}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">
            System (Instructions)
          </Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Wand2 className="size-3.5" />
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
              Text
            </span>
          </div>
        </div>
        <VariableInput
          id={id}
          handleId={`${id}-system`}
          value={system}
          onChange={(val) => setSystem(val)}
          placeholder="Answer the question based on context in a professional manner"
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">
            Prompt
          </Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Wand2 className="size-3.5" />
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
              Text
            </span>
          </div>
        </div>
        <VariableInput
          id={id}
          handleId={`${id}-prompt`}
          value={prompt}
          onChange={(val) => setPrompt(val)}
          placeholder='Type "{{" to utilize variable. E.g. Question: {{input_0.text}}'
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Model</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
            Dropdown
          </span>
        </div>
        <Select value={model} onValueChange={(v) => v !== null && setModel(v)}>
          <SelectTrigger className="h-8 w-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-5.4">gpt-5.4</SelectItem>
            <SelectItem value="gpt-4o">gpt-4o</SelectItem>
            <SelectItem value="gpt-3.5">gpt-3.5</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-between">
        <Label className="text-xs font-medium">Use Personal Api Key</Label>
        <div
          className="flex items-center gap-2"
          onClick={toggleApiKey}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleApiKey();
            }
          }}
          role="switch"
          aria-checked={usePersonalApiKey}
          tabIndex={0}
          style={{ cursor: "pointer" }}
        >
          <span className="text-xs font-semibold">
            {usePersonalApiKey ? "Yes" : "No"}
          </span>
          <div
            className={`h-4 w-8 rounded-full flex items-center p-0.5 transition-colors ${usePersonalApiKey ? "bg-indigo-600" : "bg-slate-200"}`}
          >
            <div
              className={`h-3 w-3 rounded-full bg-white transition-transform ${usePersonalApiKey ? "translate-x-4" : "translate-x-0"}`}
            ></div>
          </div>
        </div>
      </div>
    </BaseNode>
  );
}
