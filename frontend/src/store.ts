import { create } from "zustand";
import { addEdge, applyNodeChanges, applyEdgeChanges } from "@xyflow/react";
import type {
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  ReactFlowInstance,
} from "@xyflow/react";

export type NodeData = Record<string, unknown>;

export interface VariableInfo {
  nodeId: string;
  variableName: string;
  handleId: string;
  nodeType: string;
}

interface StoreState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  nodeIDs: Record<string, number>;
  reactFlowInstance: ReactFlowInstance | null;
  setReactFlowInstance: (instance: ReactFlowInstance) => void;
  getNodeID: (type: string) => string;
  addNode: (node: Node<NodeData>) => void;
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  updateNodeField: (
    nodeId: string,
    fieldName: string,
    fieldValue: unknown,
  ) => void;
  getAvailableVariables: (excludeNodeId?: string) => VariableInfo[];
  addAutoEdge: (
    sourceNodeId: string,
    sourceHandleId: string,
    targetNodeId: string,
    targetHandleId: string,
  ) => void;
  syncAutoEdges: (
    targetNodeId: string,
    targetHandleId: string,
    requiredConnections: { sourceNodeId: string; sourceHandleId: string }[],
  ) => void;
  removeAutoEdge: (targetNodeId: string, targetHandleId: string) => void;
  removeEdge: (edgeId: string) => void;
  removeNode: (nodeId: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  reactFlowInstance: null,
  setReactFlowInstance: (instance) => set({ reactFlowInstance: instance }),
  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },
  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },
  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: "deletable",
          animated: true,
          style: { strokeWidth: 3, stroke: "#818cf8" },
        },
        get().edges,
      ),
    });
  },
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, [fieldName]: fieldValue } };
        }
        return node;
      }),
    });
  },
  getAvailableVariables: (excludeNodeId) => {
    const { nodes } = get();
    const variables: VariableInfo[] = [];

    for (const node of nodes) {
      if (excludeNodeId && node.id === excludeNodeId) continue;

      const type = node.type;
      let variableName: string | null = null;
      let handleId: string | null = null;

      if (type === "customInput") {
        variableName =
          (node.data?.inputName as string) ||
          node.id.replace("customInput-", "input_");
        handleId = `${node.id}-value`;
      } else if (type === "llm") {
        variableName = `response_${node.id.replace("llm-", "")}`;
        handleId = `${node.id}-response`;
      } else if (type === "text") {
        variableName = (node.data?.variableName as string) || "text";
        handleId = `${node.id}-output`;
      } else if (type === "combine") {
        variableName = `combinedText_${node.id.replace("combine-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "chunk") {
        variableName = `chunks_${node.id.replace("chunk-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "filter") {
        variableName = `filteredList_${node.id.replace("filter-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "time") {
        variableName = `currentTime_${node.id.replace("time-", "")}`;
        handleId = `${node.id}-value`;
      } else if (type === "summarizer") {
        variableName = `summary_${node.id.replace("summarizer-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "translator") {
        variableName = `translatedText_${node.id.replace("translator-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "categorizer") {
        variableName = `category_${node.id.replace("categorizer-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "imageToText") {
        variableName = `description_${node.id.replace("imageToText-", "")}`;
        handleId = `${node.id}-output`;
      } else if (type === "scraper") {
        variableName = `content_${node.id.replace("scraper-", "")}`;
        handleId = `${node.id}-output`;
      }

      if (variableName && handleId && type) {
        variables.push({
          nodeId: node.id,
          variableName,
          handleId,
          nodeType: type,
        });
      }
    }

    return variables;
  },
  addAutoEdge: (sourceNodeId, sourceHandleId, targetNodeId, targetHandleId) => {
    const { edges } = get();
    const exists = edges.some(
      (e) =>
        e.source === sourceNodeId &&
        e.target === targetNodeId &&
        e.sourceHandle === sourceHandleId &&
        e.targetHandle === targetHandleId,
    );
    if (exists) return;

    const edgeId = `auto-${sourceNodeId}-${targetNodeId}-${targetHandleId}`;
    set({
      edges: addEdge(
        {
          id: edgeId,
          source: sourceNodeId,
          target: targetNodeId,
          sourceHandle: sourceHandleId,
          targetHandle: targetHandleId,
          type: "deletable",
          animated: true,
          style: { strokeWidth: 3, stroke: "#818cf8" },
        },
        edges,
      ),
    });
  },
  syncAutoEdges: (targetNodeId, targetHandleId, requiredConnections) => {
    const { edges } = get();
    // find all current auto edges for this target handle
    const currentAutoEdges = edges.filter(
      (e) =>
        e.target === targetNodeId &&
        e.targetHandle === targetHandleId &&
        e.id.startsWith("auto-"),
    );

    // figure out which ones to keep/add and which to remove
    const requiredSet = new Set(
      requiredConnections.map((c) => `auto-${c.sourceNodeId}-${targetNodeId}-${targetHandleId}`),
    );
    const currentSet = new Set(currentAutoEdges.map((e) => e.id));

    const edgesToRemove = currentAutoEdges.filter((e) => !requiredSet.has(e.id)).map(e => e.id);
    
    let newEdges = edges.filter((e) => !edgesToRemove.includes(e.id));
    
    // add missing required edges
    for (const req of requiredConnections) {
      const edgeId = `auto-${req.sourceNodeId}-${targetNodeId}-${targetHandleId}`;
      if (!currentSet.has(edgeId)) {
        // check if any manual or other auto edge already exists between these specific handles
        const exists = newEdges.some(
          (e) =>
            e.source === req.sourceNodeId &&
            e.sourceHandle === req.sourceHandleId &&
            e.target === targetNodeId &&
            e.targetHandle === targetHandleId,
        );
        if (!exists) {
          newEdges = addEdge(
            {
              id: edgeId,
              source: req.sourceNodeId,
              target: targetNodeId,
              sourceHandle: req.sourceHandleId,
              targetHandle: targetHandleId,
              type: "deletable",
              animated: true,
              style: { strokeWidth: 3, stroke: "#818cf8" },
            },
            newEdges,
          );
        }
      }
    }

    set({ edges: newEdges });
  },
  removeAutoEdge: (targetNodeId, targetHandleId) => {
    set({
      edges: get().edges.filter(
        (e) =>
          !(e.id.startsWith("auto-") && e.target === targetNodeId && e.targetHandle === targetHandleId),
      ),
    });
  },
  removeEdge: (edgeId) => {
    set({
      edges: get().edges.filter((e) => e.id !== edgeId),
    });
  },
  removeNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId,
      ),
    });
  },
}));
