import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import type { Node, Edge, OnNodesChange, OnEdgesChange, OnConnect, ReactFlowInstance } from '@xyflow/react';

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
  updateNodeField: (nodeId: string, fieldName: string, fieldValue: unknown) => void;
  getAvailableVariables: (excludeNodeId?: string) => VariableInfo[];
  addAutoEdge: (sourceNodeId: string, sourceHandleId: string, targetNodeId: string, targetHandleId: string) => void;
  removeAutoEdge: (targetNodeId: string, targetHandleId: string) => void;
  removeEdge: (edgeId: string) => void;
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
      edges: addEdge({
        ...connection,
        type: 'deletable',
        animated: true,
        style: { strokeWidth: 3, stroke: '#818cf8' },
      }, get().edges),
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

      if (type === 'customInput') {
        variableName = (node.data?.inputName as string) || node.id.replace('customInput-', 'input_');
        handleId = `${node.id}-value`;
      } else if (type === 'llm') {
        variableName = 'response';
        handleId = `${node.id}-response`;
      } else if (type === 'text') {
        variableName = (node.data?.variableName as string) || 'text';
        handleId = `${node.id}-output`;
      } else if (type === 'combine') {
        variableName = 'combinedText';
        handleId = `${node.id}-output`;
      } else if (type === 'chunk') {
        variableName = 'chunks';
        handleId = `${node.id}-output`;
      } else if (type === 'filter') {
        variableName = 'filteredList';
        handleId = `${node.id}-output`;
      } else if (type === 'time') {
        variableName = 'currentTime';
        handleId = `${node.id}-value`;
      } else if (type === 'summarizer') {
        variableName = 'summary';
        handleId = `${node.id}-output`;
      } else if (type === 'translator') {
        variableName = 'translatedText';
        handleId = `${node.id}-output`;
      } else if (type === 'categorizer') {
        variableName = 'category';
        handleId = `${node.id}-output`;
      } else if (type === 'imageToText') {
        variableName = 'description';
        handleId = `${node.id}-output`;
      } else if (type === 'scraper') {
        variableName = 'content';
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
      edges: addEdge({
        id: edgeId,
        source: sourceNodeId,
        target: targetNodeId,
        sourceHandle: sourceHandleId,
        targetHandle: targetHandleId,
        type: 'deletable',
        animated: true,
        style: { strokeWidth: 3, stroke: '#818cf8' },
      }, edges),
    });
  },
  removeAutoEdge: (targetNodeId, targetHandleId) => {
    set({
      edges: get().edges.filter(
        (e) => !(e.target === targetNodeId && e.targetHandle === targetHandleId),
      ),
    });
  },
  removeEdge: (edgeId) => {
    set({
      edges: get().edges.filter((e) => e.id !== edgeId),
    });
  },
}));
