import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';

export function TextNode({ id, data }: NodeProps) {
  const [currText, setCurrText] = useState<string>(
    (data?.text as string) || '{{input}}',
  );

  return (
    <div style={{ width: 200, height: 80, border: '1px solid black' }}>
      <div>
        <span>Text</span>
      </div>
      <div>
        <label>
          Text:
          <input type="text" value={currText} onChange={(e) => setCurrText(e.target.value)} />
        </label>
      </div>
      <Handle type="source" position={Position.Right} id={`${id}-output`} />
    </div>
  );
}
