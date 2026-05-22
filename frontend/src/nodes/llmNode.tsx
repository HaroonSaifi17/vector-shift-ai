import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';

export function LLMNode({ id }: NodeProps) {
  return (
    <BaseNode
      title="LLM"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-system`, style: { top: `${100 / 3}%` } },
        { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: `${200 / 3}%` } },
        { type: 'source', position: Position.Right, id: `${id}-response` },
      ]}
    >
      <span className="text-xs text-muted-foreground">This is a LLM.</span>
    </BaseNode>
  );
}
