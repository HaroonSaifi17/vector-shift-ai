import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
import { Handle } from "@xyflow/react";
import type { HandleProps } from "@xyflow/react";
import { cn } from "@/lib/utils";
import { X, Minimize2, Maximize2 } from "lucide-react";
import { useStore } from "@/store";

export interface HandleConfig extends HandleProps {
  id: string;
  label?: string;
  style?: CSSProperties;
}

interface BaseNodeProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  description?: string;
  infoBox?: ReactNode;
  handles?: HandleConfig[];
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  selected?: boolean;
}

export function BaseNode({
  id,
  title,
  icon,
  description,
  infoBox,
  handles,
  children,
  className,
  style,
  selected,
}: BaseNodeProps) {
  const removeNode = useStore((s) => s.removeNode);
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div
      className={cn(
        "relative min-w-[280px] rounded-lg border bg-white shadow-sm transition-all flex flex-col",
        selected
          ? "ring-2 ring-indigo-500 border-indigo-500"
          : "border-indigo-300",
        className,
      )}
      style={style}
    >
      <div
        className={cn(
          "flex flex-col p-3 m-2 bg-indigo-50/60 rounded-md border border-indigo-200",
          !isMinimized || infoBox ? "mb-0" : "",
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-indigo-800">{icon}</div>
            <span className="text-[15px] font-medium text-slate-800">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="nodrag rounded p-0.5 text-indigo-400 hover:bg-white hover:text-indigo-700 transition-colors border border-transparent hover:border-indigo-200/50"
            >
              {isMinimized ? (
                <Maximize2 className="size-3.5" />
              ) : (
                <Minimize2 className="size-3.5" />
              )}
            </button>
            <button
              onClick={() => removeNode(id)}
              className="nodrag rounded p-0.5 text-indigo-400 hover:bg-red-50 hover:text-red-600 transition-colors border border-transparent hover:border-indigo-200/50"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>

        {description && (
          <div className="mt-2.5 text-[13px] leading-relaxed text-slate-600 break-words whitespace-normal">
            {description}
          </div>
        )}
      </div>

      {infoBox && (
        <div className={cn("px-2 pt-2", isMinimized ? "pb-2" : "pb-0")}>
          {infoBox}
        </div>
      )}

      {!isMinimized && children && (
        <div className="flex flex-col gap-y-4 p-2 pt-1">{children}</div>
      )}

      {handles?.map(({ className: handleClassName, label, ...handle }) => (
        <Fragment key={handle.id}>
          <Handle
            className={cn(
              "group flex items-center justify-center !w-3 !h-3 !rounded-full !bg-white !border-2 !border-indigo-500 shadow-sm transition-all hover:scale-125 hover:!border-indigo-600 hover:!bg-indigo-50 dark:!bg-gray-900 dark:!border-indigo-400 dark:hover:!border-indigo-300",
              handleClassName,
            )}
            {...handle}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 transition-transform scale-0 group-hover:scale-100 dark:bg-indigo-400" />
            {label && (
              <span
                className={cn(
                  "absolute text-[9px] font-bold text-indigo-700/80 pointer-events-none whitespace-nowrap select-none",
                  handle.type === "target"
                    ? "left-4 top-1/2 -translate-y-1/2"
                    : "right-4 top-1/2 -translate-y-1/2",
                )}
              >
                {label}
              </span>
            )}
          </Handle>
        </Fragment>
      ))}
    </div>
  );
}
