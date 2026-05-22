import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { ChangeEvent } from 'react';
import { BaseNode } from './base-node';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';

export function OutputNode({ id, data }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [currName, setCurrName] = useState<string>(
    (data?.outputName as string) || id.replace('customOutput-', 'output_'),
  );
  const [outputType, setOutputType] = useState<string>(
    (data?.outputType as string) || 'Text',
  );

  useEffect(() => {
    updateNodeField(id, 'outputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputType', outputType);
  }, [outputType, id, updateNodeField]);

  return (
    <BaseNode
      title="Output"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-value` },
      ]}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-name`}>Name</Label>
        <Input id={`${id}-name`} value={currName} onChange={(e: ChangeEvent<HTMLInputElement>) => setCurrName(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-type`}>Type</Label>
        <Select value={outputType} onValueChange={(v) => v !== null && setOutputType(v)}>
          <SelectTrigger id={`${id}-type`} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Text">Text</SelectItem>
            <SelectItem value="File">Image</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </BaseNode>
  );
}
