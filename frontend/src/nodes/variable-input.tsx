import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useStore, type VariableInfo } from "@/store";
import { VariableAutocomplete } from "./variable-autocomplete";
import { useAutoConnections } from "./use-auto-connections";

const INCOMPLETE_PATTERN = /\{\{([^}]*)$/;

const renderHighlightedText = (text: string) => {
  if (!text) return null;
  const parts = text.split(/(\{\{[^}]+\}\})/g);
  return parts.map((part, i) => {
    if (part.startsWith("{{") && part.endsWith("}}")) {
      const name = part.slice(2, -2);
      return (
        <span
          key={i}
          className="bg-indigo-100/80 rounded-sm outline outline-1 outline-indigo-200"
        >
          <span className="text-transparent">{"{{"}</span>
          <span className="text-indigo-800">{name}</span>
          <span className="text-transparent">{"}}"}</span>
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

interface VariableInputProps {
  id: string; // The nodeId for excluding self from variables
  handleId?: string; // Optional target handleId for auto-connecting edges
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
}

export function VariableInput({
  id,
  handleId,
  value,
  onChange,
  placeholder,
  className = "",
  minHeight = "min-h-16",
}: VariableInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [autoCompleteFilter, setAutoCompleteFilter] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useAutoConnections(id, handleId || "", value);

  const currentVariablesStr = useStore((s) =>
    JSON.stringify(s.getAvailableVariables(id)),
  );
  const currentVariables = useMemo<VariableInfo[]>(
    () => JSON.parse(currentVariablesStr),
    [currentVariablesStr],
  );

  const autoResize = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }, []);

  useEffect(() => {
    autoResize();
  }, [value, autoResize]);

  const insertVariable = useCallback(
    (variable: VariableInfo) => {
      const ta = textareaRef.current;
      if (!ta) return;
      const start = ta.selectionStart;
      const before = value.slice(0, start);
      const after = value.slice(start);
      const match = before.match(INCOMPLETE_PATTERN);
      if (!match) return;
      const replaceStart = start - match[0].length;
      const newText =
        value.slice(0, replaceStart) + `{{${variable.variableName}}}` + after;
      onChange(newText);
      setShowAutocomplete(false);
      setAutoCompleteFilter("");
      setActiveIndex(0);
    },
    [value, onChange],
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      onChange(newValue);

      const cursorPos = e.target.selectionStart;
      const textBeforeCursor = newValue.slice(0, cursorPos);
      const match = textBeforeCursor.match(INCOMPLETE_PATTERN);

      if (match) {
        setAutoCompleteFilter(match[1] || "");
        setShowAutocomplete(true);
        setActiveIndex(0);
      } else {
        setShowAutocomplete(false);
        setAutoCompleteFilter("");
        setActiveIndex(0);
      }
    },
    [onChange],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (!showAutocomplete) return;

      const filtered = autoCompleteFilter
        ? currentVariables.filter((v: VariableInfo) =>
            v.variableName
              .toLowerCase()
              .includes(autoCompleteFilter.toLowerCase()),
          )
        : currentVariables;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(filtered.length - 1, prev + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        if (filtered.length > 0 && filtered[activeIndex]) {
          insertVariable(filtered[activeIndex]);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        setShowAutocomplete(false);
      }
    },
    [
      showAutocomplete,
      autoCompleteFilter,
      currentVariables,
      activeIndex,
      insertVariable,
    ],
  );

  const handleSelectAutocomplete = useCallback(
    (variable: VariableInfo) => {
      insertVariable(variable);
    },
    [insertVariable],
  );

  return (
    <div className="relative nodrag">
      <div
        className={`nodrag ${minHeight} w-full rounded-md border border-indigo-100 bg-white text-xs transition-colors focus-within:border-indigo-500 ${className} relative overflow-hidden`}
      >
        <div
          className="absolute inset-0 px-2 py-1.5 whitespace-pre-wrap break-words pointer-events-none text-slate-800"
          aria-hidden="true"
        >
          {value ? (
            renderHighlightedText(value)
          ) : (
            <span className="text-indigo-300">{placeholder}</span>
          )}
        </div>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => setTimeout(() => setShowAutocomplete(false), 200)}
          onFocus={(e) => {
            const textBeforeCursor = e.target.value.slice(
              0,
              e.target.selectionStart,
            );
            if (textBeforeCursor.match(INCOMPLETE_PATTERN)) {
              setShowAutocomplete(true);
            }
          }}
          rows={1}
          style={{ caretColor: "black" }}
          className="block w-full min-h-full resize-none outline-none bg-transparent text-transparent overflow-hidden m-0 px-2 py-1.5 border-0 text-xs font-[inherit]"
          spellCheck={false}
        />
      </div>
      {showAutocomplete && (
        <VariableAutocomplete
          filter={autoCompleteFilter}
          variables={currentVariables}
          onSelect={handleSelectAutocomplete}
          activeIndex={activeIndex}
        />
      )}
    </div>
  );
}
