import { Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./base-node";
import { Label } from "@/components/ui/label";
import { useNodeField } from "@/hooks/use-node-field";
import { Tags, Plus, Maximize2 } from "lucide-react";
import { VariableInput } from "./variable-input";

export function CategorizerNode({ id, data, selected }: NodeProps) {
  const [text, setText] = useNodeField<string>(id, "text", (data?.text as string) || "");
  const [categories, setCategories] = useNodeField<string>(id, "categories", (data?.categories as string) || "");

  return (
    <BaseNode
      id={id}
      title="Categorizer"
      icon={<Tags className="size-4" />}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-text`,
          label: "Text",
        },
        { type: "source", position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Categorizes text into one of your custom categories.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Text</Label>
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
          handleId={`${id}-text`}
          value={text}
          onChange={(val) => setText(val)}
          placeholder="Enter text or use {{variable}}"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-indigo-900 font-semibold">
          Categories
        </Label>
        <textarea
          className="min-h-16 w-full resize-y rounded border border-indigo-100 bg-indigo-50/30 p-2 text-xs text-indigo-900 outline-none focus:border-indigo-300 placeholder:text-indigo-300"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
          placeholder="positive, negative, neutral"
        />
      </div>
    </BaseNode>
  );
}
