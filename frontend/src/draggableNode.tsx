import type { DragEvent } from 'react';
import { cn } from '@/lib/utils';

interface DraggableNodeProps {
  type: string;
  label: string;
}

export function DraggableNode({ type, label }: DraggableNodeProps) {
  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: string) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={cn(
        'flex cursor-grab flex-col items-center justify-center rounded-lg bg-muted px-4 py-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
        type,
      )}
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      <span>{label}</span>
    </div>
  );
}
