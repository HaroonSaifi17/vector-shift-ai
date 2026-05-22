import { useState, useRef, useEffect, useMemo } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import type { HandleConfig } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore, type VariableInfo } from '@/store';
import { FileText, Wand2, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

const VAR_PATTERN = /\{\{(\w+)\}\}/g;

function extractVariableReferences(text: string): string[] {
  const vars: string[] = [];
  let match: RegExpExecArray | null;
  const re = new RegExp(VAR_PATTERN.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (!vars.includes(match[1])) {
      vars.push(match[1]);
    }
  }
  return vars;
}

export function TextNode({ id, data, selected }: NodeProps) {
  const [currText, setCurrText] = useState<string>(
    (data?.text as string) || '',
  );

  const [variableName, setVariableName] = useState<string>(
    (data?.variableName as string) || 'text',
  );

  const updateNodeField = useStore((s) => s.updateNodeField);
  const addAutoEdge = useStore((s) => s.addAutoEdge);
  const removeAutoEdge = useStore((s) => s.removeAutoEdge);

  useEffect(() => {
    updateNodeField(id, 'variableName', variableName);
  }, [variableName, id, updateNodeField]);

  const currentVariablesStr = useStore((s) => JSON.stringify(s.getAvailableVariables(id)));
  const currentVariables = useMemo<VariableInfo[]>(() => JSON.parse(currentVariablesStr), [currentVariablesStr]);

  useEffect(() => {
    updateNodeField(id, 'text', currText);
  }, [currText, id, updateNodeField]);

  const referencedVars = useMemo(() => extractVariableReferences(currText), [currText]);

  const handles = useMemo(() => {
    const targetCount = referencedVars.length;
    const result: HandleConfig[] = [
      { type: 'source', position: Position.Right, id: `${id}-output` },
    ];
    for (let i = 0; i < targetCount; i++) {
      const varName = referencedVars[i];
      result.push({
        type: 'target',
        position: Position.Left,
        id: `${id}-var-${varName}`,
        style: {
          top: `${((i + 1) / (targetCount + 1)) * 100}%`,
        },
      });
    }
    return result;
  }, [id, referencedVars]);

  const prevConnectionsRef = useRef<Record<string, { nodeId: string; handleId: string }>>({});

  useEffect(() => {
    const prev = prevConnectionsRef.current;
    const currentConns: Record<string, { nodeId: string; handleId: string }> = {};

    for (const varName of referencedVars) {
      const match = currentVariables.find((v: { variableName: string, nodeId: string, handleId: string }) => v.variableName === varName);
      if (match) {
        currentConns[varName] = { nodeId: match.nodeId, handleId: match.handleId };
      }
    }

    for (const [varName, prevConn] of Object.entries(prev)) {
      const currConn = currentConns[varName];
      if (!currConn || currConn.nodeId !== prevConn.nodeId || currConn.handleId !== prevConn.handleId) {
        removeAutoEdge(id, `${id}-var-${varName}`);
      }
    }

    for (const [varName, currConn] of Object.entries(currentConns)) {
      const prevConn = prev[varName];
      if (!prevConn || currConn.nodeId !== prevConn.nodeId || currConn.handleId !== prevConn.handleId) {
        addAutoEdge(currConn.nodeId, currConn.handleId, id, `${id}-var-${varName}`);
      }
    }

    prevConnectionsRef.current = currentConns;
  }, [referencedVars, currentVariables, id, addAutoEdge, removeAutoEdge]);

  return (
    <BaseNode
      title="Text"
      icon={<FileText className="size-4" />}
      handles={handles}
      className="w-64"
      selected={selected}
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700 break-words whitespace-normal">
        Accepts Text from upstream nodes and allows you to write additional text / concatenate different texts to pass to downstream nodes.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Text *</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Wand2 className="size-3.5" />
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <input
              className="w-14 rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 outline-none border border-transparent focus:border-indigo-300 text-center"
              value={variableName}
              onChange={(e) => setVariableName(e.target.value)}
            />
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
