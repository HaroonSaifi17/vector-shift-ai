import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { Globe, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

export function ScraperNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [url, setUrl] = useState<string>(
    (data?.url as string) || '',
  );

  useEffect(() => {
    updateNodeField(id, 'url', url);
  }, [url, id, updateNodeField]);

  return (
    <BaseNode
      title="URL Scraper"
      icon={<Globe className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-url`, label: 'URL' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Scrapes content from a URL.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">URL</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
          </div>
        </div>
        <VariableInput
          id={id}
          value={url}
          onChange={(val) => setUrl(val)}
          placeholder='Use {{variable}} or enter URL directly'
          minHeight="min-h-8"
        />
      </div>
    </BaseNode>
  );
}
