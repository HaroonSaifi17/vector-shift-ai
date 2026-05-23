import { useState, useEffect } from "react";
import { useStore } from "@/store";

export function useNodeField<T>(
  id: string,
  fieldName: string,
  initialValue: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    updateNodeField(id, fieldName, value);
  }, [value, id, updateNodeField, fieldName]);

  return [value, setValue];
}
