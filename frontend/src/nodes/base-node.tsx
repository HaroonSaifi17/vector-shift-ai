import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Handle } from '@xyflow/react';
import type { HandleProps } from '@xyflow/react';
import { cn } from '@/lib/utils';

export interface HandleConfig extends HandleProps {
  id: string;
  label?: string;
  style?: CSSProperties;
}

interface BaseNodeProps {
  title: string;
  handles?: HandleConfig[];
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function BaseNode({ title, handles, children, className, style }: BaseNodeProps) {
  return (
    <div
      className={cn(
        'min-w-48 rounded-lg border bg-card shadow-sm',
        className,
      )}
      style={style}
    >
      <div className="border-b px-3 py-1.5">
        <span className="text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <div className="space-y-2 p-3">
        {children}
      </div>
      {handles?.map((handle) => (
        <Fragment key={handle.id}>
          {handle.label && (
            <span
              className={cn(
                'pointer-events-none absolute text-[10px] text-muted-foreground',
                handle.position === 'left' && 'right-full mr-1.5 text-right',
                handle.position === 'right' && 'left-full ml-1.5 text-left ',
              )}
              style={{
                top: (handle.style?.top as string) || '50%',
                transform: 'translateY(-50%)',
              }}
            >
              {handle.label}
            </span>
          )}
          <Handle {...handle} />
        </Fragment>
      ))}
    </div>
  );
}
