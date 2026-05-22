import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Handle } from '@xyflow/react';
import type { HandleProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { Settings, X, Minimize2 } from 'lucide-react';

export interface HandleConfig extends HandleProps {
  id: string;
  label?: string;
  style?: CSSProperties;
}

interface BaseNodeProps {
  title: string;
  icon: React.ReactNode;
  handles?: HandleConfig[];
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  selected?: boolean;
}

export function BaseNode({ title, icon, handles, children, className, style, selected }: BaseNodeProps) {
  return (
    <div
      className={cn(
        'relative min-w-64 rounded-lg border bg-white shadow-sm transition-all',
        selected ? 'ring-2 ring-indigo-500 border-indigo-500' : 'border-indigo-200',
        className,
      )}
      style={style}
    >
      <div className="flex items-center justify-between rounded-t-lg border-b border-indigo-100 bg-indigo-50 px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="text-indigo-600">{icon}</div>
          <span className="text-sm font-semibold text-indigo-900">{title}</span>
        </div>
        <div className="flex items-center gap-1 text-indigo-300">
          <span className="rounded p-0.5"><Minimize2 className="size-3.5" /></span>
          <span className="rounded p-0.5"><Settings className="size-3.5" /></span>
          <span className="rounded p-0.5"><X className="size-3.5" /></span>
        </div>
      </div>
      <div className="space-y-4 p-3">
        {children}
      </div>
      {handles?.map(({ className: handleClassName, ...handle }) => (
        <Fragment key={handle.id}>
          <Handle
              className={cn(
                "group flex items-center justify-center !w-3 !h-3 !rounded-full !bg-white !border-2 !border-indigo-500 shadow-sm transition-all hover:scale-125 hover:!border-indigo-600 hover:!bg-indigo-50 dark:!bg-gray-900 dark:!border-indigo-400 dark:hover:!border-indigo-300",
                handleClassName
              )}
              {...handle}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 transition-transform scale-0 group-hover:scale-100 dark:bg-indigo-400" />
            </Handle>
          </Fragment>
        ))}
    </div>
  );
}
