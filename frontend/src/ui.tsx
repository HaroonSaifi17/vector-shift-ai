import { useCallback } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  ConnectionLineType,
} from "@xyflow/react";
import type { ReactFlowInstance } from "@xyflow/react";
import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";
import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";
import { NoteNode } from "./nodes/noteNode";
import { CombineNode } from "./nodes/combineNode";
import { ChunkNode } from "./nodes/chunkNode";
import { FilterNode } from "./nodes/filterNode";
import { TimeNode } from "./nodes/timeNode";
import { SummarizerNode } from "./nodes/summarizerNode";
import { TranslatorNode } from "./nodes/translatorNode";
import { CategorizerNode } from "./nodes/categorizerNode";
import { ImageToTextNode } from "./nodes/imageToTextNode";
import { ScraperNode } from "./nodes/scraperNode";
import { DeletableEdge } from "./edges/DeletableEdge";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  note: NoteNode,
  combine: CombineNode,
  chunk: ChunkNode,
  filter: FilterNode,
  time: TimeNode,
  summarizer: SummarizerNode,
  translator: TranslatorNode,
  categorizer: CategorizerNode,
  imageToText: ImageToTextNode,
  scraper: ScraperNode,
};

const edgeTypes = {
  deletable: DeletableEdge,
};

const selector = (state: ReturnType<typeof useStore.getState>) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  setReactFlowInstance: state.setReactFlowInstance,
  reactFlowInstance: state.reactFlowInstance,
});

export function PipelineUI() {
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setReactFlowInstance,
    reactFlowInstance,
  } = useStore(useShallow(selector));

  const getInitNodeData = (nodeID: string, type: string) => ({
    id: nodeID,
    nodeType: type,
  });

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const appDataStr = event.dataTransfer.getData("application/reactflow");
      if (!appDataStr) return;

      const appData = JSON.parse(appDataStr);
      const type = appData?.nodeType;

      if (typeof type === "undefined" || !type) return;

      const position = reactFlowInstance?.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      if (!position) return;

      const nodeID = getNodeID(type);
      const newNode = {
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      };

      addNode(newNode);
    },
    [reactFlowInstance, getNodeID, addNode],
  );

  const onInit = useCallback(
    (instance: ReactFlowInstance) => {
      setReactFlowInstance(instance);
    },
    [setReactFlowInstance],
  );

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div className="flex-1">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={onInit}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        proOptions={proOptions}
        snapToGrid
        snapGrid={[gridSize, gridSize]}
        defaultEdgeOptions={{
          type: "deletable",
          style: { strokeWidth: 3, stroke: "#818cf8" },
        }}
        connectionLineType={ConnectionLineType.Bezier}
        connectionLineStyle={{ strokeWidth: 3, stroke: "#818cf8" }}
      >
        <Background color="#aaa" gap={gridSize} />
        <Controls className="pipeline-controls" />
        <MiniMap position="bottom-left" />
      </ReactFlow>
    </div>
  );
}
