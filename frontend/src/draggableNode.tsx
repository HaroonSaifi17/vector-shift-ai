import type { DragEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "./store";

interface DraggableNodeProps {
  type: string;
  label: string;
  icon?: ReactNode;
}

export function DraggableNode({ type, label, icon }: DraggableNodeProps) {
  const addNode = useStore((state) => state.addNode);
  const getNodeID = useStore((state) => state.getNodeID);

  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: string) => {
    const appData = { nodeType };
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const onClick = () => {
    const nodeID = getNodeID(type);
    const instance = useStore.getState().reactFlowInstance;
    const offset = (useStore.getState().nodes.length % 10) * 20;

    const base = instance
      ? instance.screenToFlowPosition({ x: 100, y: 150 })
      : { x: 100, y: 100 };

    const newNode = {
      id: nodeID,
      type,
      position: { x: base.x + offset, y: base.y + offset },
      data: { id: nodeID, nodeType: type },
    };

    addNode(newNode);
  };

  return (
    <div
      className={cn(
        "group flex cursor-grab flex-col items-center justify-center rounded-lg border border-primary/10 bg-card p-2 text-sm font-medium text-foreground shadow-sm transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-md active:scale-95",
        "h-16 w-20 gap-1.5",
        type,
      )}
      onDragStart={(event) => onDragStart(event, type)}
      onClick={onClick}
      draggable
    >
      <div className="text-primary/80 transition-colors group-hover:text-primary">
        {icon}
      </div>
      <span className="text-[11px] font-semibold tracking-wide text-foreground/80 transition-colors group-hover:text-primary">
        {label}
      </span>
    </div>
  );
}
