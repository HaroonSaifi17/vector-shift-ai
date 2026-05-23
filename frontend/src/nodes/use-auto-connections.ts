import { useEffect, useMemo, useRef } from "react";
import { useStore, type VariableInfo } from "@/store";
import { extractVariableReferences } from "@/lib/variables";

export function useAutoConnections(
  nodeId: string,
  targetHandleId: string,
  text: string,
) {
  const addAutoEdge = useStore((s) => s.addAutoEdge);
  const removeEdge = useStore((s) => s.removeEdge);
  const currentVariablesStr = useStore((s) =>
    JSON.stringify(s.getAvailableVariables(nodeId)),
  );
  const currentVariables = useMemo<VariableInfo[]>(
    () => JSON.parse(currentVariablesStr),
    [currentVariablesStr],
  );

  const referencedVars = useMemo(
    () => extractVariableReferences(text),
    [text],
  );

  const prevConnectionsRef = useRef<
    Record<string, { nodeId: string; handleId: string }>
  >({});

  useEffect(() => {
    if (!targetHandleId) return;

    const prev = prevConnectionsRef.current;
    const currentConns: Record<
      string,
      { nodeId: string; handleId: string }
    > = {};

    for (const varName of referencedVars) {
      const match = currentVariables.find(
        (v) => v.variableName === varName,
      );
      if (match) {
        currentConns[varName] = {
          nodeId: match.nodeId,
          handleId: match.handleId,
        };
      }
    }

    // Remove old/outdated connections
    for (const [varName, prevConn] of Object.entries(prev)) {
      const currConn = currentConns[varName];
      if (
        !currConn ||
        currConn.nodeId !== prevConn.nodeId ||
        currConn.handleId !== prevConn.handleId
      ) {
        removeEdge(`auto-${prevConn.nodeId}-${nodeId}-${targetHandleId}`);
      }
    }

    // Add new/missing connections
    for (const [varName, currConn] of Object.entries(currentConns)) {
      const prevConn = prev[varName];
      if (
        !prevConn ||
        currConn.nodeId !== prevConn.nodeId ||
        currConn.handleId !== prevConn.handleId
      ) {
        addAutoEdge(
          currConn.nodeId,
          currConn.handleId,
          nodeId,
          targetHandleId,
        );
      }
    }

    prevConnectionsRef.current = currentConns;
  }, [nodeId, targetHandleId, referencedVars, currentVariables, addAutoEdge, removeEdge]);
}
