import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { Image, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

export function ImageToTextNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [imageSource, setImageSource] = useState<string>(
    (data?.imageSource as string) || '',
  );
  const [prompt, setPrompt] = useState<string>(
    (data?.prompt as string) || '',
  );

  useEffect(() => {
    updateNodeField(id, 'imageSource', imageSource);
  }, [imageSource, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'prompt', prompt);
  }, [prompt, id, updateNodeField]);

  return (
    <BaseNode
      title="Image to Text"
      icon={<Image className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-image`, label: 'Image' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Analyzes an image and generates a text description.
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-indigo-900 font-semibold">Image Source</Label>
        <VariableInput
          id={id}
          value={imageSource}
          onChange={(val) => setImageSource(val)}
          placeholder='Use {{variable}} or enter URL'
          minHeight="min-h-8"
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Prompt</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
          </div>
        </div>
        <VariableInput
          id={id}
          value={prompt}
          onChange={(val) => setPrompt(val)}
          placeholder="What to look for in the image"
        />
      </div>
    </BaseNode>
  );
}
