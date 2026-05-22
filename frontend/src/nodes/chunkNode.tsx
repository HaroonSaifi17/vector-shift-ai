import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { Scissors } from 'lucide-react';
import { VariableInput } from './variable-input';

export function ChunkNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [text, setText] = useState<string>(
    (data?.text as string) || '',
  );
  const [chunkSize, setChunkSize] = useState<number>(
    (data?.chunkSize as number) || 500,
  );
  const [overlap, setOverlap] = useState<number>(
    (data?.overlap as number) || 0,
  );

  useEffect(() => {
    updateNodeField(id, 'text', text);
  }, [text, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'chunkSize', chunkSize);
  }, [chunkSize, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'overlap', overlap);
  }, [overlap, id, updateNodeField]);

  return (
    <BaseNode
      title="Chunk Text"
      icon={<Scissors className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-text`, label: 'Text' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Splits text into chunks of specified size with optional overlap.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Text</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
        </div>
        <VariableInput
          id={id}
          value={text}
          onChange={(val) => setText(val)}
          placeholder='Enter text or use {{variable}}'
          minHeight="min-h-8"
        />
      </div>
      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <Label className="text-xs">Chunk Size</Label>
          <input
            type="number"
            className="w-full rounded border border-indigo-100 bg-indigo-50/30 px-2 py-1 text-xs text-indigo-900 outline-none focus:border-indigo-300"
            value={chunkSize}
            min={1}
            onChange={(e) => setChunkSize(parseInt(e.target.value) || 1)}
          />
        </div>
        <div className="flex-1 space-y-1">
          <Label className="text-xs">Overlap</Label>
          <input
            type="number"
            className="w-full rounded border border-indigo-100 bg-indigo-50/30 px-2 py-1 text-xs text-indigo-900 outline-none focus:border-indigo-300"
            value={overlap}
            min={0}
            onChange={(e) => setOverlap(parseInt(e.target.value) || 0)}
          />
        </div>
      </div>
    </BaseNode>
  );
}
