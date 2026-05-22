import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { BaseNode } from './base-node';
import type { HandleConfig } from './base-node';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { VariableAutocomplete } from './variable-autocomplete';

const VAR_PATTERN = /\{\{(\w+)\}\}/g;
const INCOMPLETE_PATTERN = /\{\{(\w*)$/;

function extractVariableReferences(text: string): string[] {
  const vars: string[] = [];
  let match: RegExpExecArray | null;
  const re = new RegExp(VAR_PATTERN.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (!vars.includes(match[1])) {
      vars.push(match[1]);
    }
  }
  return vars;
}

export function TextNode({ id, data }: NodeProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [currText, setCurrText] = useState<string>(
    (data?.text as string) || '',
  );
  const [variableName, setVariableName] = useState<string>(
    (data?.variableName as string) || 'text',
  );
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [autoCompleteFilter, setAutoCompleteFilter] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [editingLabel, setEditingLabel] = useState(false);

  const updateNodeField = useStore((s) => s.updateNodeField);
  const addAutoEdge = useStore((s) => s.addAutoEdge);
  const removeAutoEdge = useStore((s) => s.removeAutoEdge);

  const currentVariablesStr = useStore((s) => JSON.stringify(s.getAvailableVariables(id)));
  const currentVariables = useMemo(() => JSON.parse(currentVariablesStr), [currentVariablesStr]);

  useEffect(() => {
    updateNodeField(id, 'text', currText);
  }, [currText, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'variableName', variableName);
  }, [variableName, id, updateNodeField]);

  const autoResize = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
  }, []);

  useEffect(() => {
    autoResize();
  }, [currText, autoResize]);

  const referencedVars = useMemo(() => extractVariableReferences(currText), [currText]);

  const handles = useMemo(() => {
    const targetCount = referencedVars.length;
    const result: HandleConfig[] = [
      { type: 'source', position: Position.Right, id: `${id}-output` },
    ];
    for (let i = 0; i < targetCount; i++) {
      const varName = referencedVars[i];
      result.push({
        type: 'target',
        position: Position.Left,
        id: `${id}-var-${varName}`,
        style: {
          top: `${((i + 1) / (targetCount + 1)) * 100}%`,
        },
      });
    }
    return result;
  }, [id, referencedVars]);

  const prevConnectionsRef = useRef<Record<string, { nodeId: string; handleId: string }>>({});

  useEffect(() => {
    const prev = prevConnectionsRef.current;
    const currentConns: Record<string, { nodeId: string; handleId: string }> = {};

    for (const varName of referencedVars) {
      const match = currentVariables.find((v: { variableName: string, nodeId: string, handleId: string }) => v.variableName === varName);
      if (match) {
        currentConns[varName] = { nodeId: match.nodeId, handleId: match.handleId };
      }
    }

    // Remove old edges that don't match the new connections
    for (const [varName, prevConn] of Object.entries(prev)) {
      const currConn = currentConns[varName];
      if (!currConn || currConn.nodeId !== prevConn.nodeId || currConn.handleId !== prevConn.handleId) {
        removeAutoEdge(id, `${id}-var-${varName}`);
      }
    }

    // Add new edges
    for (const [varName, currConn] of Object.entries(currentConns)) {
      const prevConn = prev[varName];
      if (!prevConn || currConn.nodeId !== prevConn.nodeId || currConn.handleId !== prevConn.handleId) {
        addAutoEdge(currConn.nodeId, currConn.handleId, id, `${id}-var-${varName}`);
      }
    }

    prevConnectionsRef.current = currentConns;
  }, [referencedVars, currentVariables, id, addAutoEdge, removeAutoEdge]);

  const insertVariable = useCallback(
    (variable: (typeof currentVariables)[number]) => {
      const ta = textareaRef.current;
      if (!ta) return;
      const start = ta.selectionStart;
      const before = currText.slice(0, start);
      const after = currText.slice(start);
      const match = before.match(INCOMPLETE_PATTERN);
      if (!match) return;
      const replaceStart = start - match[0].length;
      const newText =
        currText.slice(0, replaceStart) +
        `{{${variable.variableName}}}` +
        after;
      setCurrText(newText);
      setShowAutocomplete(false);
      setAutoCompleteFilter('');
      setActiveIndex(0);
    },
    [currText],
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      setCurrText(value);

      const cursorPos = e.target.selectionStart;
      const textBeforeCursor = value.slice(0, cursorPos);
      const match = textBeforeCursor.match(INCOMPLETE_PATTERN);

      if (match) {
        setAutoCompleteFilter(match[1] || '');
        setShowAutocomplete(true);
        setActiveIndex(0);
      } else {
        setShowAutocomplete(false);
        setAutoCompleteFilter('');
        setActiveIndex(0);
      }
    },
    [],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (!showAutocomplete) return;

      const filtered = autoCompleteFilter
        ? currentVariables.filter((v) =>
            v.variableName.toLowerCase().includes(autoCompleteFilter.toLowerCase()),
          )
        : currentVariables;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(filtered.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        if (filtered.length > 0 && filtered[activeIndex]) {
          insertVariable(filtered[activeIndex]);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setShowAutocomplete(false);
      }
    },
    [showAutocomplete, autoCompleteFilter, currentVariables, activeIndex, insertVariable],
  );

  const handleLabelDoubleClick = useCallback(() => {
    setEditingLabel(true);
  }, []);

  const handleLabelBlur = useCallback(() => {
    setEditingLabel(false);
  }, []);

  const handleLabelKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        setEditingLabel(false);
      }
    },
    [],
  );

  const handleSelectAutocomplete = useCallback(
    (variable: (typeof currentVariables)[number]) => {
      insertVariable(variable);
    },
    [insertVariable],
  );

  return (
    <BaseNode
      title="Text"
      handles={handles}
      className="min-w-56"
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          {editingLabel ? (
            <input
              className="h-5 w-20 rounded border border-input bg-transparent px-1 text-[10px] text-foreground outline-none focus-visible:border-ring"
              value={variableName}
              onChange={(e) => setVariableName(e.target.value)}
              onBlur={handleLabelBlur}
              onKeyDown={handleLabelKeyDown}
              autoFocus
            />
          ) : (
            <Label
              className="cursor-pointer select-none rounded px-0.5 transition-colors hover:bg-accent/50"
              onDoubleClick={handleLabelDoubleClick}
              title="Double-click to rename variable"
            >
              {variableName}
            </Label>
          )}
        </div>
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={() => setTimeout(() => setShowAutocomplete(false), 200)}
            onFocus={(e) => {
              const textBeforeCursor = e.target.value.slice(0, e.target.selectionStart);
              if (textBeforeCursor.match(INCOMPLETE_PATTERN)) {
                setShowAutocomplete(true);
              }
            }}
            placeholder="Type {{ to reference variables..."
            rows={1}
            className="min-h-14 w-full resize-none rounded-md border border-input bg-input/20 px-2 py-1.5 text-xs/relaxed transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          {showAutocomplete && (
            <VariableAutocomplete
              filter={autoCompleteFilter}
              variables={currentVariables}
              onSelect={handleSelectAutocomplete}
              activeIndex={activeIndex}
            />
          )}
        </div>
      </div>
    </BaseNode>
  );
}
