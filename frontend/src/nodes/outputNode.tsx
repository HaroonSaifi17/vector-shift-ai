import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';

export function OutputNode({ id, data }: NodeProps) {
  const [currName, setCurrName] = useState<string>(
    (data?.outputName as string) || id.replace('customOutput-', 'output_'),
  );
  const [outputType, setOutputType] = useState<string>(
    (data?.outputType as string) || 'Text',
  );

  return (
    <div style={{ width: 200, height: 80, border: '1px solid black' }}>
      <Handle type="target" position={Position.Left} id={`${id}-value`} />
      <div>
        <span>Output</span>
      </div>
      <div>
        <label>
          Name:
          <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)} />
        </label>
        <label>
          Type:
          <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </div>
  );
}
