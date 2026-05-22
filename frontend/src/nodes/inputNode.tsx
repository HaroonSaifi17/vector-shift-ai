import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';
import { ArrowRightLeft, Lightbulb } from 'lucide-react';

export function InputNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [currName, setCurrName] = useState<string>(
    (data?.inputName as string) || id.replace('customInput-', 'input_'),
  );
  const [inputType, setInputType] = useState<string>(
    (data?.inputType as string) || 'Text',
  );

  useEffect(() => {
    updateNodeField(id, 'inputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'inputType', inputType);
  }, [inputType, id, updateNodeField]);

  return (
    <BaseNode
      title="Input"
      icon={<ArrowRightLeft className="size-4" />}
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-value` },
      ]}
      selected={selected}
      className="w-64"
    >
      <input
        type="text"
        className="w-full rounded bg-indigo-50 px-2 py-1.5 text-center text-xs font-medium text-indigo-700 outline-none border border-transparent focus:border-indigo-300"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      <div className="rounded-md border border-indigo-100 bg-indigo-50/30 p-2 text-xs text-indigo-900">
        <div className="flex gap-2">
          <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-indigo-500" />
          <p>
            <span className="font-semibold text-indigo-700">Suggestion:</span> Give the
            node a distinct name
          </p>
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Type</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Dropdown</span>
        </div>
        <Select value={inputType} onValueChange={(v) => v !== null && setInputType(v)}>
          <SelectTrigger id={`${id}-type`} className="h-8 w-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Text">Text</SelectItem>
            <SelectItem value="Image">Image</SelectItem>
            <SelectItem value="File">File</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </BaseNode>
  );
}
