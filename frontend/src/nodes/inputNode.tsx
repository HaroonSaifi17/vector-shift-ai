import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { ChangeEvent } from 'react';
import { BaseNode } from './base-node';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';

export function InputNode({ id, data }: NodeProps) {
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
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-value` },
      ]}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-name`}>Name</Label>
        <Input id={`${id}-name`} value={currName} onChange={(e: ChangeEvent<HTMLInputElement>) => setCurrName(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-type`}>Type</Label>
        <Select value={inputType} onValueChange={(v) => v !== null && setInputType(v)}>
          <SelectTrigger id={`${id}-type`} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Text">Text</SelectItem>
            <SelectItem value="File">File</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </BaseNode>
  );
}
