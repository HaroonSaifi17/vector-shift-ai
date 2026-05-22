import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';
import { ArrowLeftRight, Wand2, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

export function OutputNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [currName, setCurrName] = useState<string>(
    (data?.outputName as string) || id.replace('customOutput-', 'output_'),
  );
  const [outputType, setOutputType] = useState<string>(
    (data?.outputType as string) || 'Text',
  );
  const [outputValue, setOutputValue] = useState<string>(
    (data?.outputValue as string) || '',
  );
  const [formatOutput, setFormatOutput] = useState<boolean>(
    (data?.formatOutput as boolean) || false,
  );

  useEffect(() => {
    updateNodeField(id, 'outputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputType', outputType);
  }, [outputType, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputValue', outputValue);
  }, [outputValue, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'formatOutput', formatOutput);
  }, [formatOutput, id, updateNodeField]);

  const toggleFormatOutput = () => setFormatOutput(!formatOutput);

  return (
    <BaseNode
      title="Output"
      icon={<ArrowLeftRight className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-value` },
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
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Type</Label>
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Dropdown</span>
        </div>
        <Select value={outputType} onValueChange={(v) => v !== null && setOutputType(v)}>
          <SelectTrigger id={`${id}-type`} className="h-8 w-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Text">Text</SelectItem>
            <SelectItem value="Image">Image</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Output *</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Wand2 className="size-3.5" />
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
          </div>
        </div>
        <VariableInput 
          id={id}
          value={outputValue}
          onChange={(val) => setOutputValue(val)}
          placeholder='Type "{{" to utilize variables' 
          minHeight="min-h-8"
        />
      </div>
      <div className="flex items-center justify-between">
        <Label className="text-xs font-medium">Format output</Label>
        <div className="flex items-center gap-2" onClick={toggleFormatOutput} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFormatOutput(); } }} role="switch" aria-checked={formatOutput} tabIndex={0} style={{ cursor: 'pointer' }}>
            <span className="text-xs font-semibold">{formatOutput ? 'Yes' : 'No'}</span>
            <div className={`h-4 w-8 rounded-full flex items-center p-0.5 transition-colors ${formatOutput ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                <div className={`h-3 w-3 rounded-full bg-white transition-transform ${formatOutput ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
        </div>
      </div>
    </BaseNode>
  );
}
