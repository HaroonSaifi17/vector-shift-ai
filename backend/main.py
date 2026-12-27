from collections import deque

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Pipeline API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


class Node(BaseModel):
    id: str = Field(min_length=1)


class Edge(BaseModel):
    source: str
    target: str


class Pipeline(BaseModel):
    nodes: list[Node] = Field(default_factory=list)
    edges: list[Edge] = Field(default_factory=list)


@app.post("/pipelines/parse")
def parse_pipeline(data: Pipeline):
    num_nodes = len(data.nodes)
    num_edges = len(data.edges)
    node_ids = {node.id for node in data.nodes}
    if len(node_ids) != num_nodes:
        raise HTTPException(422, "Node IDs must be unique")

    adj = {nid: [] for nid in node_ids}
    in_degree = {nid: 0 for nid in node_ids}

    for edge in data.edges:
        if edge.source not in node_ids or edge.target not in node_ids:
            raise HTTPException(422, "Unknown edge endpoint")
        adj[edge.source].append(edge.target)
        in_degree[edge.target] += 1

    queue = deque([n for n in node_ids if in_degree[n] == 0])
    processed = 0

    while queue:
        node = queue.popleft()
        processed += 1
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = processed == len(node_ids)

    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}
