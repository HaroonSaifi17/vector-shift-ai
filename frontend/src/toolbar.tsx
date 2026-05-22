import { DraggableNode } from './draggableNode';

export function PipelineToolbar() {
  return (
    <div className="flex flex-wrap gap-2 border-b bg-background px-3 py-2">
      <DraggableNode type="customInput" label="Input" />
      <DraggableNode type="llm" label="LLM" />
      <DraggableNode type="customOutput" label="Output" />
      <DraggableNode type="text" label="Text" />
    </div>
  );
}
