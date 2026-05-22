import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';
import { Text, Wand2, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

export function SummarizerNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [text, setText] = useState<string>(
    (data?.text as string) || '',
  );
  const [summaryLength, setSummaryLength] = useState<string>(
    (data?.summaryLength as string) || 'Medium',
  );

  useEffect(() => {
    updateNodeField(id, 'text', text);
  }, [text, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'summaryLength', summaryLength);
  }, [summaryLength, id, updateNodeField]);

  return (
    <BaseNode
      title="Summarizer"
      icon={<Text className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-text`, label: 'Text' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Summarizes text input into a concise summary.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Text</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Wand2 className="size-3.5" />
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
          </div>
        </div>
        <VariableInput
          id={id}
          value={text}
          onChange={(val) => setText(val)}
          placeholder='Enter text or use {{variable}}'
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Length</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Dropdown</span>
        </div>
        <Select value={summaryLength} onValueChange={(v) => v !== null && setSummaryLength(v)}>
          <SelectTrigger className="h-8 w-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Short">Short</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Long">Long</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </BaseNode>
  );
}
