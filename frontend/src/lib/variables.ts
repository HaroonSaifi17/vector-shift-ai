export const VAR_PATTERN = /\{\{([^}]+)\}\}/g;

export function extractVariableReferences(text: string): string[] {
  const vars: string[] = [];
  let match: RegExpExecArray | null;
  const re = new RegExp(VAR_PATTERN.source, "g");
  while ((match = re.exec(text)) !== null) {
    const name = match[1].trim();
    if (name && !vars.includes(name)) {
      vars.push(name);
    }
  }
  return vars;
}
