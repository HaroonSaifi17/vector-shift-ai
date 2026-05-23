import { BaseNode } from "./base-node";
import type { NodeProps } from "@xyflow/react";
import { useNodeField } from "@/hooks/use-node-field";
import { StickyNote } from "lucide-react";

export function NoteNode({ id, data, selected }: NodeProps) {
  const [content, setContent] = useNodeField<string>(
    id,
    "content",
    (data?.content as string) || "",
  );

  return (
    <BaseNode
      id={id}
      title="Note"
      icon={<StickyNote className="size-4" />}
      selected={selected}
      className="w-64"
    >
      <textarea
        className="min-h-24 w-full resize-y rounded border border-indigo-100 bg-indigo-50/30 p-2 text-xs text-indigo-900 outline-none focus:border-indigo-300 placeholder:text-indigo-300"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your note here..."
      />
    </BaseNode>
  );
}
