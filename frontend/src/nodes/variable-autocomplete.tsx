import type { VariableInfo } from '@/store';
import { cn } from '@/lib/utils';
import { VariableIcon } from 'lucide-react';

interface VariableAutocompleteProps {
  filter: string;
  variables: VariableInfo[];
  onSelect: (variable: VariableInfo) => void;
  activeIndex: number;
}

export function VariableAutocomplete({
  filter,
  variables,
  onSelect,
  activeIndex,
}: VariableAutocompleteProps) {
  const filtered = filter
    ? variables.filter((v) =>
        v.variableName.toLowerCase().includes(filter.toLowerCase()),
      )
    : variables;

  if (filtered.length === 0) return null;

  const safeIndex = Math.min(activeIndex, filtered.length - 1);

  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-48 overflow-y-auto rounded-lg border bg-popover p-1 shadow-md ring-1 ring-foreground/10">
      {filtered.map((variable, index) => (
        <button
          key={variable.handleId}
          className={cn(
            'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs/relaxed outline-none transition-colors',
            index === safeIndex
              ? 'bg-accent text-accent-foreground'
              : 'text-popover-foreground hover:bg-accent hover:text-accent-foreground',
          )}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect(variable);
          }}
        >
          <VariableIcon className="size-3 shrink-0 text-muted-foreground" />
          <span className="font-medium">{variable.variableName}</span>
          <span className="ml-auto text-[10px] text-muted-foreground">
            {variable.nodeType}
          </span>
        </button>
      ))}
    </div>
  );
}
