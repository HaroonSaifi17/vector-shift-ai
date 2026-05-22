import { useState, useEffect } from 'react';
import { Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { BaseNode } from './base-node';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store';
import { Languages, Plus, Maximize2 } from 'lucide-react';
import { VariableInput } from './variable-input';

const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Russian'];

export function TranslatorNode({ id, data, selected }: NodeProps) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [text, setText] = useState<string>(
    (data?.text as string) || '',
  );
  const [sourceLang, setSourceLang] = useState<string>(
    (data?.sourceLang as string) || 'Auto-detect',
  );
  const [targetLang, setTargetLang] = useState<string>(
    (data?.targetLang as string) || 'Spanish',
  );

  useEffect(() => {
    updateNodeField(id, 'text', text);
  }, [text, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'sourceLang', sourceLang);
  }, [sourceLang, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'targetLang', targetLang);
  }, [targetLang, id, updateNodeField]);

  return (
    <BaseNode
      title="Translator"
      icon={<Languages className="size-4" />}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-text`, label: 'Text' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      selected={selected}
      className="w-64"
    >
      <div className="rounded-md border border-indigo-100 bg-indigo-50/50 p-2 text-xs text-indigo-700">
        Translates text from one language to another.
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-indigo-900 font-semibold">Text</Label>
          <div className="flex items-center gap-1 text-indigo-500">
            <Plus className="size-3.5" />
            <Maximize2 className="size-3.5" />
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Text</span>
          </div>
        </div>
        <VariableInput
          id={id}
          value={text}
          onChange={(val) => setText(val)}
          placeholder='Enter text or use {{variable}}'
        />
      </div>
      <div className="flex gap-2">
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs">From</Label>
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Dropdown</span>
          </div>
          <Select value={sourceLang} onValueChange={(v) => v !== null && setSourceLang(v)}>
            <SelectTrigger className="h-8 w-full text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Auto-detect">Auto-detect</SelectItem>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang} value={lang}>{lang}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs">To</Label>
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">Dropdown</span>
          </div>
          <Select value={targetLang} onValueChange={(v) => v !== null && setTargetLang(v)}>
            <SelectTrigger className="h-8 w-full text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang} value={lang}>{lang}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </BaseNode>
  );
}
