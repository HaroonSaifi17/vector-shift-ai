import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { Filter } from 'lucide-react';
import { VariableInput } from './variable-input';

export function FilterNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [listSource, setListSource] = useState<string>(
    (data?.listSource as string) || '',
  );
  const [condition, setCondition] = useState<string>(
    (data?.condition as string) || '',
  );

  useEffect(() => {
    updateNodeField(id, 'listSource', listSource);
  }, [listSource, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'condition', condition);
  }, [condition, id, updateNodeField]);

  return (
    <BaseNode
      title="Filter List"
      icon={<Filter className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-list`, label: 'List' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Filters a list based on a condition.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">List Input</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
        </div>
        <VariableInput
          id={id}
          value={listSource}
          onChange={(val) => setListSource(val)}
          placeholder='Use {{variable}} for list'
          minHeight="min-h-8"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-indigo-900 font-semibold">Condition</Label>
        <input
          type="text"
          className="w-full rounded border border-indigo-100 bg-indigo-50/30 px-2 py-1 text-xs text-indigo-900 outline-none focus:border-indigo-300 placeholder:text-indigo-300"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="e.g. item.length > 0"
        />
      </div>
    </BaseNode>
  );
}
