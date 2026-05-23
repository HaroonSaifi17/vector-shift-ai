import { useRef, useEffect, useMemo } from "react";
import { Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./base-node";
import type { HandleConfig } from "./base-node";
import { Label } from "@/components/ui/label";
import { useStore, type VariableInfo } from "@/store";
import { useNodeField } from "@/hooks/use-node-field";
import { FileText, Wand2, Plus, Maximize2 } from "lucide-react";
import { VariableInput } from "./variable-input";
import { extractVariableReferences } from "@/lib/variables";

export function TextNode({ id, data, selected }: NodeProps) {
  const [currText, setCurrText] = useNodeField<string>(id, "text", (data?.text as string) || "");

  const [variableName, setVariableName] = useNodeField<string>(id, "variableName", (data?.variableName as string) || "text");

  const addAutoEdge = useStore((s) => s.addAutoEdge);
  const removeAutoEdge = useStore((s) => s.removeAutoEdge);

  const currentVariablesStr = useStore((s) =>
    JSON.stringify(s.getAvailableVariables(id)),
  );
  const currentVariables = useMemo<VariableInfo[]>(
    () => JSON.parse(currentVariablesStr),
    [currentVariablesStr],
  );

  const referencedVars = useMemo(
    () => extractVariableReferences(currText),
    [currText],
  );

  const handles = useMemo(() => {
    const targetCount = referencedVars.length;
    const result: HandleConfig[] = [
      { type: "source", position: Position.Right, id: `${id}-output` },
    ];
    for (let i = 0; i < targetCount; i++) {
      const varName = referencedVars[i];
      result.push({
        type: "target",
        position: Position.Left,
        id: `${id}-var-${varName}`,
        style: {
          top: `${((i + 1) / (targetCount + 1)) * 100}%`,
        },
      });
    }
    return result;
  }, [id, referencedVars]);

  const prevConnectionsRef = useRef<
    Record<string, { nodeId: string; handleId: string }>
  >({});

  useEffect(() => {
    const prev = prevConnectionsRef.current;
    const currentConns: Record<
      string,
      { nodeId: string; handleId: string }
    > = {};

    for (const varName of referencedVars) {
      const match = currentVariables.find(
        (v: { variableName: string; nodeId: string; handleId: string }) =>
          v.variableName === varName,
      );
      if (match) {
        currentConns[varName] = {
          nodeId: match.nodeId,
          handleId: match.handleId,
        };
      }
    }

    for (const [varName, prevConn] of Object.entries(prev)) {
      const currConn = currentConns[varName];
      if (
        !currConn ||
        currConn.nodeId !== prevConn.nodeId ||
        currConn.handleId !== prevConn.handleId
      ) {
        removeAutoEdge(id, `${id}-var-${varName}`);
      }
    }

    for (const [varName, currConn] of Object.entries(currentConns)) {
      const prevConn = prev[varName];
      if (
        !prevConn ||
        currConn.nodeId !== prevConn.nodeId ||
        currConn.handleId !== prevConn.handleId
      ) {
        addAutoEdge(
          currConn.nodeId,
          currConn.handleId,
          id,
          `${id}-var-${varName}`,
        );
      }
    }

    prevConnectionsRef.current = currentConns;
  }, [referencedVars, currentVariables, id, addAutoEdge, removeAutoEdge]);

  return (
    <BaseNode
      id={id}
      title="Text"
      description="Accepts Text from upstream nodes and allows you to write additional text / concatenate different texts to pass to downstream nodes."
      icon={<FileText className="size-4" />}
      handles={handles}
      className="w-80"
      selected={selected}
    >
      <input
        type="text"
        className="nodrag w-full rounded-md bg-indigo-100/60 px-3 py-2 text-center text-[13px] font-medium text-indigo-800 outline-none border border-transparent focus:border-indigo-300"
        value={variableName}
        onChange={(e) => setVariableName(e.target.value)}
      />

      <div className="space-y-1.5 ">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold text-slate-700">Text *</Label>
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
          value={currText}
          onChange={(val) => setCurrText(val)}
          placeholder='Type "{{" to utilize variables'
        />
      </div>
    </BaseNode>
  );
}
